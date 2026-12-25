import ShopBild from '@/components/shop/ShopBild';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import Button from '@/components/Button';
import MaxWidth from '@/components/MaxWidth';
import WartelisteEintrag from '@/components/shop/WartelisteEintrag';
import { BRAND_GRADIENT_CTA } from '@/lib/brand';
import type { Laendertext } from '@/lib/shop/laendertexte';
import { WARTELISTE_ZIEL } from '@/lib/shop/warteliste';
import { shopByCountryPfad, type Locale } from '@/i18n/routing';

// Die Seite eines Landes, das es noch NICHT zu bestellen gibt — /de/switzerland, /kosovo …
// (06.12.2026). Gezeigt von app/[locale]/[kategorie]/page.tsx, wenn es zu einer Kennung aus
// lib/shop/laender.ts keine Kategorie mit Produkten gibt, aber einen Ländertext.
//
// WARUM ES SIE GIBT:
//   - Labi am 06.12.2026: die Beschreibung, "was dieses Land ausmacht", für ALLE Länder.
//     Elf Länder hatten sie; die übrigen standen nur als Kachel auf der Wunschwand, und
//     für einen Text gab es dort keinen Platz.
//   - Gesucht wird in jeder Sprache "Land + Kleidungsstück" (lib/shop/seoTexte.ts). Für
//     239 von 250 Ländern hatte onefam.ch dazu keine Adresse, die Google zeigen könnte.
//     Die Seite sagt, was es werden soll, und nimmt den Eintrag in die Warteliste an.
//
// WAS SIE NICHT TUT — und warum das so bleiben muss:
//   - Sie verspricht kein Datum und kein "bald". Welches Land als Nächstes kommt, hängt
//     an den Einträgen (Ziel: WARTELISTE_ZIEL); zugesagt ist nichts. Titel, Beschreibung
//     und die Zeile über der Überschrift sagen ausdrücklich "noch nicht bestellbar".
//   - Sie zeigt kein Produktbild und keinen Preis: Es gibt das Teil noch nicht. Zu sehen
//     ist das Zeichen, wie es auf dem Stoff sitzt (public/shop/zeichen/<id>.webp, dieselbe
//     Kachel wie auf der Wunschwand, dort in klein).
//   - Keine Produktdaten für Suchmaschinen (kein Product, kein Offer) — nur der Weg zur Seite.
//
// AUFBAU wie die Länderseite mit Produkten, damit ein Land beim Start nicht die Gestalt
// wechselt: Einstieg, Erzählung, "Das Zeichen" / "Für wen", Schlusszeile. An der Stelle
// der Teile steht der Eintrag in die Warteliste — dieselbe Liste und dieselben Sätze wie
// im Fenster der Wunschwand (components/shop/LaenderWand.tsx, Snippet 18 im Shop).

// Derselbe helle Ton wie der Claim im Hero der Startseite (components/Hero.tsx).
const CLAIM_TON = '#EBD9A6';
const FLIESSTEXT = 'font-body leading-[1.75] tracking-[0.012em] text-secondary';

const UEBERSCHRIFTEN: Record<Locale, { zeichen: string; fuer: string }> = {
  // Dieselben wie auf der Länderseite mit Produkten (lib/shop/laendertexte.ts).
  de: { zeichen: 'Das Zeichen.', fuer: 'Für wen.' },
  en: { zeichen: 'The mark.', fuer: 'For whom.' },
  fr: { zeichen: 'Le signe.', fuer: 'Pour qui.' },
  es: { zeichen: 'El signo.', fuer: 'Para quien.' },
};

export default async function WunschLand({
  locale,
  id,
  name,
  satz,
  schluessel,
  text,
}: {
  locale: Locale;
  /** Kennung aus lib/shop/laender.ts — zugleich der Dateiname der Kachel. */
  id: string;
  name: string;
  /** Der Name in der Form im Satz ("Ich will die Schweiz"). */
  satz: string;
  /** Unter diesem Namen führt der Shop die Warteliste (Land.en). */
  schluessel: string;
  text: Laendertext;
}) {
  const t = await getTranslations({ locale, namespace: 'shop_laender' });
  const titel = UEBERSCHRIFTEN[locale];

  return (
    <main className="flex-1">
      {/* 1. Einstieg */}
      <section className="py-12 md:py-20">
        <MaxWidth>
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-20">
            <div>
              {/* Eine Überschrift, zwei Zeilen: der Name des Landes gehört für
                  Suchmaschinen in die h1, die grosse Zeile trägt die Aussage. */}
              <h1>
                <span className="block font-body text-sm font-medium uppercase tracking-[0.22em] text-gold">
                  {name}
                </span>
                <span
                  className="mt-5 block font-serif text-[clamp(2.5rem,5.6vw,4.4rem)] font-normal leading-[1.06]"
                  style={{ color: CLAIM_TON }}
                >
                  {text.fuer}
                </span>
              </h1>
              <p className={`mt-7 max-w-[31rem] text-lg ${FLIESSTEXT}`}>{text.motiv}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Button as="a" href="#eintragen" variant="primary" style={{ background: BRAND_GRADIENT_CTA }}>
                  {t('knopf', { land: satz })} <span aria-hidden="true">→</span>
                </Button>
                <span className="font-body text-sm text-secondary">{t('wunsch_stand')}</span>
              </div>
            </div>

            <div className="relative aspect-[4/5] w-full lg:max-w-[32rem] lg:justify-self-end">
              <ShopBild
                src={`/shop/zeichen/${id}.webp`}
                // Die Bildsuche liest diesen Satz. Er sagt, was zu sehen ist — nicht bloss den Ländernamen.
                alt={t('wunsch_bild_alt', { name })}
                fill
                unoptimized
                priority
                className="object-contain"
              />
            </div>
          </div>
        </MaxWidth>
      </section>

      {/* 2. Erzählung: was man über das Land sagt, und die belegte Besonderheit */}
      <section className="border-t border-white/10 py-16 md:py-24">
        <MaxWidth>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-20">
            <p className="max-w-[40rem] font-serif text-[clamp(1.45rem,2.3vw,1.9rem)] font-normal leading-[1.4] text-primary">
              {text.sagt}
            </p>
            {text.detail && (
              <div className="max-w-[31rem] lg:pt-2">
                <p className={FLIESSTEXT}>{text.detail}</p>
              </div>
            )}
          </div>
        </MaxWidth>
      </section>

      {/* 3. Das Zeichen / Für wen */}
      <section className="border-t border-white/10 py-16 md:py-24">
        <MaxWidth>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-2 lg:gap-20">
            {[
              { titel: titel.zeichen, text: text.zeichen },
              { titel: titel.fuer, text: text.fuer_wen },
            ].map((block) => (
              <div key={block.titel} className="max-w-[31rem]">
                <h2 className="font-serif text-[clamp(1.7rem,3vw,2.3rem)] font-normal leading-[1.15] text-primary">
                  {block.titel}
                </h2>
                <p className={`mt-5 ${FLIESSTEXT}`}>{block.text}</p>
              </div>
            ))}
          </div>
        </MaxWidth>
      </section>

      {/* 4. Schlusszeile und der Eintrag in die Warteliste */}
      <section id="eintragen" className="scroll-mt-16 border-t border-white/10 py-20 md:py-28">
        <MaxWidth>
          <div className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
            <p
              className="font-serif text-[clamp(1.8rem,3.8vw,3rem)] font-normal italic leading-[1.2]"
              style={{ color: CLAIM_TON }}
            >
              {text.schluss}
            </p>
            <div className="mt-12 w-full max-w-[26rem] text-left">
              <p className="font-body text-xs font-medium uppercase tracking-[0.22em] text-gold">
                {t('mitentscheiden')}
              </p>
              <p className={`mt-3 ${FLIESSTEXT}`}>{t('dialog_intro', { land: satz })}</p>
              <p className="mt-3 font-body text-sm text-faint">{t('ziel', { ziel: WARTELISTE_ZIEL })}</p>
              <div className="mt-6">
                <WartelisteEintrag schluessel={schluessel} knopf={t('knopf', { land: satz })} />
              </div>
            </div>
            <p className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 font-body text-sm">
              <Link
                href={`${shopByCountryPfad(locale)}#laender`}
                className="text-gold underline-offset-4 hover:underline"
              >
                {t('alle')} →
              </Link>
              <Link
                href={`${shopByCountryPfad(locale)}#signature`}
                className="text-secondary underline-offset-4 hover:text-primary hover:underline"
              >
                {t('bis_dahin')} →
              </Link>
            </p>
          </div>
        </MaxWidth>
      </section>
    </main>
  );
}
