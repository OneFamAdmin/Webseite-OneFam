import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Nav from '@/components/Nav';
import MaxWidth from '@/components/MaxWidth';
import SiteFooter from '@/components/SiteFooter';
import LaenderWand, { type Linie } from '@/components/shop/LaenderWand';
import { holeKategorie, holeKategorieSlugs } from '@/lib/shop/katalog';
import { LAENDER, LOGO_BALD, wartelistenSchluessel } from '@/lib/shop/laender';
import { kennungenMitText } from '@/lib/shop/laendertexte';
import { ZEICHENBILD } from '@/lib/shop/zeichenbilder';
import { SITE_URL } from '@/lib/seo';
import { uebersichtMetadata } from '@/lib/shop/seoTexte';
import { SHOP_AUF_ONEFAM, LOCALES, isLocale, shopByCountryPfad } from '@/i18n/routing';

// "Nach Land shoppen" — /shop-by-country, /de/shop-by-country …
// Als Probeaufbau am 21.11.2026 entstanden, seit 22.11.2026 live.
// Plan: docs/plan-zusammenfuehrung-onefam.md.
//
// Die Übersicht des Shops: was es schon gibt (Länder und die beiden
// Logo-Linien) und die Wunschwand mit allen übrigen Ländern samt Warteliste.
// Aufbau und Gründe stehen in components/shop/LaenderWand.tsx.
//
// WAS "SCHON ZU KAUFEN" HEISST, entscheidet der Katalog: eine Kategorie mit
// mindestens einem Produkt. Trägt sie die Kennung eines Landes aus
// lib/shop/laender.ts, ist sie ein Land, sonst eine Linie (heute die beiden
// Logos). Ein neues Land erscheint also von selbst unter "Jetzt verfügbar" und
// verschwindet aus der Wunschwand, sobald es Produkte hat — im Shop musste
// dafür ein Schalter in der Länderliste umgelegt werden.

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 300;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

// Bis 06.12.2026 stand hier "noindex, nofollow" aus der Zeit des Probeaufbaus — der Shop
// lief da schon zwei Wochen auf onefam.ch (seit 22.11.2026), und Google durfte keine
// seiner Seiten aufnehmen. Jetzt: eigener Titel mit den Suchbegriffen, kanonische
// Adresse, Sprachverweise (lib/shop/seoTexte.ts). Die Seite steht auch in der Sitemap.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return uebersichtMetadata(locale, shopByCountryPfad);
}

export default async function ShopByCountry({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  // Gesperrt, solange der Shop nicht auf onefam.ch läuft: ohne den Schalter antwortet
  // die Seite mit 404 (i18n/routing.ts, SHOP_AUF_ONEFAM). Die Sperre steht NACH
  // setRequestLocale: Die 404-Seite ist übersetzt, und ohne gesetzte Sprache liest
  // next-intl die Kopfzeilen der Anfrage — auf einer statisch erneuerten Seite ist
  // das ein Serverfehler (gemessen am 21.11.2026: 500 statt 404, DYNAMIC_SERVER_USAGE).
  if (!SHOP_AUF_ONEFAM) notFound();

  const t = await getTranslations({ locale, namespace: 'shop_laender' });
  const tKat = await getTranslations({ locale, namespace: 'shop_kategorien' });

  const slugs = await holeKategorieSlugs();
  const kategorien = (await Promise.all(slugs.map((s) => holeKategorie(s, locale)))).filter(
    (k): k is NonNullable<typeof k> => !!k && k.produkte.length > 0,
  );

  const alsLinie = (k: (typeof kategorien)[number]): Linie => ({
    slug: k.slug,
    name: tKat.has(`${k.slug}.name`) ? tKat(`${k.slug}.name`) : k.name,
    bild: k.produkte[0].produktbild ?? k.produkte[0].bild,
    // Länder mit Eintrag zeigen das Zeichen gross statt des ganzen Hoodies (lib/shop/zeichenbilder.ts).
    zeichen: ZEICHENBILD[k.slug] ?? null,
    produkte: k.produkte,
  });

  const vergleich = new Intl.Collator(locale, { sensitivity: 'base' });
  const land = new Map(LAENDER.map((l) => [l.id, l]));
  const kaufbar = new Set(kategorien.map((k) => k.slug));

  // Die Namen eines Landes in den übrigen Sprachen der Seite, nur für die Suche (seit 21.12.2026,
  // Begründung in components/shop/LaenderWand.tsx bei `trifft`). Nur was sich vom Namen der
  // Seitensprache und vom englischen unterscheidet — "Argentina" steht nicht zweimal in der Seite.
  const auchNamen = (l: (typeof LAENDER)[number]) => {
    const schon = new Set([l[locale].toLowerCase(), l.en.toLowerCase()]);
    return [...new Set([l.de, l.fr, l.es])].filter((n) => !schon.has(n.toLowerCase()));
  };

  const verfuegbar = kategorien
    .filter((k) => land.has(k.slug))
    .map((k) => ({ ...alsLinie(k), en: land.get(k.slug)!.en, auch: auchNamen(land.get(k.slug)!) }))
    .sort((a, b) => vergleich.compare(a.name, b.name));
  const linien = kategorien.filter((k) => !land.has(k.slug)).map(alsLinie);

  // Länder, für die es in dieser Sprache eine eigene Seite gibt (lib/shop/laendertexte.ts).
  const mitSeite = new Set(kennungenMitText(locale));
  const wand = LAENDER.filter((l) => !kaufbar.has(l.id))
    .map((l) => ({
      id: l.id,
      en: l.en,
      auch: auchNamen(l),
      seite: mitSeite.has(l.id),
      name: l[locale],
      // Form im Satz ("Ich will die Schweiz"); Spanisch und Länder ohne Artikel: der Name.
      satz: (locale !== 'es' && l.satz?.[locale]) || l[locale],
    }))
    .sort((a, b) => vergleich.compare(a.name, b.name));

  // Eine Kachel "Bald verfügbar" fällt von selbst weg, sobald es die Linie im Katalog gibt (25.12.2026):
  // Sobald Logo White und Logo Pink im Shop veröffentlicht sind, steht die Linie mit ihren Produkten
  // in der Reihe — beides zugleich wäre dieselbe Linie zweimal.
  const linieDa = new Set(linien.map((l) => wartelistenSchluessel(l.slug)));
  const bald = LOGO_BALD.filter((b) => !linieDa.has(b.en)).map((b) => ({ en: b.en, bild: `https://shop.onefam.ch${b.bild}` }));

  return (
    <div className="flex min-h-screen flex-col bg-bg pt-14 md:pt-16">
      <Nav shop />
      <main className="flex-1 pb-20 pt-10 md:pb-28 md:pt-14">
        <MaxWidth>
          <header className="max-w-[40rem]">
            {/* Bis 21.11.2026 bis 70 px gross; das erste Produktbild begann damit erst bei
                526 px (0,65 Bildschirm). Fünf Referenzshops liegen bei 13,5–32 px
                (docs/REFERENZ-shopdesign.md). Jetzt höchstens 48 px. */}
            <h1 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] text-primary">
              {t('titel')}
            </h1>
            <p className="mt-3 max-w-[31rem] font-body text-base leading-[1.7] tracking-[0.012em] text-secondary">
              {t('intro')}
            </p>
          </header>

          <LaenderWand
            verfuegbar={verfuegbar}
            linien={linien}
            bald={bald}
            wand={wand}
            teilenUrl={`${SITE_URL}${shopByCountryPfad(locale)}`}
          />
        </MaxWidth>
      </main>
      <SiteFooter />
    </div>
  );
}
