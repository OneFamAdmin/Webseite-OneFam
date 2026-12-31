// ShopBild statt eines gewöhnlichen Bildes (25.12.2026): Scheitert der Abruf, steht dort nichts statt eines Fehlbilds,
// auch ohne JavaScript, und der Abruf wird wiederholt (components/shop/ShopBild.tsx).
import ShopBild from './shop/ShopBild';
import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { shopEinstieg, type Locale } from '@/i18n/routing';
import MaxWidth from './MaxWidth';
import Reveal from './Reveal';
import Button from './Button';
import Zweispalter from './Zweispalter';

// Shop-Adresse pro Sprache — siehe i18n/routing.ts. Stand vorher fest auf /de/.

// Bewusst dasselbe Kleidungsstück in derselben Farbe und Perspektive — nur das Zeichen
// auf der Brust unterscheidet sich. Genau das ist die Aussage der Sektion.
//
// Am 24.09.2026 von freigestellten Mockups auf getragene Stuecke gewechselt. Vorher
// schwebten zwei leere Shirts auf dem schwarzen Grund; bei einer Marke ueber
// Zugehoerigkeit war auf der ganzen Startseite kein einziger Mensch zu sehen.
// Seit 30.12.2026 stammen beide Fotos aus den neuen, freigestellten Shopbildern (Labi: „die
// zwei müssen eigentlich auch ersetzt werden“), hier wurde nichts eigens erzeugt:
//   - Logo-Linie: OneFam Logo Shirt, White, Frau (OneFam_LogoMain_Shirt_White_Frau)
//   - Laender-Linie: Albania Shirt, White, Mann, mit Stick (OneFam_Albanien_Shirt_White_Mann_Stick)
// Die Fassung vom 24.09.2026 zeigte aeltere Modellfotos aus dem Shop, die dort inzwischen
// ausgetauscht sind, und das Albanien-Shirt noch mit Druck. Gerechnet werden die zwei Dateien von
// bauen.py im Material-Ordner mockups/startseite-massstab-30122026/fassung-2.
// Am selben Abend beide nachgebessert (Labi): Bei der Frau stand das Zeichen 2,8 Grad schief, weil es
// dem gedrehten Koerper folgte; jetzt steht es gerade und mittig unter dem Kragen. Beim Mann ist ein
// heller Fleck im Stoff neben dem Zeichen entfernt. Dieselben Fassungen liegen in public/shop/schwebend/.
// Albanien und nicht mehr Mexiko: /mexico/ ist im Shop pausiert und leitet mit 302 um,
// die Startseite warb also fuer ein Stueck, das niemand kaufen kann. Albanien ist der
// erste Drop und steht auch im Text der Laender-Linie an erster Stelle.
//
// Die beiden Fotos sind aneinander ausgemessen, nicht nach Augenmass beschnitten: das
// Albanien-Modell stand am 24.09.2026 1,45x groesser im Bild. Danach waren beide auf gleiche
// Breite gebracht (66-67 % der Bildbreite, Kopf bei 4 % der Hoehe). Das war falsch gedacht: Die
// Frau ist schmaler als der Mann und wirkte dadurch herangezoomt, ihr Zeichen zu gross (Labi,
// 30.12.2026). Seither sind beide gleich nah gezeigt, und ihr Zeichen ist so gross, wie es am
// Kleidungsstueck wirkt: Zeichen 72 px (Frau) und 78 px (Mann) breit, Oberkante bei beiden auf
// y 755, Kopf oben bei 149 und 59 px. Wer die Bilder tauscht, misst das nach und bringt die
// Personen NICHT auf gleiche Breite.
//
// Die Bildbeschreibungen stehen im Namensraum 'alt' der Uebersetzungsdateien,
// damit sie wie jeder andere Text in allen vier Sprachen vorliegen.
const LINE_IMAGES = [
  { src: '/assets/traeger-logo.webp', altKey: 'traeger_logo' },
  { src: '/assets/traeger-albanien.webp', altKey: 'traeger_albanien' },
] as const;

/** Die Brücke von der Story zum Produkt: überträgt das Gefühl der Herkunfts-Geschichte
 *  auf die Stücke, bevor der Shop-Link kommt (docs/handover-shop-pool.md §4b). */
const ProductBridge = () => {
  const t = useTranslations('product_bridge');
  const tAlt = useTranslations('alt');
  const locale = useLocale() as Locale;
  const lines = t.raw('lines') as { name: string; text: string }[];

  // Bewusst ohne Trennung nach oben — wie die übrigen acht Abschnitte. Von den
  // zehn Abschnittsgrenzen der Startseite hatten nur zwei je eine Linie: diese
  // und die über der Fusszeile. Der Wechsel trägt sich selbst: py-24, Label,
  // Überschrift.
  return (
    <section id="stuecke" className="bg-bg py-24 md:py-32">
      <MaxWidth>
        {/* Ab 1024 px Überschrift links, Text rechts (31.12.2026, components/Zweispalter.tsx): Der
            Text beginnt auf derselben Linie wie das zweite Foto darunter. */}
        <Zweispalter
          kopf={
            <>
              <Reveal>
                <p className="font-body text-sm font-medium uppercase tracking-[0.22em] text-gold">{t('label')}</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.08rem,4.16vw,3.12rem)] font-normal leading-[1.1] text-primary">
                  {t('title')}
                </h2>
              </Reveal>
            </>
          }
        >
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[31rem] font-body text-lg leading-[1.75] tracking-[0.012em] text-secondary lg:mt-11">{t('intro')}</p>
            {/* Seit 18.10.2026 hier statt als Kachel unter „Was ist OneFam?“ — der Satz
                erklärt, warum das Zeichen still ist. */}
            <p className="mt-4 max-w-[31rem] font-body text-lg leading-[1.75] tracking-[0.012em] text-secondary">{t('haltung')}</p>
          </Reveal>
        </Zweispalter>

        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-10">
          {lines.map((l, i) => (
            <Reveal as="div" key={l.name} delay={0.1 + i * 0.08}>
              {/* Freigestellt, ohne Rahmen, direkt auf dem schwarzen Grund — so wie es
                  vor den Modellfotos schon war. Der Rahmen aus WhyWeDoThis war hier
                  falsch: dort steht eine dunkle Nachtaufnahme, hier standen zwei helle
                  Studioflaechen und rissen zwei leuchtende Kaesten in die Seite. */}
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px]">
                {/* unoptimized ist hier Absicht und kein Versehen — am 24.09.2026 gemessen:
                    `/_next/image` liefert diese Dateien als image/jpeg aus. Das hatte zwei
                    Folgen, beide sichtbar. Erstens verliert JPEG den Alphakanal: unter dem
                    Freisteller kam der alte Studiogrund wieder zum Vorschein, ein heller
                    Kasten. Deshalb sind die Dateien jetzt fest auf #0A0A0A gerechnet statt
                    durchsichtig. Zweitens drueckt die JPEG-Umwandlung das Fast-Schwarz von
                    rgb(10,10,10) auf rgb(0,0,0) — ein leicht dunklerer Kasten im Abschnitt.
                    Ohne Optimierung kommt die Datei zeichengenau an. Sie ist mit 1200 px
                    bereits die richtige Groesse fuer den 420-px-Platz auf 2x-Bildschirmen
                    und wiegt nur rund 50 KB. */}
                <ShopBild
                  src={LINE_IMAGES[i].src}
                  alt={tAlt(LINE_IMAGES[i].altKey)}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 420px, 90vw"
                  className="object-contain"
                />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-normal text-primary">{l.name}</h3>
              <p className="mt-3 max-w-[28rem] font-body text-base leading-[1.75] tracking-[0.012em] text-secondary">{l.text}</p>
            </Reveal>
          ))}
        </div>

        {/* Bewusst ohne Preisangabe: die Sektion baut ein Gefühl auf, eine Preiszeile würde es
            im letzten Moment in einen Katalog verwandeln. Preise stehen im Shop. */}
        <Reveal delay={0.2} className="mt-16">
          <Button as="a" href={shopEinstieg(locale).href} variant="primary">
            {t('cta')}
            <ArrowRight size={18} strokeWidth={1.5} />
          </Button>
        </Reveal>
      </MaxWidth>
    </section>
  );
};

export default ProductBridge;
