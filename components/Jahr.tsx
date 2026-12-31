'use client';

import { useEffect, useState } from 'react';
import { useNow } from 'next-intl';

/**
 * Das laufende Jahr für „© 2027 OneFam“ in den Fusszeilen (seit 31.12.2026). Vorher stand die
 * Jahreszahl fest in den Texten und musste jedes Jahr von Hand nachgezogen werden.
 *
 * Warum nicht einfach `new Date().getFullYear()`: Die Seiten werden vorgebaut ausgeliefert
 * (app/layout.tsx). Am 1. Januar stünde im gespeicherten HTML noch das alte Jahr, der Browser
 * rechnete das neue, und React meldete die Abweichung als Fehler. Darum in zwei Schritten:
 * Zuerst gilt der Zeitpunkt, an dem die Seite gebaut wurde; ihn gibt app/geruest.tsx mit (`now`),
 * Server und Browser kennen denselben Wert. Danach setzt der Browser sein eigenes Jahr ein.
 */
export function useJahr(): number {
  const gebaut = useNow().getFullYear();
  const [jahr, setJahr] = useState(gebaut);
  useEffect(() => {
    setJahr(new Date().getFullYear());
  }, []);
  return jahr;
}

/** Dasselbe als Baustein, für Stellen ohne eigenen Zustand (components/LegalLayout.tsx). */
export default function Jahr() {
  return <>{useJahr()}</>;
}
