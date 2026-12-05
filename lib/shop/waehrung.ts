import type { Waehrung } from './typen';

// lib/shop/waehrung.ts
//
// Welche Währung sieht ein Besucher? Dieselbe Regel wie im Shop (Snippet 25,
// of_target_currency) — die Seite und die Kasse dürfen nie verschiedene
// Währungen zeigen. CHF, sobald EINES von drei Signalen auf die Schweiz oder
// Liechtenstein zeigt, sonst EUR:
//
//   1. Zeitzone des Geräts: Europe/Zurich, Europe/Vaduz, Europe/Busingen.
//   2. IP-Land CH oder LI.
//   3. Browsersprache mit "-CH" oder "-LI" (de-CH, fr-CH …).
//
// Die Währung folgt damit zuerst dem GERÄT: Ein Schweizer mit Schweizer Telefon
// in Deutschland sieht CHF (Zeitzone oder Sprache), ein Mac mit Schweizer
// Zeitzone ebenso, egal über welche Leitung er surft. Absicht, kein Fehler
// (CLAUDE.md).
//
// BERICHTIGT am 05.12.2026. Bis dahin stand hier "dieselbe Regel wie im Shop",
// gebaut war aber eine engere: Im Browser entschied ALLEIN die Zeitzone, und
// ein Cookie of_geo=x beendete die Prüfung, bevor IP-Land und Sprache gefragt
// wurden. Im Shop dagegen genügt eines der drei Signale. Aufgefallen ist es an
// Labis iPhone: in der Schweiz gekauft, über VPN in die Schweiz und im
// Swisscom-Netz — und trotzdem EUR. Ein Telefon mit automatischer Zeitzone
// meldet im Ausland die Zone des Aufenthaltsorts; dann blieb kein Signal übrig.
// Mit dem Umzug waren ausserdem Europe/Busingen und "-LI" verloren gegangen.
//
// Zwei Cookies tragen die Entscheidung:
//
//   of_ip   setzt die Middleware (middleware.ts): 'ch' bei IP-Land CH oder LI,
//           sonst 'x'. Nötig, weil die Shop-Seiten für alle gleich sind und
//           zwischengespeichert werden — der Browser kennt sein IP-Land nicht.
//   of_geo  schreibt der Browser (components/shop/useWaehrung.ts): seine
//           ENTSCHEIDUNG aus allen drei Signalen, 'ch' = CHF, 'x' = EUR.
//           Die Warenkorb-Route und die Kasse folgen diesem Cookie und prüfen
//           nicht neu — sonst könnte die Kasse eine andere Währung zeigen als
//           die Seite, sobald sich zwischen zwei Klicks die Leitung ändert.
//
// of_geo heisst bewusst genauso wie im Shop. Es liegt aber auf onefam.ch, einer
// anderen Domain — die beiden Cookies sehen sich nicht. Deshalb gibt onefam.ch
// die Entscheidung dem Shop bei jeder Warenkorb-Anfrage ausdrücklich mit
// (lib/shop/storeApi.ts).

export const GEO_COOKIE = 'of_geo';
export const IP_COOKIE = 'of_ip';

const SCHWEIZER_ZEITZONEN = ['Europe/Zurich', 'Europe/Vaduz', 'Europe/Busingen'];
const SCHWEIZER_LAENDER = ['CH', 'LI'];

/** IP-Land Schweiz oder Liechtenstein? */
export function istSchweizerLand(land: string | undefined | null): boolean {
  return !!land && SCHWEIZER_LAENDER.includes(land.toUpperCase());
}

/** Browsersprache mit Region Schweiz oder Liechtenstein? "de-CH,de;q=0.9" → ja, "de-DE" → nein. */
export function istSchweizerSprache(sprache: string | undefined | null): boolean {
  return !!sprache && /-(CH|LI)\b/i.test(sprache);
}

/**
 * Die Entscheidung des Geräts, wie sie der Browser ins Cookie of_geo schreibt:
 * 'ch', sobald eines der drei Signale auf die Schweiz zeigt.
 */
export function geoFuerGeraet({
  zeitzone,
  ipSchweiz,
  sprache,
}: {
  zeitzone?: string | null;
  /** Aus dem Cookie of_ip — true, wenn die Middleware das IP-Land als CH oder LI erkannt hat. */
  ipSchweiz?: boolean;
  /** navigator.languages, mit Komma verbunden. */
  sprache?: string | null;
}): 'ch' | 'x' {
  if (zeitzone && SCHWEIZER_ZEITZONEN.includes(zeitzone)) return 'ch';
  if (ipSchweiz) return 'ch';
  if (istSchweizerSprache(sprache)) return 'ch';
  return 'x';
}

/**
 * Die Währung auf dem Server (Warenkorb, Kasse). Liegt die Entscheidung des
 * Geräts vor (Cookie of_geo), gilt sie. Fehlt sie — eine Anfrage, bevor je eine
 * Shop-Seite im Browser lief —, entscheiden IP-Land und Browsersprache.
 */
export function waehrungFuer({
  geo,
  land,
  sprache,
}: {
  geo?: string | null;
  land?: string | null;
  sprache?: string | null;
}): Waehrung {
  if (geo === 'ch') return 'CHF';
  if (geo === 'x') return 'EUR';
  if (istSchweizerLand(land)) return 'CHF';
  if (istSchweizerSprache(sprache)) return 'CHF';
  return 'EUR';
}

/** Betrag in Hauptwährung, z. B. 75 → "CHF 75.00", 69.99 → "69,99 €". */
export function preisText(betrag: number, waehrung: Waehrung | string, locale: string): string {
  // CHF wie im Shop und in der Schweiz üblich mit Punkt ("CHF 75.00"),
  // EUR in der Schreibweise der jeweiligen Sprache.
  const format = waehrung === 'CHF' ? 'de-CH' : locale === 'en' ? 'en-IE' : locale;
  return new Intl.NumberFormat(format, { style: 'currency', currency: waehrung }).format(betrag);
}
