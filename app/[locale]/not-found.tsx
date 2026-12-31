'use client';

import { useEffect } from 'react';
import { useLocale } from 'next-intl';
import NichtGefunden from '@/components/NichtGefunden';
import { NICHT_GEFUNDEN } from '@/lib/fehlertexte';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/routing';

// Die 404-Seite in der Sprache der Adresse (seit 31.12.2026). Sie steht innerhalb des
// Sprach-Layouts und liest die Sprache aus dem Rahmen, den app/geruest.tsx um jede Seite legt
// (useLocale), nicht aus der Anfrage: So bleibt jede Seite vorgebaut (app/layout.tsx).
//
// Der Titel wird im Browser gesetzt. Eine 404-Seite bekommt ihre Kopfangaben von Next.js aus
// dieser Datei und den Layouts darüber, nicht aus der Seite, die notFound() rief. Hier kennt
// auf dem Server niemand die Sprache, ohne die Anfrage zu lesen. Next.js liefert eine 404-Seite
// ohnehin als leere Hülle und baut sie im Browser auf (gemessen am 31.12.2026, auch am
// Live-Stand davor: <html id="__next_error__">). Suchmaschinen sehen Status 404 und noindex.
export default function NichtGefundenMitSprache() {
  const roh = useLocale();
  const locale = isLocale(roh) ? roh : DEFAULT_LOCALE;

  useEffect(() => {
    document.title = `${NICHT_GEFUNDEN[locale].meta} | OneFam`;
  }, [locale]);

  return <NichtGefunden locale={locale} />;
}
