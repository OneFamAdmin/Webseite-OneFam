'use client';

import { useEffect, useState } from 'react';
import type { Waehrung } from '@/lib/shop/typen';
import { GEO_COOKIE, IP_COOKIE, geoFuerGeraet, waehrungFuer } from '@/lib/shop/waehrung';

/**
 * Die Währung dieses Geräts — nach der Regel in lib/shop/waehrung.ts.
 *
 * Gibt beim ersten Zeichnen null zurück. Die Produktseite ist für alle gleich
 * und wird zwischengespeichert; welche Währung gilt, weiss erst der Browser.
 * Bis dahin zeigt die Seite den Preis nicht an statt den falschen — ein
 * CHF-Preis, der nach einem Wimpernschlag zu EUR springt, wirkt unseriös.
 *
 * Drei Signale, eines genügt für CHF (seit 05.12.2026, vorher nur die Zeitzone):
 * die Zeitzone des Geräts, das IP-Land (die Middleware legt es als Cookie of_ip
 * ab, anders erfährt es der Browser nicht) und die Browsersprache.
 *
 * Schreibt die Entscheidung ins Cookie of_geo, damit die Warenkorb-Route auf dem
 * Server dieselbe Währung nimmt. Bei jedem Seitenaufruf neu — ein Cookie von
 * gestern darf nicht gegen die Signale von heute gewinnen.
 */
export function useWaehrung(): Waehrung | null {
  const [waehrung, setWaehrung] = useState<Waehrung | null>(null);
  useEffect(() => {
    let zeitzone: string | undefined;
    try {
      zeitzone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      zeitzone = undefined;
    }
    const ipSchweiz = document.cookie.split('; ').includes(`${IP_COOKIE}=ch`);
    const sprachen = navigator.languages?.length ? navigator.languages : [navigator.language];
    const geo = geoFuerGeraet({ zeitzone, ipSchweiz, sprache: sprachen.filter(Boolean).join(',') });
    document.cookie = `${GEO_COOKIE}=${geo}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    setWaehrung(waehrungFuer({ geo }));
  }, []);
  return waehrung;
}
