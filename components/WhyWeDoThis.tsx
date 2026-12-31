// ShopBild statt eines gewöhnlichen Bildes (25.12.2026): Scheitert der Abruf, steht dort nichts statt eines Fehlbilds,
// auch ohne JavaScript, und der Abruf wird wiederholt (components/shop/ShopBild.tsx).
import ShopBild from './shop/ShopBild';
import { useTranslations } from 'next-intl';
import MaxWidth from './MaxWidth';
import Reveal from './Reveal';

const WhyWeDoThis = () => {
  const t = useTranslations('why_we_do_this');
  const tAlt = useTranslations('alt');
  const paragraphs = t.raw('paragraphs') as string[];

  return (
    <section id="why" className="overflow-hidden bg-bg py-24 md:py-32">
      <MaxWidth>
        <div className="grid items-center gap-10 md:grid-cols-5 md:gap-16">
          {/* Text — 60% */}
          <div className="order-2 md:order-1 md:col-span-3">
            <Reveal>
              <p className="font-body text-sm font-medium uppercase tracking-[0.22em] text-gold">{t('label')}</p>
              <h2 className="mt-4 max-w-[22ch] text-balance font-serif text-[clamp(2.08rem,4.16vw,3.12rem)] font-normal leading-[1.1] text-primary">
                {t('title')}
              </h2>
            </Reveal>
            <div className="mt-6 max-w-[580px] space-y-6">
              {paragraphs.map((p, i) => {
                // the final line is the distilled pointe → gold, display font, larger.
                // Seit 19.10.2026: die Erzählung davor in EB Garamond (wie ein Brief / eine
                // Notiz auf der Rückseite des Sofortbilds), alles Sachliche der Seite bleibt
                // Satoshi. Der Satz „Menschen vergessen, was sie gekauft haben. Aber nie, wo sie
                // dazugehört haben.“ ist gestrichen (Labi: „wirkt so komisch generiert“) — die
                // Pointe folgt jetzt direkt auf „Daraus wurde OneFam.“, ohne Extra-Abstand.
                // Seit 31.12.2026 heisst die Pointe „Viele Länder. Eine Familie.“ (vorher „Nicht
                // lauter. Echter.“): „lauter“ bezog sich auf nichts davor, und der neue Satz erklärt
                // den Namen und verbindet die Antwort mit Komma (viele Länder) mit dem, worum es Labi
                // geht (der Mensch vor der Herkunft, eine Familie). Aus der Erzählung sind am selben
                // Tag „handverlesen“ und „die richtigen Leute“ gestrichen: Labi will viele Menschen
                // erreichen, die Seite klang nach geschlossenem Kreis. „Verschiedenste Herkunft“
                // hat er für die Abende von damals bestätigt.
                const isPointe = i === paragraphs.length - 1;
                return (
                  <Reveal key={i} delay={0.08 + i * 0.06}>
                    {isPointe ? (
                      <p className="font-serif text-[1.625rem] font-normal italic leading-[1.3] text-gold md:text-[1.95rem]">
                        {p}
                      </p>
                    ) : (
                      <p className="max-w-[31rem] font-serif text-[1.3125rem] leading-[1.6] text-primary/85">{p}</p>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Image — 40%, slightly offset */}
          <div className="order-1 md:order-2 md:col-span-2 md:-translate-y-6">
            <Reveal>
              {/* Seit 19.10.2026 ein echtes Sofortbild von einem der Abende (zwei Freunde, Arm
                  in Arm; einer ist der Inhaber, der andere ist einverstanden). Vorher stand hier
                  ein mit Higgsfield Soul 2 erzeugtes Bild im Handy-Look — neben der Geschichte
                  „kleine, handverlesene Treffen" las es sich wie ein Beleg von damals und war
                  doch gestellt; für eine trust-first-Seite das falsche Signal. Das Handyfoto
                  des Sofortbilds hatte den Rahmen oben/rechts abgeschnitten: das Foto selbst ist
                  unverändert, der weisse Rahmen neu gesetzt (Seitenverhältnis Instax mini),
                  leicht gedreht, dunkler Schatten — dieselbe Bildsprache wie die Ansichtskarte
                  bei der Vision: Dinge, die man aufhebt. Kein Rahmen-Kasten mehr drumherum.
                  Herkunft: ~/Projekte/onefam-material/designs/sofortbild-warum/ */}
              <ShopBild
                src="/assets/why-sofortbild.webp"
                alt={tAlt('why')}
                width={1000}
                height={1457}
                sizes="(max-width: 768px) 80vw, 34vw"
                className="mx-auto h-auto w-full max-w-[420px]"
              />
            </Reveal>
          </div>
        </div>
      </MaxWidth>
    </section>
  );
};

export default WhyWeDoThis;
