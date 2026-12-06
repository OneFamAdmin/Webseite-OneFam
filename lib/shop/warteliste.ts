// lib/shop/warteliste.ts — darf überall eingebunden werden (Server und Browser).
//
// Ab so vielen bestätigten Einträgen plant OneFam die Auflage für ein Land — derselbe
// Wert wie im Shop (Snippet 18, WZIEL). Bis 06.12.2026 stand die Zahl nur im Fenster der
// Wunschwand (components/shop/LaenderWand.tsx). Seit es je Land eine eigene Seite gibt
// (components/shop/WunschLand.tsx), nennen zwei Stellen sie — deshalb eine Quelle.
// Wer den Wert im Shop ändert, ändert ihn hier.
export const WARTELISTE_ZIEL = 100;
