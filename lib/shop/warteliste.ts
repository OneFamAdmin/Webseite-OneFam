// lib/shop/warteliste.ts — darf überall eingebunden werden (Server und Browser).
//
// Ab so vielen bestätigten Einträgen plant OneFam die Auflage für ein Land. Bis 06.12.2026
// stand die Zahl nur im Fenster der Wunschwand (components/shop/LaenderWand.tsx). Seit es je
// Land eine eigene Seite gibt (components/shop/WunschLand.tsx), nennen zwei Stellen sie,
// deshalb eine Quelle.
//
// SEIT 31.12.2026: 25 STATT 100 (Labi, vor dem Start der Werbung). Die 100 stammte vom
// 17.10.2026 und hatte einen Grund, den es nicht mehr gibt: „Siebdruck ab 100 Stück je Motiv“.
// Seit 06.12.2026 läuft der Verkauf als Vorbestellung in Runden mit einer Mindestmenge von
// 25 Stück je Gruppe (docs/stand.md, lib/shop/vorbestellung.ts). Die Warteliste nennt seither
// dieselbe Zahl wie die Vorbestellung; mit 100 stand auf der Seite ein Ziel, das zu keiner
// Regel mehr passte und für ein kleines Land unerreichbar aussah.
// WAS DIE ZAHL NICHT IST: keine Zusage. 25 Einträge sind keine 25 bezahlten Teile. Der Satz
// sagt weiter nur „planen wir die Auflage“; ob ein Land gefertigt wird, entscheidet die
// Mindestmenge seiner Vorbestell-Runde. Wer den Satz ändert, verspricht nicht mehr als das.
//
// IM SHOP steht die Zahl nur noch in der abgeschalteten alten Länderübersicht (Snippet 11,
// `WZIEL`, dort weiter 100; Besucher werden seit 24.11.2026 von dort nach onefam.ch geleitet,
// Snippet 118). Wer die alte Seite je wieder einschaltet, zieht `WZIEL` nach. Die Warteliste
// selbst (Snippet 18: Eintrag, Bestätigung, Zähler) kennt kein Ziel.
export const WARTELISTE_ZIEL = 25;

/** Erst ab so vielen bestätigten Einträgen zeigt die Seite den Stand. Darunter stünde dort „2 von 25“. */
export const WARTELISTE_STAND_AB = 10;

/**
 * Welcher Satz unter dem Eintrag steht (Texte in messages/<sprache>.json → shop_laender):
 *   'ziel'           ohne Zahl oder unter 10: „Ab 25 Einträgen planen wir die Auflage.“
 *   'stand'          10 bis 24: „12 von 25. Ab 25 planen wir die Auflage.“
 *   'stand_erreicht' ab 25: „31 Einträge. Ab 25 planen wir die Auflage.“
 * Den dritten Fall gibt es seit 31.12.2026: Mit 100 kam niemand in seine Nähe, mit 25 stünde
 * sonst „31 von 25“ da.
 */
export function wartelisteSatz(bestaetigt: number | null | undefined): 'ziel' | 'stand' | 'stand_erreicht' {
  if (typeof bestaetigt !== 'number' || !Number.isFinite(bestaetigt) || bestaetigt < WARTELISTE_STAND_AB) return 'ziel';
  return bestaetigt >= WARTELISTE_ZIEL ? 'stand_erreicht' : 'stand';
}
