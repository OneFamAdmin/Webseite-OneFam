import type { ReactNode } from 'react';
import Geruest from '../../geruest';
import { SPRACHE_OHNE_PRAEFIX } from '@/i18n/routing';

// /join/bestaetigen liegt ausserhalb von app/[locale]/ und ist deutsch. Seit 31.12.2026 reicht app/layout.tsx
// nur noch durch (Begründung dort); <html>, Schriften und Texte bringt darum dieses Layout mit.
// Wer die Seite übersetzt und unter app/[locale]/ verschiebt, löscht diese Datei.
export default function Layout({ children }: { children: ReactNode }) {
  return <Geruest locale={SPRACHE_OHNE_PRAEFIX}>{children}</Geruest>;
}
