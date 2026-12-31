// ShopBild statt eines gewöhnlichen Bildes (25.12.2026): Scheitert der Abruf, steht dort nichts statt eines Fehlbilds,
// auch ohne JavaScript, und der Abruf wird wiederholt (components/shop/ShopBild.tsx).
import ShopBild from './shop/ShopBild';
import { useTranslations } from 'next-intl';
import MaxWidth from './MaxWidth';
import Reveal from './Reveal';
import MarbleBg from './MarbleBg';

const Philosophy = () => {
  const t = useTranslations('philosophy');

  return (
    <section id="philosophie" className="relative flex min-h-[60vh] items-center overflow-hidden bg-bg py-24 md:py-32">
      {/* marble / topographic swirl texture carried over from the old site */}
      <MarbleBg opacity={0.6} />

      {/* philosopher-head motif — a solid black silhouette underneath masks the
          marble inside the head shape, so the head clearly sits ON TOP of it */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <div className="relative aspect-[509/717] h-[82%]">
          <ShopBild src="/assets/philosophy.png" alt="" aria-hidden fill sizes="520px" className="object-contain brightness-0" />
          <ShopBild src="/assets/philosophy.png" alt="" aria-hidden fill sizes="520px" className="object-contain opacity-[0.55] grayscale" />
        </div>
      </div>

      {/* readability scrim behind the text — interior only, fades out before the
          edges so the soft section transitions stay intact */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse 75% 48% at 50% 50%, rgba(0,0,0,0.72), transparent 70%)' }}
      />

      <MaxWidth className="relative z-10 flex flex-col items-center text-center">
        <Reveal>
          <p className="font-body text-sm font-medium uppercase tracking-[0.22em] text-gold [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
            {t('label')}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {/* EB Garamond statt Cabinet (19.10.2026): das geschwungene Garamond-„ ist ein kleines
              Ornament, das Cabinet-Zeichen wirkte daneben klobig. Zwei Schriften statt drei. */}
          <span aria-hidden className="mt-9 block font-serif text-[6.5rem] font-normal leading-[0.6] text-gold">&ldquo;</span>
        </Reveal>

        {/* text-balance seit 17.10.2026: Der Schlusssatz endet auf "Familie." — ohne
            Ausgleich stand das Wort je nach Breite zufaellig allein in der letzten Zeile.
            EB Garamond kursiv seit 18.10.2026 (vorher Cabinet halbfett): hier entsteht
            am ehesten das "old fashion", das Labi wollte. Auf dem Handy 26 px statt der
            31 px vom Desktop — die Vorschau hatte dort fest 31 px, das war zu gross.
            Seit 31.12.2026 steht hier Labis eigenes Motto in neuer Fassung („Geh mit denen, die dich
            grösser sehen …“). Er wollte es nicht „standard motivationsmässig“, sondern wie einen
            alten Lehrsatz: kurze, gleich gebaute Sätze in Bildern, als Anweisung. Deshalb fehlen
            Wörter wie „beste Version“, „Support“ oder „Negativität“, und der Satz „Halte Abstand von
            denen, die dich klein halten müssen“ ist gestrichen. Das Schlusswort bleibt „Familie“. */}
        <Reveal delay={0.16}>
          <blockquote className="mx-auto max-w-[720px] text-balance font-serif text-[1.625rem] font-normal italic leading-[1.3] text-primary md:text-[1.95rem]">
            {t('quote')}
          </blockquote>
        </Reveal>
      </MaxWidth>
    </section>
  );
};

export default Philosophy;
