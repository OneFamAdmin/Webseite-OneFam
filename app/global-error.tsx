'use client';

import { usePathname } from 'next/navigation';
import { STOERUNG } from '@/lib/fehlertexte';
import { SPRACHE_OHNE_PRAEFIX, homePath, istOhneSprache, localeFromPath } from '@/i18n/routing';

// Die letzte Fehlerseite (seit 31.12.2026): Sie greift, wenn das Gerüst selbst ausfällt oder
// eine Seite ausserhalb der Sprachstruktur einen Fehler wirft. Dann gibt es weder <html> noch
// Stilblatt noch Texte aus messages/. Darum bringt sie alles selbst mit: eigenes <html>, die
// Farben als feste Werte (sonst gilt überall „Tokens, keine rohen Hex-Werte“; hier ist das
// Stilblatt nicht sicher geladen), die Sprache aus der Adresse.
// Der Normalfall ist app/[locale]/error.tsx.
export default function GlobalerFehler({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pfad = usePathname() ?? '/';
  const locale = istOhneSprache(pfad) ? SPRACHE_OHNE_PRAEFIX : localeFromPath(pfad);
  const t = STOERUNG[locale];

  return (
    <html lang={locale}>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
          padding: '1.5rem',
          textAlign: 'center',
          background: '#0a0a0a',
          color: '#ffffff',
          fontFamily: 'Georgia, serif',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '2.25rem', fontWeight: 400 }}>{t.titel}</h1>
        <p style={{ margin: 0, maxWidth: '31rem', fontFamily: 'system-ui, sans-serif', fontSize: '1.125rem', color: '#c8c8c0' }}>
          {t.text}
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            minHeight: 44,
            padding: '0 1.5rem',
            border: '1px solid #c9a84c',
            borderRadius: 4,
            background: 'transparent',
            color: '#c9a84c',
            fontFamily: 'system-ui, sans-serif',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          {t.nochmal}
        </button>
        <a href={homePath(locale)} style={{ color: '#c8c8c0', fontFamily: 'system-ui, sans-serif' }}>
          {t.link}
        </a>
      </body>
    </html>
  );
}
