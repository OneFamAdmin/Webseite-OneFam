'use client';

import { useEffect } from 'react';
import { useLocale } from 'next-intl';
import { STOERUNG } from '@/lib/fehlertexte';
import { DEFAULT_LOCALE, homePath, isLocale } from '@/i18n/routing';

// Fehlerseite (seit 31.12.2026). Vorher gab es keine: Warf eine Seite einen Fehler, etwa weil
// der Shop beim ersten Aufruf einer Länderseite nicht antwortete, sah der Besucher die nackte
// Meldung von Next.js („Application error: a server-side exception has occurred“), englisch,
// weiss auf schwarz, ohne Weg zurück. Jetzt steht hier ein Satz in seiner Sprache, ein Knopf
// zum Wiederholen und der Weg zur Startseite.
// Der Status der Antwort bleibt 500; Suchmaschinen nehmen so eine Seite nicht auf.
export default function Fehler({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const roh = useLocale();
  const locale = isLocale(roh) ? roh : DEFAULT_LOCALE;
  const t = STOERUNG[locale];

  useEffect(() => {
    // Bleibt in der Konsole des Browsers; auf dem Server steht der Fehler im Protokoll von Vercel.
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-bg px-6 text-center">
      <h1 className="font-serif text-4xl font-normal text-primary md:text-5xl">{t.titel}</h1>
      <p className="mt-4 max-w-[31rem] font-body text-lg text-secondary">{t.text}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <button
          type="button"
          onClick={reset}
          className="min-h-[44px] rounded-[4px] border border-gold px-6 font-body text-gold transition-colors duration-[180ms] hover:bg-gold hover:text-bg"
        >
          {t.nochmal}
        </button>
        <a href={homePath(locale)} className="font-body text-secondary underline-offset-4 hover:text-primary hover:underline">
          {t.link}
        </a>
      </div>
    </main>
  );
}
