import { NICHT_GEFUNDEN } from '@/lib/fehlertexte';
import { homePath, type Locale } from '@/i18n/routing';

/** Der Inhalt der 404-Seite. Benutzt von app/not-found.tsx und app/[locale]/not-found.tsx. */
export default function NichtGefunden({ locale }: { locale: Locale }) {
  const t = NICHT_GEFUNDEN[locale];
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="font-body text-sm font-medium uppercase tracking-[0.22em] text-gold">404</p>
      <h1 className="mt-4 font-serif text-4xl font-normal text-primary md:text-5xl">{t.titel}</h1>
      <p className="mt-4 max-w-[31rem] font-body text-lg text-secondary">{t.text}</p>
      <a href={homePath(locale)} className="mt-8 font-body text-gold underline-offset-4 hover:underline">
        {t.link}
      </a>
    </main>
  );
}
