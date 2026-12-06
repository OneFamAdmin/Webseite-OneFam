import de from '@/content/laendertexte/de.json';
import en from '@/content/laendertexte/en.json';
import es from '@/content/laendertexte/es.json';
import fr from '@/content/laendertexte/fr.json';
import type { MotivText } from './typen';
import { LOCALES, type Locale } from '@/i18n/routing';

// lib/shop/laendertexte.ts — NUR serverseitig einbinden (je Sprache mehrere hundert KB).
//
// Was ein Land ausmacht: der Text je Land und Linie, in vier Sprachen (06.12.2026).
//
// QUELLE: content/laendertexte/<sprache>.json, ein Eintrag je Kennung aus
// lib/shop/laender.ts (250 Länder). Bis 06.12.2026 gab es diese Texte nur für elf
// Länder und drei Logo-Linien, und sie standen im Shop (Snippet 68, "OneFam
// Produkttexte je Motiv"). Die Texte der Logo-Linien stehen weiter NUR dort. Labi am 06.12.2026: "auf alle Länder übernehmen …
// nicht Copy-Paste und einfallslos, sondern wirklich, was dieses Land ausmacht".
//
// WARUM IM REPO UND NICHT IM SHOP:
//   - 250 Länder in vier Sprachen sind rund 1,5 MB Text. Ein Snippet dieser Grösse
//     lässt sich im Shop nicht mehr verlässlich speichern (Snippet 11 mit 2,4 MB
//     antwortet mit leerem Rumpf — CLAUDE.md, Arbeitsregel 8).
//   - Die meisten dieser Länder haben noch kein Produkt, also auch keine Kategorie im
//     Shop, an der ein Text hängen könnte. Die Seite eines Landes ohne Produkte
//     (Warteliste) braucht den Text trotzdem.
//   - Die Kundenseiten des alten Shops sind seit 24.11.2026 abgeschaltet; gelesen
//     wird der Text nur noch hier.
//
// WARUM NICHT IN messages/<sprache>.json: Das Wurzel-Layout gibt ALLE Texte von dort
// an den Browser weiter (NextIntlClientProvider). Die Ländertexte würden jede Seite
// um mehrere hundert KB schwerer machen.
//
// WAS GILT, WENN BEIDE EINEN TEXT HABEN: der Text von hier. Snippet 68 und 70 bleiben
// als Rückfall für alles, was hier (noch) fehlt — eine Sprache, ein neues Motiv. Wer
// einen Ländertext ändert, ändert ihn HIER, in allen vier Sprachen.
//
// Die Felder folgen dem Aufbau, den die elf ersten Texte vorgegeben haben:
//   fuer      die grosse Zeile über der Seite ("Für alle, die Besa nicht erklären müssen.")
//   motiv     ein Satz über das Zeichen ("Der Doppeladler liegt mitten im Lachen.")
//   sagt      "Was man über euch sagt: …"
//   detail    die belegte Besonderheit
//   zeichen   "Auf der Brust ein Lachen in …"
//   fuer_wen  "Für die, … Und für alle, die jemanden lieben, der von dort kommt — …"
//   schluss   die Schlusszeile

export type Laendertext = {
  fuer: string;
  motiv: string;
  sagt: string;
  detail?: string;
  zeichen: string;
  fuer_wen: string;
  schluss: string;
};

const TEXTE = { de, en, fr, es } as unknown as Record<Locale, Record<string, Laendertext | undefined>>;

/** Der Text eines Landes oder einer Linie in einer Sprache; null, wenn es ihn (noch) nicht gibt. */
export function laendertext(id: string | null | undefined, locale: Locale): Laendertext | null {
  if (!id) return null;
  const t = TEXTE[locale]?.[id];
  // Nur ein vollständiger Text zählt — sonst lieber der Rückfall als eine halbe Seite.
  if (!t || !t.fuer || !t.motiv || !t.sagt || !t.zeichen || !t.fuer_wen || !t.schluss) return null;
  return t;
}

/** Die Sprachen, in denen es zu dieser Kennung einen Text gibt — für die Sprachverweise der Seite. */
export function sprachenMitText(id: string): Locale[] {
  return LOCALES.filter((locale) => laendertext(id, locale));
}

/** Alle Kennungen, für die es in dieser Sprache einen Text gibt. */
export function kennungenMitText(locale: Locale): string[] {
  return Object.keys(TEXTE[locale] ?? {}).filter((id) => laendertext(id, locale));
}

const UEBERSCHRIFTEN: Record<Locale, { zeichen: string; fuer: string }> = {
  // Dieselben wie in Shop-Snippet 68 (onefam_motiv_ueberschriften).
  de: { zeichen: 'Das Zeichen.', fuer: 'Für wen.' },
  en: { zeichen: 'The mark.', fuer: 'For whom.' },
  fr: { zeichen: 'Le signe.', fuer: 'Pour qui.' },
  es: { zeichen: 'El signo.', fuer: 'Para quien.' },
};

/** Derselbe Text in der Form, die die Länderseite erwartet (lib/shop/typen.ts, MotivText). */
export function alsMotivText(t: Laendertext, locale: Locale): MotivText {
  return {
    erzaehlung: t.detail ? [t.sagt, t.detail] : [t.sagt],
    zeichen: t.zeichen,
    fuer: t.fuer_wen,
    schluss: t.schluss,
    titel: UEBERSCHRIFTEN[locale],
  };
}

function ohneHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Derselbe Text als HTML für den Reiter "Geschichte" der Produktseite — in der Form,
 * in der ihn bisher der Shop geliefert hat (Snippet 68: Absätze, dann die Schlusszeile).
 */
export function alsGeschichteHtml(t: Laendertext): string {
  const absaetze = [t.sagt, t.detail, t.zeichen, t.fuer_wen].filter((a): a is string => !!a);
  return (
    '<div class="onefam-motivtext">' +
    absaetze.map((a) => `<p>${ohneHtml(a)}</p>`).join('') +
    `<p class="onefam-motiv-schluss"><em>${ohneHtml(t.schluss)}</em></p>` +
    '</div>'
  );
}
