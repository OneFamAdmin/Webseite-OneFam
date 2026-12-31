import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION, pageMetadata } from '@/lib/seo';

// Titel und Beschreibung sind das, was in Suchergebnissen, im Browser-Tab und in
// jeder geteilten Link-Vorschau steht — sie müssen denselben Claim tragen wie der
// Hero, sonst verspricht die Vorschau etwas anderes als die Seite.
//
// Seit dem Sprachrouting hat app/page.tsx einen eigenen generateMetadata-Export
// (englisch, mit hreflang auf alle vier Sprachen), app/[locale]/page.tsx ebenso.
// Dieser Block ist deshalb nur noch der Rückfall für Seiten ohne eigene
// Metadaten — er darf nicht mehr als "die Startseite" gelesen werden.
//
// `metadataBase` ist der Grund, warum Open Graph absolute Adressen ausgibt. Ohne
// diesen Wert schreibt Next.js einen relativen Bildpfad in die Vorschau — und den
// kann kein Messenger auflösen, die Vorschau bleibt bildlos.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: '/',
  }),
  // Der Rückfall trägt KEINE kanonische Adresse (seit 31.12.2026). Vorher erbte jede Seite ohne
  // eigene Angabe die der Startseite: die 404-Seite, Warenkorb, Kasse und die Dankesseite
  // meldeten Suchmaschinen „ich bin https://onefam.ch“ (gemessen am 31.12.2026 an der
  // Live-Seite: /de/<unbekannt> antwortete mit 404 und <link rel="canonical" href="https://onefam.ch">).
  // Jede Seite, die in den Index soll, setzt ihre kanonische Adresse selbst (pageMetadata und
  // die Helfer in lib/seo.ts und lib/shop/seoTexte.ts).
  alternates: { canonical: null },
};

// Farbe der Browserleiste auf dem Handy (seit 19.11.2026). Ohne Angabe färbt
// Safari/Chrome die Leiste hell ein, über einer Seite mit #0a0a0a als Grund.
export const viewport: Viewport = {
  themeColor: '#0a0a0a',
};

// DAS WURZEL-LAYOUT REICHT NUR DURCH (seit 31.12.2026). <html>, <body>, Schriften, Bildwache und
// die Texte stehen in app/geruest.tsx; eingesetzt wird das Gerüst von app/[locale]/layout.tsx
// (alle Seiten mit Sprache) und von den Layouts der deutschen Seiten ohne Sprachpräfix
// (/login, /mein-bereich, /join/bestaetigen, /admin).
//
// Warum: Bis dahin las diese Datei die Kopfzeilen der Anfrage (`headers()`, `getLocale()`), um die
// Sprache zu bestimmen. Wer Kopfzeilen liest, zwingt Next.js, JEDE Seite bei JEDEM Aufruf neu zu
// rechnen. Gemessen am 31.12.2026 am Produktionsbau: Die Bauausgabe zeigte die Seiten als
// vorgebaut („●“), aber `.next/prerender-manifest.json` enthielt keine einzige, und jede Antwort
// trug `Cache-Control: private, no-cache, no-store`. `revalidate = 300` und `generateStaticParams`
// der Seiten waren damit wirkungslos, jeder Besucher kostete Rechenzeit bei Vercel
// (Kontingent: CLAUDE.md, Arbeitsregel 2).
//
// Wer hier wieder `headers()`, `cookies()` oder `getLocale()` hineinschreibt, macht das rückgängig.
// Nachmessen: nach `npm run build` muss `.next/prerender-manifest.json` die Seiten nennen, und
// `curl -sI` auf eine Länderseite des gebauten Stands darf kein `no-store` zeigen.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
