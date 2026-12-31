import type { Metadata } from 'next';
import Geruest from './geruest';
import NichtGefunden from '@/components/NichtGefunden';
import { NICHT_GEFUNDEN } from '@/lib/fehlertexte';
import { SPRACHE_OHNE_PRAEFIX } from '@/i18n/routing';

// Eigene 404-Seite, seit 19.11.2026. Vorher lief die Vorgabe von Next.js: englischer
// Satz „This page could not be found." auf jeder Sprache, und im <head> standen ZWEI
// <title>-Elemente (das von Next.js und der Rückfall-Titel aus app/layout.tsx).
// noindex setzt Next.js für 404 selbst (ein eigenes robots hier ergab es doppelt);
// der Status bleibt 404.
//
// SEIT 31.12.2026 gibt es zwei 404-Seiten:
//   - app/[locale]/not-found.tsx für jede Adresse MIT Sprache. Das ist der Normalfall: Die
//     Middleware gibt jeder Adresse eine Sprache, also landet dort, was ein Besucher vertippt.
//   - diese hier für den Rest: Adressen ausserhalb der Sprachstruktur (/archiv, /admin/…) und
//     Dateien, die es nicht gibt. Diese Seiten sind deutsch (SPRACHE_OHNE_PRAEFIX), also auch
//     ihre 404-Seite. Sie bringt ihr Gerüst selbst mit, weil app/layout.tsx nur durchreicht.
//     Vorher las sie die Sprache aus der Anfrage; das geht nicht mehr, ohne dass jede Seite
//     wieder bei jedem Aufruf neu gerechnet wird (app/layout.tsx).
//
// `ohneTexte`: Next.js legt diese Seite jeder anderen als Rückfall bei. Mit dem vollen Textsatz
// trug jede nicht deutsche Seite die deutschen Texte doppelt mit (Messung in app/geruest.tsx).
// Was hier steht, kommt aus lib/fehlertexte.ts und braucht im Browser keinen Text.
export const metadata: Metadata = {
  title: `${NICHT_GEFUNDEN[SPRACHE_OHNE_PRAEFIX].meta} | OneFam`,
};

export default function NichtGefundenOhneSprache() {
  return (
    <Geruest locale={SPRACHE_OHNE_PRAEFIX} ohneTexte>
      <NichtGefunden locale={SPRACHE_OHNE_PRAEFIX} />
    </Geruest>
  );
}
