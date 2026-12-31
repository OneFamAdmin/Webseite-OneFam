import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import MainLayout from '@/layout';
import Reichweite from '@/components/Reichweite';
import { BILDWACHE_SKRIPT } from '@/lib/shop/bildwache';
import { HTML_LANG, type Locale } from '@/i18n/routing';
import { cabinet, garamond, satoshi } from './schriften';

/**
 * Das Gerüst jeder Seite: <html>, <body>, Schriften, Bildwache, Texte, Reichweitenmessung.
 *
 * Bis 31.12.2026 stand all das in app/layout.tsx, und die Sprache kam aus den Kopfzeilen der
 * Anfrage. Das zwang jede Seite, bei jedem Aufruf neu gerechnet zu werden (Begründung und
 * Messung in app/layout.tsx). Jetzt bekommt das Gerüst die Sprache GESAGT:
 *   - von app/[locale]/layout.tsx: die Sprache aus der Adresse,
 *   - von den Layouts der Seiten ohne Sprachpräfix (/login, /mein-bereich, /join/bestaetigen,
 *     /admin) und von app/not-found.tsx: SPRACHE_OHNE_PRAEFIX, also Deutsch.
 * Hier nie `headers()`, `cookies()` oder `getLocale()` aufrufen.
 *
 * `ohneTexte` (seit 31.12.2026, abends): für app/not-found.tsx. Next.js legt die 404-Seite der
 * Wurzel JEDER Seite als Rückfall bei, samt allem, was sie an den Browser gibt. Mit dem vollen
 * deutschen Textsatz trug deshalb jede englische, französische und spanische Seite die deutschen
 * Texte zusätzlich mit: 26 536 Zeichen im HTML, gemessen an /fr/kosovo (98 970 Zeichen gegen
 * 73 190 auf /de/kosovo; auf deutschen Seiten fiel es nicht auf, weil derselbe Satz nur einmal
 * geschrieben wird). Entstanden mit dem Umbau vom Mittag desselben Tages. Die 404-Seite der
 * Wurzel braucht im Browser keinen Text: Ihre Sätze stehen in lib/fehlertexte.ts.
 * Wer einem Gerüst `ohneTexte` gibt, darf darunter keinen Baustein mit `useTranslations` in
 * einer 'use client'-Datei haben, sonst scheitert die Seite beim Rechnen.
 */
export default async function Geruest({
  locale,
  children,
  ohneTexte = false,
}: {
  locale: Locale;
  children: ReactNode;
  ohneTexte?: boolean;
}) {
  // Sagt next-intl die Sprache für alles, was unter diesem Gerüst auf dem Server gerechnet wird.
  // Ohne den Aufruf fragt next-intl die Kopfzeilen der Anfrage, und die Seite wäre wieder
  // dynamisch. Für die Seiten ohne Sprachpräfix heisst das zugleich: Deutsch statt des
  // Rückfalls auf Englisch (am 08.09.2026 stand deshalb lang="en" über deutschem Text, und der
  // Menü-Knopf meldete sich Vorleseprogrammen mit "Open menu").
  setRequestLocale(locale);

  // getMessages() MIT der Sprache aufrufen, nicht ohne. Ohne Argument holt es den Satz, den
  // i18n/request.ts aus der Anfrage bestimmt.
  const alle = ohneTexte ? {} : await getMessages({ locale });

  // Die drei Rechtstexte (AGB, Datenschutz, Impressum) gehen NICHT an den Browser
  // (seit 31.12.2026). Sie werden nur auf dem Server gelesen (getTranslations in den drei
  // Seiten); im Browser braucht einzig components/LegalLayout.tsx den kleinen Teil `legal.layout`.
  // Vorher reiste der ganze Satz mit jeder Seite mit: rund 30 000 Zeichen je Sprache, die
  // niemand las (gemessen an messages/legal/de.json: agb 6541, datenschutz 22 565, impressum 628).
  // Wer in einer 'use client'-Datei einen anderen Teil von `legal` braucht, nimmt ihn hier dazu.
  const recht = (alle as { legal?: { layout?: unknown } }).legal;
  const messages = ohneTexte ? {} : { ...alle, legal: { layout: recht?.layout ?? {} } };

  // Der Zeitpunkt, an dem die Seite gerechnet wird. Er reist mit zum Browser, damit beide beim
  // Jahr der Fusszeile vom selben Wert ausgehen (components/Jahr.tsx).
  const gebaut = new Date();

  // <html lang> ist die Angabe, an der Vorleseprogramme ihre Aussprache wählen und an der
  // Google die Sprache der Seite abliest.
  return (
    // suppressHydrationWarning: Das Skript der Bildwache setzt `data-bildwache` an <html>, bevor
    // React die Seite übernimmt. Ohne die Angabe meldete React das im Entwicklungsbetrieb als Abweichung.
    <html lang={HTML_LANG[locale]} suppressHydrationWarning>
      <body className={`${cabinet.variable} ${satoshi.variable} ${garamond.variable} antialiased`}>
        {/* Bildwache (25.12.2026): muss als Erstes im <body> stehen, vor jedem Bild der Seite.
            Was sie tut und warum: lib/shop/bildwache.ts. */}
        <script dangerouslySetInnerHTML={{ __html: BILDWACHE_SKRIPT }} />
        <NextIntlClientProvider locale={locale} messages={messages} now={gebaut}>
          <MainLayout>{children}</MainLayout>
        </NextIntlClientProvider>
        {/* Reichweitenmessung ohne Cookies, Begründung in components/Reichweite.tsx */}
        <Reichweite />
      </body>
    </html>
  );
}
