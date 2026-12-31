import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Nav from '@/components/Nav';
import MaxWidth from '@/components/MaxWidth';
import SiteFooter from '@/components/SiteFooter';
import ProduktAnsicht from '@/components/shop/ProduktAnsicht';
import { holeLieferlaender, holeProdukt, vorschauBildVorhanden } from '@/lib/shop/katalog';
import { wartelistenSchluessel } from '@/lib/shop/laender';
import { alsGeschichteHtml, laendertext } from '@/lib/shop/laendertexte';
import { produktMetadata } from '@/lib/shop/seoTexte';
import { heuteImShop, holeRunde, kaufstandMitWechseln } from '@/lib/shop/vorbestellung';
import { brotkrumenSchema, jsonLd, lieferdatumFuerGoogle, produktSchema } from '@/lib/schema';
import { SITE_URL, ohneInhaltMetadata } from '@/lib/seo';
import {
  SHOP_AUF_ONEFAM,
  LOCALES,
  homePath,
  isLocale,
  kategoriePfad,
  produktPfad,
  shopByCountryPfad,
  warenkorbPfad,
  type Locale,
} from '@/i18n/routing';

// Produktseite auf onefam.ch — als Probeaufbau am 20.11.2026 entstanden, seit 22.11.2026 live.
//
// Plan: docs/plan-zusammenfuehrung-onefam.md, Schritt 0. Daten aus WooCommerce
// (lib/shop/katalog.ts), Warenkorb über /api/shop/warenkorb.
//
// SUCHMASCHINEN (Plan Schritt 4, umgesetzt am 06.12.2026): Bis dahin trug die Seite
// "noindex, nofollow" aus der Zeit des Probeaufbaus — zwei Wochen nach dem Livegang
// noch immer, mit der Startseite als kanonischer Adresse und deren Beschreibung.
// Jetzt: Titel und Beschreibung mit dem, wonach gesucht wird (lib/shop/seoTexte.ts),
// kanonische Adresse, Sprachverweise, Vorschaubild des Teils und Produktdaten
// (lib/schema.ts: Preis in CHF und EUR-Festpreis, Kaufstand, Marke).

type Props = { params: Promise<{ locale: string; slug: string }> };

// Fünf Minuten wie die Datenabfrage — Preise und Lager bleiben damit aktuell,
// ohne dass jeder Aufruf WordPress lädt.
export const revalidate = 300;

// Ohne generateStaticParams markierte der Bau die Seite als dynamisch (gemessen
// 20.11.2026) — dann rechnet Vercel sie bei jedem Aufruf neu, statt sie aus dem
// Zwischenspeicher zu liefern. Welche Liste zurückkommt und warum, steht in der Funktion.
export function generateStaticParams(): { locale: string; slug: string }[] {
  // Ohne den Schalter gibt es diese Seiten nicht — dann auch nichts beim Shop holen.
  // Zurück kommt trotzdem EIN Platzhalter je Sprache statt einer leeren Liste. Am
  // 21.11.2026 gemessen (Next.js 15.3.6): Bei leerer Liste antwortete JEDE Adresse
  // dieser Route mit 500 statt 404 (DYNAMIC_SERVER_USAGE; app/layout.tsx liest die
  // Kopfzeilen der Anfrage, und ohne eine einzige beim Bauen erzeugte Seite gilt die
  // Route als rein statisch). Mit einem Platzhalter: 404, kein Fehler im Protokoll.
  // Seit 31.12.2026 liest app/layout.tsx keine Kopfzeilen mehr; der Platzhalter bleibt
  // trotzdem, als Sicherung, falls das je wieder jemand einbaut.
  // Dasselbe gilt für jede Adresse unter /produkt/.
  // Der Platzhalter selbst antwortet mit 404 (Sperre in der Seite). Nicht entfernen.
  if (!SHOP_AUF_ONEFAM) return LOCALES.map((locale) => ({ locale, slug: 'gesperrt' }));
  // MIT dem Schalter: eine leere Liste (seit 31.12.2026). Jede Seite wird beim ERSTEN Aufruf
  // gebaut, gespeichert und danach alle fünf Minuten im Hintergrund erneuert (revalidate oben).
  // Vorgebaut wird beim Bauen keine. Zwei Gründe, beide am 31.12.2026 gemessen:
  //   - Der erste Bau, der wirklich alle Seiten vorbaute (rund 580 in vier Sprachen), schickte
  //     mehrere hundert Abrufe auf einmal an den Shop. Der antwortete mit 503, der Bau brach ab.
  //   - Ein Bau soll nicht davon abhängen, dass der Shop gerade antwortet.
  // Bis dahin stand hier die Liste aller Produkte aus dem Katalog. Gewirkt hat sie nie: Das
  // Wurzel-Layout las die Kopfzeilen der Anfrage, und damit wurde jede Seite bei jedem
  // Aufruf neu gerechnet (app/layout.tsx).
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  // Kein `{}`: Das erbte Titel und kanonische Adresse der Startseite (lib/seo.ts, ohneInhaltMetadata).
  const produkt = await holeProdukt(slug, locale).catch(() => 'stoerung' as const);
  if (produkt === 'stoerung') return ohneInhaltMetadata(locale, 'stoerung');
  if (!produkt) return ohneInhaltMetadata(locale, 'fehlt');
  const { fuer, motiv } = await einstieg(locale, produkt.kategorie?.slug);
  const jpg = produkt.vorschauJpg;
  return produktMetadata({
    locale,
    slug: produkt.slug,
    name: produkt.name,
    groessen: produkt.groessen,
    farben: produkt.farben.length,
    fuer,
    motiv,
    pfad: (l) => produktPfad(l, slug),
    bild: jpg && (await vorschauBildVorhanden(jpg)) ? { url: jpg, alt: produkt.name, width: 825, height: 1024 } : null,
  });
}

/**
 * Die beiden Sätze des Einstiegs der Länderseite ("Der Doppeladler liegt mitten im
 * Lachen." / "Für alle, die Besa nicht erklären müssen."). Sie machen die Beschreibung
 * jedes Produkts eigen. Quelle wie auf der Länderseite: der Ländertext aus dem Repo,
 * sonst messages "shop_kategorien".
 */
async function einstieg(locale: Locale, katSlug: string | undefined) {
  if (!katSlug) return { fuer: null, motiv: null };
  const text = laendertext(katSlug, locale);
  if (text) return { fuer: text.fuer, motiv: text.motiv };
  const t = await getTranslations({ locale, namespace: 'shop_kategorien' });
  return {
    fuer: t.has(`${katSlug}.fuer`) ? t(`${katSlug}.fuer`) : null,
    motiv: t.has(`${katSlug}.motiv`) ? t(`${katSlug}.motiv`) : null,
  };
}

/** Niedrigster und höchster Wert einer Preisliste. */
function spanne(werte: number[]) {
  return { von: Math.min(...werte), bis: Math.max(...werte) };
}

export default async function ProduktSeite({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  // Gesperrt, solange der Shop nicht auf onefam.ch läuft: ohne den Schalter antwortet
  // die Seite mit 404 (i18n/routing.ts, SHOP_AUF_ONEFAM). Die Sperre steht NACH
  // setRequestLocale: Die 404-Seite ist übersetzt, und ohne gesetzte Sprache liest
  // next-intl die Kopfzeilen der Anfrage — auf einer statisch erneuerten Seite ist
  // das ein Serverfehler (gemessen am 21.11.2026: 500 statt 404, DYNAMIC_SERVER_USAGE).
  if (!SHOP_AUF_ONEFAM) notFound();

  const geholt = await holeProdukt(slug, locale);
  if (!geholt) notFound();

  // Die Erzählung im Reiter "Geschichte": der Ländertext aus dem Repo, wenn es ihn in
  // dieser Sprache gibt, sonst wie bisher der Text aus dem Shop (lib/shop/laendertexte.ts).
  const text = laendertext(geholt.kategorie?.slug, locale);
  const produkt = text
    ? { ...geholt, abschnitte: { ...geholt.abschnitte, erzaehlung: alsGeschichteHtml(text) } }
    : geholt;

  // Vorbestellbar oder gesperrt (06.12.2026): Bestellt werden kann nur, was zu einer
  // offenen Vorbestellrunde gehört; die Runde hält der Shop (lib/shop/vorbestellung.ts).
  // Antwortet er nicht, ist das Teil gesperrt — die Seite steht trotzdem.
  // Die Seite wird gespeichert ausgeliefert und alle fünf Minuten erneuert, WENN jemand sie
  // aufruft (revalidate oben). Ohne Aufruf kann sie älter sein. Damit sie am ersten Tag der
  // Runde trotzdem stimmt, reist mit, was ab wann gilt (`wechsel`); der Browser wählt nach dem
  // heutigen Tag. Der Server prüft beim Hineinlegen und an der Kasse noch einmal.
  const heute = heuteImShop();
  const { kauf, wechsel } = kaufstandMitWechseln(produkt.slug, await holeRunde(), heute);

  // Die Zeile über dem Produktnamen führt zur Länderseite und heisst wie sie
  // ("Albanien", nicht der englische WooCommerce-Name "Albania"). Die Linie "Logo Black"
  // hiess bis 22.11.2026 auf Deutsch "Schwarzes Logo" — direkt über "Logo Black Hoodie";
  // seither trägt sie in allen vier Sprachen den Namen ihrer Produkte (messages, shop_kategorien).
  const tKat = await getTranslations({ locale, namespace: 'shop_kategorien' });
  const katSlug = produkt.kategorie?.slug;
  const kategorieName =
    katSlug && tKat.has(`${katSlug}.name`) ? tKat(`${katSlug}.name`) : (produkt.kategorie?.name ?? null);

  // Strukturierte Daten (06.12.2026). Preise nur, wie der Katalog sie liefert: fehlt auf
  // einer Variante der EUR-Festpreis, gibt es kein EUR-Angebot — umgerechnet wird nie.
  const adresse = `${SITE_URL}${produktPfad(locale, slug)}`;
  const start = homePath(locale) === '/' ? SITE_URL : `${SITE_URL}${homePath(locale)}`;
  const tLaender = await getTranslations({ locale, namespace: 'shop_laender' });
  const { fuer, motiv } = await einstieg(locale, katSlug);
  const eurPreise = produkt.varianten.map((v) => v.eur);
  const lieferlaender = await holeLieferlaender().catch(() => [] as string[]);
  const produktDaten =
    produkt.varianten.length > 0
      ? produktSchema({
          name: produkt.name,
          beschreibung: [motiv, fuer].filter(Boolean).join(' ') || produkt.name,
          url: adresse,
          // Je Farbe das Musterbild — das freihängende Teil in dieser Farbe (seit 20.12.2026 nicht
          // mehr zwingend das erste der Galerie, lib/shop/farbbilder.ts).
          bilder: [...new Set(produkt.farben.map((f) => f.muster?.src).filter((b): b is string => !!b))],
          slug: produkt.slug,
          kategorie: kategorieName,
          farben: produkt.farben.map((f) => f.name),
          groessen: produkt.groessen,
          chf: spanne(produkt.varianten.map((v) => v.chf)),
          eur: eurPreise.every((p): p is number => p !== null) ? spanne(eurPreise) : null,
          verfuegbarkeit: kauf.art === 'vorbestellung' ? 'PreOrder' : 'OutOfStock',
          lieferlaenderEur: lieferlaender.filter((land) => land !== 'CH' && land !== 'LI'),
          // Liefertermin der Runde, derselbe, der unter dem Knopf steht (12.12.2026).
          lieferdatum: kauf.art === 'vorbestellung' ? lieferdatumFuerGoogle(kauf.liefertermin, heute) : null,
        })
      : null;
  const pfadDaten = brotkrumenSchema([
    { name: 'OneFam', url: start },
    { name: tLaender('titel'), url: `${SITE_URL}${shopByCountryPfad(locale)}` },
    ...(katSlug && kategorieName ? [{ name: kategorieName, url: `${SITE_URL}${kategoriePfad(locale, katSlug)}` }] : []),
    { name: produkt.name, url: adresse },
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-bg pt-14 md:pt-16">
      {produktDaten && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(produktDaten)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pfadDaten)} />
      <Nav shop />
      <main className="flex-1 py-10 md:py-16">
        <MaxWidth>
          <ProduktAnsicht
            produkt={produkt}
            warenkorbPfad={warenkorbPfad(locale)}
            kategoriePfad={katSlug ? kategoriePfad(locale, katSlug) : null}
            kategorieName={kategorieName}
            kauf={kauf}
            kaufWechsel={wechsel}
            warteliste={wartelistenSchluessel(katSlug)}
          />
        </MaxWidth>
      </main>
      <SiteFooter />
    </div>
  );
}
