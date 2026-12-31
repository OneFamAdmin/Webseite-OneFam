// Die drei Schriften der Seite. Eigene Datei seit 31.12.2026: Das Gerüst (app/geruest.tsx) steht seither
// nicht mehr im Wurzel-Layout, und `next/font/local` löst die Pfade ab der Datei auf, in der es steht.
// Darum liegt diese Datei neben dem Ordner fonts/.
import localFont from 'next/font/local';

// Cabinet Grotesk steckt nur noch in den geparkten Voting-Bausteinen und im Adminbereich
// (CLAUDE.md, „Design und Marke“). Bis 31.12.2026 wurde sie trotzdem auf JEDER Seite vorgeladen:
// 42 KB, die kein Besucher je sah. `preload: false` lässt die Schrift bestehen, der Browser
// holt sie aber erst, wenn eine Seite sie wirklich benutzt.
export const cabinet = localFont({
  src: './fonts/CabinetGrotesk-Variable.woff2',
  variable: '--font-cabinet',
  display: 'swap',
  preload: false,
  weight: '600 800',
  fallback: ['system-ui', 'sans-serif'],
});

// EB Garamond seit 18.10.2026: Überschriften und Zitate. Labi hat sie in der
// Vorschau (Zweig vorschau-edel) gegen Cormorant Garamond und Libre Caslon
// gewählt. Grund ist die Messung in docs/REFERENZ-brandsite.md: drei von fünf
// edlen Referenzen setzen eine Serife ein, onefam.ch hatte keine, und die fette
// Cabinet-Überschrift war die lauteste aller sechs gemessenen Seiten.
// Am selben Tag auf Labis Wunsch auch die Überschriften der Unterseiten (/join,
// Login, Mein Bereich, Rechtstexte, Impressum) und die Erfolgsmeldungen der Formulare.
// Nur der Latin-Ausschnitt (Fontsource 5.3.0): deckt DE/EN/FR/ES samt „ “ – — ab.
// Lizenz OFL 1.1, liegt daneben in fonts/EBGaramond-OFL.txt.
export const garamond = localFont({
  src: [
    { path: './fonts/EBGaramond-Variable.woff2', style: 'normal' },
    { path: './fonts/EBGaramond-Italic-Variable.woff2', style: 'italic' },
  ],
  variable: '--font-garamond',
  display: 'swap',
  weight: '400 800',
  fallback: ['Georgia', 'serif'],
});

export const satoshi = localFont({
  src: './fonts/Satoshi-Variable.woff2',
  variable: '--font-satoshi',
  display: 'swap',
  weight: '400 500',
  fallback: ['system-ui', 'sans-serif'],
});
