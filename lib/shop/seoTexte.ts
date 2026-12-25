import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { SITE_NAME, pageMetadata, sprachAlternativen } from '@/lib/seo';
import type { Locale } from '@/i18n/routing';

// lib/shop/seoTexte.ts — NUR serverseitig benutzen.
//
// Titel und Beschreibung der Shop-Seiten für Suchmaschinen (06.12.2026).
//
// AUSGANGSLAGE, am 06.12.2026 ausgeloggt gemessen: Länderübersicht, Länderseiten und
// Produktseiten standen seit dem Probeaufbau auf "noindex, nofollow", zeigten als
// kanonische Adresse auf die Startseite, hatten keine Sprachverweise und fehlten in
// der Sitemap. Der Titel hiess "Albanien | OneFam", die Produktseite trug die
// Beschreibung der Startseite. Google durfte keine dieser Seiten aufnehmen.
//
// WONACH GESUCHT WIRD, am selben Tag an den Suchvorschlägen von Google abgelesen
// (suggestqueries, je Sprache und Land): "albanien hoodie", "albanien pullover",
// "albanien pullover herren/damen", "albanien t-shirt", "albanien flagge t shirt",
// "albanien geschenke", "albania flag hoodie", "albania sweatshirt", "sweat albanie",
// "sweat a capuche albanie", "pull albanie", "t-shirt albanie", "sudadera argentina",
// "camiseta argentina". Das Muster ist in jeder Sprache "Land + Kleidungsstück".
// Deshalb steht genau das vorn im Titel — und zwar mit dem Wort, das getippt wird:
// "Pullover" (nicht nur "Sweater"), "Sweatshirt", "sweat à capuche" und "pull",
// "sudadera" und "camiseta". Die Produkte selbst heissen weiter Hoodie, Sweater, Shirt.
//
// WAS HIER BEWUSST NICHT STEHT:
//   - Kein Preis in der Beschreibung: Er hängt an der Währung des Geräts
//     (lib/shop/waehrung.ts). Die Preise stehen in den Produktdaten (lib/schema.ts).
//   - Nicht "kaufen" und nicht "lieferbar": Bestellt werden kann nur in einer offenen
//     Vorbestellrunde (lib/shop/vorbestellung.ts). Die Beschreibung sagt, was das Teil
//     ist, nicht, dass man es heute bekommt.
//   - Nicht "Trikot", "Nationalmannschaft", "Fanartikel": Wer das sucht, will ein
//     Fussballtrikot. Er findet hier keines und geht wieder — und die Wörter gehören
//     zu Verbänden, nicht zu uns.
//
// Die Muster stehen in messages/<sprache>.json unter "shop_seo". Wer eines ändert,
// zieht alle vier Sprachen nach.

/** Länge, bis zu der Google eine Beschreibung in der Regel ganz zeigt. */
const BESCHREIBUNG_MAX = 158;

/** Länge, bis zu der Google einen Titel in der Regel ganz zeigt. */
const TITEL_MAX = 60;

/**
 * Hängt " | OneFam" nur an, wenn der Titel damit noch ganz gezeigt wird.
 *
 * Gemessen am 06.12.2026 über alle 1000 Länderadressen (250 Länder × 4 Sprachen): Mit
 * fest angehängter Marke waren 591 Titel länger als 60 Zeichen, im Französischen und
 * Spanischen fast alle ("… – liste d’attente | OneFam"). Abgeschnitten wird hinten —
 * also zuerst die Marke und dann der Hinweis "Warteliste", der dem Suchenden vor dem
 * Klick sagen soll, dass er sich eintragen und noch nicht bestellen kann. Die Marke
 * zeigt Google ohnehin als Namen der Website über dem Treffer; der Hinweis ist wichtiger.
 */
function mitMarke(titel: string): string {
  const mit = `${titel} | ${SITE_NAME}`;
  return mit.length <= TITEL_MAX ? mit : titel;
}

/**
 * Setzt die Beschreibung aus Pflichtteil und Zugaben zusammen; eine Zugabe fällt weg, wenn
 * es mit ihr zu lang wird.
 *
 * Passt die erste Zugabe nicht, wird die nächste trotzdem versucht (seit 06.12.2026; vorher
 * brach die Schleife ab). Gemessen an /es/kosovo: Der Motivsatz war zwei Zeichen zu lang,
 * der kürzere Satz "Para quienes vuelven a casa en agosto." hätte gepasst — und die
 * Beschreibung blieb ohne jeden eigenen Satz des Landes.
 */
function kuerze(pflicht: string, zugaben: (string | null | undefined)[]): string {
  let text = pflicht.trim();
  for (const z of zugaben) {
    if (!z) continue;
    const mit = `${text} ${z.trim()}`;
    if (mit.length > BESCHREIBUNG_MAX) continue;
    text = mit;
  }
  return text;
}

/**
 * Beschreibung mit BEIDEN Sätzen der Kollektion (seit 25.12.2026).
 *
 * Gemessen am 25.12.2026 an allen 128 öffentlichen Kollektions- und Produktseiten: Auf 53
 * fehlte der zweite Satz ("Für alle, die …"), weil Pflichtteil und beide Sätze zusammen
 * länger als 158 Zeichen waren — französisch auf 23 von 32 Seiten, spanisch auf 13, englisch
 * auf 9, deutsch auf 8. Gerade dieser Satz sagt, für wen das Teil ist.
 *
 * Deshalb gibt es den Pflichtteil in zwei Fassungen (wie schon bei den Wartelisten-Seiten,
 * wunschMetadata): Passen neben die lange nicht beide Sätze, kommt die kurze zum Zug. Sie
 * nennt weiter Namen, Kleidungsstück und Bio-Baumwolle, lässt aber "unisex" und das Wort
 * "Grössen" weg. Passt es auch damit nicht, bleibt es beim alten Verhalten (kuerze).
 */
function mitBeidenSaetzen(lang: string, kurz: string, motiv: string | null, fuer: string | null): string {
  if (!motiv || !fuer) return kuerze(lang, [motiv, fuer]);
  for (const pflicht of [lang, kurz]) {
    const alles = `${pflicht.trim()} ${motiv.trim()} ${fuer.trim()}`;
    if (alles.length <= BESCHREIBUNG_MAX) return alles;
  }
  return kuerze(lang, [motiv, fuer]);
}

export type SeoBild = { url: string; alt: string; width?: number; height?: number };

/** Hoodie, Sweater oder Shirt — am Ende des Slugs abgelesen, wie im Shop (Snippet 68). */
export function produktArt(slug: string): 'hoodie' | 'sweater' | 'shirt' | null {
  if (slug.endsWith('-hoodie')) return 'hoodie';
  if (slug.endsWith('-sweater')) return 'sweater';
  if (slug.endsWith('-shirt')) return 'shirt';
  return null;
}

/** Metadaten der Übersicht "Nach Land shoppen". */
export async function uebersichtMetadata(locale: Locale, pfad: (l: Locale) => string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'shop_seo' });
  return pageMetadata({
    title: mitMarke(t('uebersicht_titel')),
    description: t('uebersicht_beschreibung'),
    path: pfad(locale),
    locale,
    languages: sprachAlternativen(pfad),
  });
}

/**
 * Metadaten einer Länderseite oder Kollektion.
 * `fuer` und `motiv` sind die beiden Sätze des Einstiegs; sie machen die Beschreibung
 * jedes Landes eigen ("Der Doppeladler liegt mitten im Lachen. Für alle, die Besa
 * nicht erklären müssen.").
 */
export async function kategorieMetadata({
  locale,
  name,
  fuer,
  motiv,
  pfad,
  bild,
}: {
  locale: Locale;
  name: string;
  fuer: string | null;
  motiv: string | null;
  pfad: (l: Locale) => string;
  bild?: SeoBild | null;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'shop_seo' });
  // Ohne die beiden Sätze endet das Muster mit zwei Leerstellen — deshalb getrennt füllen.
  const pflicht = t('kategorie_beschreibung', { name, motiv: '', fuer: '' });
  return pageMetadata({
    title: mitMarke(t('kategorie_titel', { name })),
    description: mitBeidenSaetzen(pflicht, t('kategorie_beschreibung_kurz', { name }), motiv, fuer),
    path: pfad(locale),
    locale,
    languages: sprachAlternativen(pfad),
    ...(bild ? { bild } : {}),
  });
}

/**
 * Metadaten der Seite eines Landes, das es noch nicht zu bestellen gibt (Warteliste).
 * Titel und Beschreibung sagen das ausdrücklich: Wer "Schweiz Hoodie" sucht und hier
 * landet, soll vor dem Klick wissen, dass er sich eintragen und noch nicht bestellen kann.
 * `sprachen`: nur die Sprachen, in denen es den Text des Landes gibt.
 */
export async function wunschMetadata({
  locale,
  name,
  fuer,
  motiv,
  pfad,
  sprachen,
  bild,
}: {
  locale: Locale;
  name: string;
  fuer: string;
  motiv: string;
  pfad: (l: Locale) => string;
  sprachen: readonly Locale[];
  bild?: SeoBild | null;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'shop_seo' });
  // Zwei Fassungen des Pflichtteils. Passt neben die lange kein eigener Satz des Landes,
  // kommt die kurze zum Zug — sonst trügen Hunderte Seiten dieselbe Beschreibung, nur mit
  // anderem Ländernamen. Gemessen am 06.12.2026 mit nur der langen Fassung: einen eigenen
  // Satz hatten 174 von 250 deutschen, 156 englischen, 189 spanischen und 94 französischen
  // Länderseiten.
  const lang = t('wunsch_beschreibung', { name });
  const mitLang = kuerze(lang, [motiv, fuer]);
  const beschreibung =
    mitLang.length > lang.length
      ? mitLang
      : kuerze(t('wunsch_beschreibung_kurz', { name }), [motiv, fuer]);
  return pageMetadata({
    title: mitMarke(t('wunsch_titel', { name })),
    description: beschreibung,
    path: pfad(locale),
    locale,
    languages: sprachAlternativen(pfad, sprachen),
    ...(bild ? { bild } : {}),
  });
}

/** Metadaten einer Produktseite. Grössen und Farbzahl kommen aus dem Katalog, nicht aus einem Text. */
export async function produktMetadata({
  locale,
  slug,
  name,
  groessen,
  farben,
  fuer,
  motiv,
  pfad,
  bild,
}: {
  locale: Locale;
  slug: string;
  name: string;
  groessen: string[];
  farben: number;
  fuer: string | null;
  motiv: string | null;
  pfad: (l: Locale) => string;
  bild?: SeoBild | null;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'shop_seo' });
  const art = produktArt(slug);
  const titel = art ? t(`produkt_titel_${art}`, { name }) : name;
  const pflicht =
    groessen.length > 0
      ? t('produkt_beschreibung', {
          name,
          von: groessen[0],
          bis: groessen[groessen.length - 1],
          n: farben,
          motiv: '',
          fuer: '',
        })
      : name;
  const kurz =
    groessen.length > 0
      ? t('produkt_beschreibung_kurz', { name, von: groessen[0], bis: groessen[groessen.length - 1], n: farben })
      : name;
  return pageMetadata({
    title: mitMarke(titel),
    description: mitBeidenSaetzen(pflicht, kurz, motiv, fuer),
    path: pfad(locale),
    locale,
    languages: sprachAlternativen(pfad),
    ...(bild ? { bild } : {}),
  });
}
