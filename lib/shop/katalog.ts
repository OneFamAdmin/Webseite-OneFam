import { holeVomShop } from './abruf';
import { bilderJeFarbe } from './farbbilder';
import { KACHELBILD } from './kachelbilder';
import { istHoodieBild, istLogoBild, istStickBild, schwebeBild } from './schwebebilder';
import type { Farbe, Kategorie, Produkt, Variante } from './typen';
import type { Locale } from '@/i18n/routing';
import { dreheMasstabelle } from './masstabelle';

// lib/shop/katalog.ts — NUR serverseitig benutzen.
//
// Holt Produktdaten aus WooCommerce für die Shop-Seiten auf onefam.ch.
//
// QUELLE (seit 20.11.2026): der eigene Katalog-Endpunkt im Shop,
//   GET https://shop.onefam.ch/wp-json/onefam/v1/katalog            Produktliste, Lieferländer
//   GET https://shop.onefam.ch/wp-json/onefam/v1/katalog/<slug>?lang=<sprache>
// Shop-Snippet 114, Quelle im Repo: docs/shop-snippets/onefam-headless-katalog.php.
// Öffentlich, nur lesend, braucht KEINEN WooCommerce-Schlüssel — der liegt
// bewusst nicht in Vercel. Am 20.11.2026 gemessen: 18 Produkte, 21 Lieferländer
// (seit 21.11.2026 sind es 19 — ohne Grossbritannien und Norwegen, lib/shop/kasse.ts);
// Albanien-Hoodie 84 Varianten, alle mit EUR-Festpreis 69,99 und CHF 75,
// Antwort 0,7 s, Bilder in den von WordPress erzeugten Grössen.
//
// Warum nicht die öffentliche Store API: Sie kennt die EUR-Festpreise nicht
// (gemessen: nur CHF) und braucht 0,94 s.
//
// DIE SPRACHE GEHT ALS COOKIE MIT, nicht nur als Parameter. Der Shop legt die
// Sprache einmal je Anfrage fest (Snippet 28: Adresspräfix, dann Cookie `ofl`,
// dann Browsersprache, dann IP-Land), und daran hängen Produktnamen, Motivtext,
// Grössentabelle und Lieferzeit. Ohne Cookie kam am 20.11.2026 alles deutsch,
// und Englisch, Französisch und Spanisch hatten gar keinen Motivtext. Passen
// Cookie und Parameter nicht zusammen, antwortet der Endpunkt mit 409.

const SHOP = 'https://shop.onefam.ch';

/** Grössen in Tragereihenfolge. */
const GROESSEN_REIHENFOLGE = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

type KatalogBild = { id: number; voll: string; gross: string; klein: string; alt: string };
type KatalogAntwort = {
  id: number;
  slug: string;
  name: string;
  kategorie: { slug: string; name: string } | null;
  farben: string[];
  groessen: string[];
  bilder: KatalogBild[];
  varianten: {
    id: number;
    farbe: string;
    groesse: string;
    chf: number;
    eur: number | null;
    lieferbar: boolean;
    bild: number;
  }[];
  inhalt: string | null;
  lieferzeit: string | null;
};

type KatalogUebersicht = {
  produkte: { slug: string; kategorie: string | null }[];
  laender: string[];
};

/**
 * Das HTML aus dem Shop bringt eigene <style>-Blöcke für das Divi-Theme mit.
 * Hier würden sie die Seite von onefam.ch mitgestalten — deshalb raus; die
 * Gestaltung übernimmt components/shop/ProduktAnsicht.tsx.
 */
function ohneStil(html: string) {
  return html.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/\sstyle="[^"]*"/gi, '');
}

/**
 * HTML aus dem Shop für onefam.ch herrichten: ohne dessen Gestaltung, und Links
 * ohne Domain auf den Shop gerichtet. In den Texten stehen Verweise wie
 * href="/shipping-policy/" — auf onefam.ch gibt es diese Seiten (noch) nicht,
 * der Link lief dort ins Leere (gemerkt am 21.11.2026, betraf auch die
 * Produktseiten). Mit Sprachpräfix, sonst landet ein französischer Besucher
 * auf der englischen Versandseite.
 */
function shopHtml(html: string, locale: Locale) {
  const basis = `${SHOP}${locale === 'en' ? '' : `/${locale}`}`;
  return ohneStil(html).replace(/href="\/(?!\/)/g, `href="${basis}/`);
}

/**
 * Zerlegt den Inhalt einer Produktseite in seine Teile (21.11.2026).
 *
 * Der Shop liefert EIN Stück HTML: die Erzählung zum Motiv (Snippet 68), darin als
 * letzte Zeile die Angaben zum Stück (<p class="onefam-stueck">), dann drei
 * <details> — Grössentabelle, Material, Versand (Snippets 61, 62, 69). Im Shop
 * stehen sie untereinander. Auf onefam.ch werden daraus Reiter direkt unter dem
 * Kaufknopf, und die Grössentabelle ist von der Grössenwahl aus erreichbar —
 * dafür braucht die Seite die Teile einzeln.
 *
 * Bewusst ohne HTML-Bibliothek: Das Format kommt aus den eigenen Snippets und
 * ist flach (keine verschachtelten <details>). Passt es einmal nicht, bleibt
 * alles in `erzaehlung` — die Seite zeigt dann den ganzen Text statt nichts.
 */
function teileInhalt(html: string): Produkt['abschnitte'] {
  const klappen: { titel: string; html: string }[] = [];
  let rest = html.replace(
    /<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g,
    (_ganz, titel: string, inhalt: string) => {
      klappen.push({ titel: titel.replace(/<[^>]+>/g, '').trim(), html: inhalt.trim() });
      return '';
    },
  );
  let stueck = null as string | null;
  rest = rest.replace(/<p class="onefam-stueck">([\s\S]*?)<\/p>/, (_ganz, inhalt: string) => {
    stueck = inhalt.trim();
    return '';
  });
  const erzaehlung = rest.trim();
  const hatText = erzaehlung.replace(/<[^>]+>/g, '').trim().length > 0;
  return { stueck, erzaehlung: hatText ? erzaehlung : null, klappen };
}

export async function holeProdukt(slug: string, locale: Locale): Promise<Produkt | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const antwort = await holeVomShop(`${SHOP}/wp-json/onefam/v1/katalog/${slug}?lang=${locale}`, {
    headers: { Cookie: `ofl=${locale}` },
    // Fünf Minuten wie der Zwischenspeicher im Shop selbst.
    next: { revalidate: 300 },
  });
  if (antwort.status === 404) return null;
  if (!antwort.ok) throw new Error(`Katalog ${slug}: ${antwort.status}`);
  const p = (await antwort.json()) as KatalogAntwort;

  // Welche Bilder zu welcher Farbe gehören, in welcher Reihenfolge, und welches das
  // Musterbild ist: lib/shop/farbbilder.ts (dort steht auch, warum).
  const jeFarbe = bilderJeFarbe(p.farben, p.bilder, p.varianten);
  // Freistehende Fassung, wo es sie gibt (lib/shop/schwebebilder.ts) — sonst das Shop-Bild.
  // Die Bildbeschreibungen der Mediathek tragen einen Gedankenstrich („Albanien Hoodie Aloe – Frau“).
  // Seit 31.12.2026 steht in sichtbaren Texten keiner mehr (Labi: „typisch KI-like“), also auch hier
  // nicht: Vorleseprogramme und Suchmaschinen lesen die Beschreibung. Ersetzt wird hier beim Lesen
  // und nicht in der Mediathek, weil dort rund 650 Bilder zu ändern wären und jedes neue Bild
  // den Strich wieder mitbrächte.
  const ohneStrich = (text: string) => text.replace(/\s+[–—]\s+/g, ', ');
  const alsBild = (b: KatalogBild, name: string) => ({
    src: schwebeBild(b.gross),
    klein: schwebeBild(b.klein, true),
    alt: ohneStrich(b.alt || '') || `${p.name}, ${name}`,
  });

  const farben: Farbe[] = p.farben.map((name) => {
    const f = jeFarbe.get(name);
    return {
      name,
      bilder: (f?.bilder ?? []).map((b) => alsBild(b, name)),
      muster: f?.muster ? alsBild(f.muster, name) : null,
    };
  });

  const varianten: Variante[] = p.varianten.map((v) => ({
    id: v.id,
    farbe: v.farbe,
    groesse: v.groesse,
    chf: v.chf,
    eur: v.eur,
    lieferbar: v.lieferbar,
  }));

  // Vorauswahl: die Farbe, zu der das erste Galeriebild gehört — dieselbe, die der
  // Shop zuerst zeigt. Gehört es zu keiner (Logo-Linien), die erste Farbe.
  const erstesId = p.bilder[0]?.id;
  const startFarbe =
    p.farben.find((name) => jeFarbe.get(name)?.eigene.some((b) => b.id === erstesId)) ?? p.farben[0] ?? '';

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    beschreibungHtml: shopHtml(p.inhalt ?? '', locale),
    // Grössentabelle hochkant: eine Zeile je Grösse, damit keine Grösse ausserhalb des Bildes steht (masstabelle.ts).
    abschnitte: teileInhalt(dreheMasstabelle(shopHtml(p.inhalt ?? '', locale))),
    lieferzeit: p.lieferzeit,
    kategorie: p.kategorie,
    farben,
    groessen: [...p.groessen].sort((a, b) => GROESSEN_REIHENFOLGE.indexOf(a) - GROESSEN_REIHENFOLGE.indexOf(b)),
    varianten,
    startFarbe,
    vorschauJpg: p.bilder[0] ? `${SHOP}/wp-content/uploads/og-jpg/${p.bilder[0].id}-825-f1.jpg` : null,
  };
}

/**
 * Gibt es das JPEG-Vorschaubild wirklich? (06.12.2026) Der Shop legt es nur für Bilder an,
 * die einmal über die alte Produktseite aufgerufen wurden (lib/shop/typen.ts, vorschauJpg).
 * Eine Vorschau, die auf ein fehlendes Bild zeigt, ist schlechter als das Markenbild —
 * deshalb einmal am Tag nachsehen. Antwortet der Shop nicht: kein eigenes Bild.
 */
export async function vorschauBildVorhanden(adresse: string): Promise<boolean> {
  try {
    const antwort = await holeVomShop(adresse, { method: 'HEAD', next: { revalidate: 86400 } });
    return antwort.ok && (antwort.headers.get('content-type') ?? '').startsWith('image/jpeg');
  } catch {
    return false;
  }
}

async function holeUebersicht(): Promise<KatalogUebersicht> {
  const antwort = await holeVomShop(`${SHOP}/wp-json/onefam/v1/katalog`, { next: { revalidate: 300 } });
  if (!antwort.ok) throw new Error(`Katalog-Übersicht: ${antwort.status}`);
  return antwort.json() as Promise<KatalogUebersicht>;
}

/** Alle öffentlichen Produkte (am 20.11.2026: 18), für Sitemap und llms.txt. */
export async function holeProduktSlugs(): Promise<string[]> {
  return (await holeUebersicht()).produkte.map((p) => p.slug);
}

/** Alle Kategorien mit mindestens einem öffentlichen Produkt (am 20.11.2026: vier Länder, zwei Logo-Linien). */
export async function holeKategorieSlugs(): Promise<string[]> {
  const kategorien = (await holeUebersicht()).produkte.map((p) => p.kategorie);
  return [...new Set(kategorien.filter((k): k is string => !!k))];
}

type KategorieAntwort = {
  slug: string;
  name: string;
  text: string | null;
  motiv: { absaetze: string[]; schluss: string; titel: { zeichen: string; fuer: string } | null } | null;
  versand: { titel: string; html: string } | null;
  produkte: {
    slug: string;
    name: string;
    chf: number;
    eur: number | null;
    einheitlich: boolean;
    farben: number;
    bild: KatalogBild | null;
  }[];
};

/**
 * Eine Länderseite oder Kollektion: Name, Kategorietext, Produkte mit Preis.
 * Die Sprache geht wie bei holeProdukt als Cookie mit.
 */
export async function holeKategorie(slug: string, locale: Locale): Promise<Kategorie | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const antwort = await holeVomShop(`${SHOP}/wp-json/onefam/v1/katalog/kategorie/${slug}?lang=${locale}`, {
    headers: { Cookie: `ofl=${locale}` },
    next: { revalidate: 300 },
  });
  if (antwort.status === 404) return null;
  if (!antwort.ok) throw new Error(`Kategorie ${slug}: ${antwort.status}`);
  const k = (await antwort.json()) as KategorieAntwort;

  // Mindestens drei Absätze, sonst lässt sich der Text nicht sicher in
  // Erzählung, "Das Zeichen" und "Für wen" teilen — dann lieber keiner.
  const a = k.motiv?.absaetze ?? [];
  const motiv =
    k.motiv && a.length >= 3
      ? {
          erzaehlung: a.slice(0, -2),
          zeichen: a[a.length - 2],
          fuer: a[a.length - 1],
          schluss: k.motiv.schluss,
          titel: k.motiv.titel,
        }
      : null;

  return {
    slug: k.slug,
    name: k.name,
    text: k.text,
    motiv,
    versand: k.versand ? { titel: k.versand.titel, html: shopHtml(k.versand.html, locale) } : null,
    produkte: k.produkte.map((p) => ({
      slug: p.slug,
      name: p.name,
      chf: p.chf,
      eur: p.eur,
      einheitlich: p.einheitlich,
      farben: p.farben,
      // Kachelbild. Bei den Stick-Produkten (Shirt und Sweater, seit 20.12.2026) ist das Produktbild
      // des Shops selbst das gewählte Bild: das Modell in der Farbe, auf der man den Stick am besten
      // sieht. Es geht dem Eintrag in lib/shop/kachelbilder.ts vor — der zeigt dort noch den alten
      // Druck mit grossem Motiv. So schaltet die Kachel in dem Augenblick um, in dem der Shop das
      // neue Produktbild liefert, ohne dass hier etwas nachgezogen werden muss.
      //
      // Seit 23.12.2026 gilt dasselbe für die neuen Hoodie-Bilder der vier Länder: Auch dort ist das
      // Produktbild des Shops das gewählte Modellbild, und der Eintrag in kachelbilder.ts zeigt noch
      // das alte Bild (bei Afghanistan, Andorra und Argentinien im hellen Kasten). Jeder Hoodie
      // schaltet einzeln um, sobald er im Shop umgehängt ist.
      //
      // Seit 24.12.2026 gilt es auch für die Logo-Linie (istLogoBild): Hoodie, Sweater und Shirt
      // bekommen im Shop neue Bilder (Modell, Modell, Nahbild, freihängend). Die Logo-Hoodies traf
      // istHoodieBild schon; Sweater und Shirt heissen dort ohne "_Stick" und brauchen die eigene
      // Frage. Die sechs Logo-Einträge in kachelbilder.ts zeigen noch die alten Modellbilder im
      // hellen Kasten und gelten nur, bis der Shop das neue Produktbild liefert.
      bild: schwebeBild(
        p.bild?.gross && (istStickBild(p.bild.gross) || istHoodieBild(p.bild.gross) || istLogoBild(p.bild.gross))
          ? p.bild.gross
          : KACHELBILD[p.slug]
            ? `${SHOP}${KACHELBILD[p.slug]}`
            : (p.bild?.gross ?? ''),
      ),
      produktbild: p.bild?.gross ? schwebeBild(p.bild.gross) : null,
      vorschauJpg: p.bild ? `${SHOP}/wp-content/uploads/og-jpg/${p.bild.id}-825-f1.jpg` : null,
    })),
  };
}

/** Lieferländer des Shops (am 20.11.2026: 21 Länder, seit 21.11.2026: 19). */
export async function holeLieferlaender(): Promise<string[]> {
  return (await holeUebersicht()).laender;
}
