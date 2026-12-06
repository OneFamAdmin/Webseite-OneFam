import type { MetadataRoute } from 'next';
import { SITE_URL, sprachAlternativen } from '@/lib/seo';
import {
  DEFAULT_LOCALE,
  LOCALES,
  SHOP_AUF_ONEFAM,
  homePath,
  joinPath,
  kategoriePfad,
  legalPath,
  produktPfad,
  shopByCountryPfad,
  type Locale,
} from '@/i18n/routing';
import { holeKategorieSlugs, holeProduktSlugs } from '@/lib/shop/katalog';
import { LAENDER } from '@/lib/shop/laender';
import { sprachenMitText } from '@/lib/shop/laendertexte';

// Next.js liefert diese Datei unter /sitemap.xml aus. Sie enthält bewusst nur die
// Seiten, die auch in den Index sollen — /login, /mein-bereich, /join/bestaetigen
// und /admin tragen noindex und hätten hier nichts verloren.
//
// `lastModified` steht bewusst auf dem Build-Zeitpunkt statt auf einem gepflegten
// Datum pro Seite: ein falsches, altes Datum ist für Google schlechter als gar keins,
// und jeder Deploy ist tatsächlich der letzte Zeitpunkt, an dem sich etwas ändern konnte.
// Jede Adresse trägt seit 19.11.2026 ihre Sprachverweise (hreflang) auch in der
// Sitemap. Bis dahin standen sie nur im HTML; Google empfiehlt eine der beiden
// Stellen, beide zusammen sind die robusteste Fassung. Die Adressen müssen
// zeichengleich mit denen im HTML sein (lib/seo.ts), deshalb dieselben Helfer.
function sprachen(pfad: (l: Locale) => string, wurzel = false): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    const p = pfad(l);
    languages[l] = wurzel && p === '/' ? SITE_URL : `${SITE_URL}${p}`;
  }
  languages['x-default'] = languages[DEFAULT_LOCALE];
  return languages;
}

// Wie der Katalog: alle fünf Minuten neu. Ein Produkt, das im Shop dazukommt, steht
// damit ohne Deploy in der Sitemap.
export const revalidate = 300;

/**
 * Die Shop-Seiten (seit 06.12.2026): Übersicht, Länderseiten und Kollektionen, Produkte —
 * je viermal, mit Sprachverweisen. Bis dahin fehlten sie hier ganz und trugen "noindex".
 *
 * Nur mit dem Schalter (i18n/routing.ts, SHOP_AUF_ONEFAM): Ohne ihn antworten diese
 * Seiten mit 404, und eine Sitemap darf keine 404-Seite bewerben.
 * Antwortet der Shop nicht, bleibt die Liste leer — die übrige Sitemap steht trotzdem.
 * Warenkorb, Kasse und /danke gehören nicht hinein.
 */
async function shopSeiten(lastModified: Date): Promise<MetadataRoute.Sitemap> {
  if (!SHOP_AUF_ONEFAM) return [];
  const [kategorien, produkte] = await Promise.all([
    holeKategorieSlugs().catch(() => [] as string[]),
    holeProduktSlugs().catch(() => [] as string[]),
  ]);
  const eintraege = (
    pfad: (l: Locale) => string,
    changeFrequency: 'daily' | 'weekly',
    priority: number,
  ): MetadataRoute.Sitemap =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}${pfad(locale)}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages: sprachen(pfad) },
    }));
  // Länder ohne Produkte: ihre Seite (Text und Warteliste, components/shop/WunschLand.tsx)
  // gibt es nur in den Sprachen, in denen der Ländertext vorliegt — und nur diese Sprachen
  // stehen hier und in den Sprachverweisen. Antwortet der Katalog nicht, ist nicht zu
  // wissen, welche Länder Produkte haben; dann fehlen diese Seiten in der Sitemap, bis er
  // wieder antwortet (alle fünf Minuten neu).
  const kaufbar = new Set(kategorien);
  const wunschlaender =
    kategorien.length === 0
      ? []
      : LAENDER.filter((land) => !kaufbar.has(land.id)).flatMap((land) => {
          const mitText = sprachenMitText(land.id);
          const pfad = (l: Locale) => kategoriePfad(l, land.id);
          // Dieselbe Funktion wie im Seitenkopf (lib/shop/seoTexte.ts → wunschMetadata), damit
          // Sitemap und Seite dasselbe sagen — samt "x-default". Am 06.12.2026 gemessen: Die
          // Seite nannte fünf Verweise, die Sitemap für 984 Adressen nur vier.
          const verweise = sprachAlternativen(pfad, mitText);
          return mitText.map((locale) => ({
            url: `${SITE_URL}${pfad(locale)}`,
            lastModified,
            changeFrequency: 'monthly' as const,
            priority: 0.5,
            alternates: { languages: verweise },
          }));
        });
  return [
    ...eintraege(shopByCountryPfad, 'weekly', 0.9),
    ...kategorien.flatMap((slug) => eintraege((l) => kategoriePfad(l, slug), 'weekly', 0.8)),
    ...produkte.flatMap((slug) => eintraege((l) => produktPfad(l, slug), 'daily', 0.7)),
    ...wunschlaender,
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const start = sprachen(homePath, true);
  const join = sprachen(joinPath);

  return [
    // Ohne Schrägstrich am Ende — exakt so, wie der Canonical der Startseite lautet.
    // Sitemap und Canonical müssen zeichengleich sein, sonst meldet die Search Console
    // "Alternative Seite mit richtigem kanonischen Tag" statt einer sauberen Indexierung.
    // Startseite, /join, AGB, Datenschutz und Impressum gibt es in allen vier
    // Sprachen. Dazu seit 06.12.2026 die Shop-Seiten (shopSeiten oben).
    ...LOCALES.map((locale) => ({
      url: locale === DEFAULT_LOCALE ? SITE_URL : `${SITE_URL}${homePath(locale)}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: locale === DEFAULT_LOCALE ? 1 : 0.9,
      alternates: { languages: start },
    })),
    ...LOCALES.map((locale) => ({
      url: `${SITE_URL}${joinPath(locale)}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: join },
    })),
  // /archiv ist seit dem 09.08.2026 deaktiviert und liefert 404. Eine Sitemap, die
    // eine 404-Seite bewirbt, schickt Google auf einen Fehler. Deshalb kein Eintrag.
    // AGB, Datenschutz und seit dem 10.08.2026 auch das Impressum gibt es in vier
    // Sprachen und gehören deshalb viermal in die Sitemap.
    ...LOCALES.flatMap((locale) =>
      (['agb', 'datenschutz', 'impressum'] as const).map((seite) => ({
        url: `${SITE_URL}${legalPath(locale, seite)}`,
        lastModified,
        changeFrequency: 'yearly' as const,
        priority: 0.3,
        alternates: { languages: sprachen((l) => legalPath(l, seite)) },
      })),
    ),
    ...(await shopSeiten(lastModified)),
  ];
}
