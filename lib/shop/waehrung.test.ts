// Prüfungen der Währungsregel und der Lieferland-Vorgabe. Ausführen:
//   node --experimental-strip-types lib/shop/waehrung.test.ts
//
// Die Sollwerte kommen aus der Regel des Shops (Snippet 25, of_target_currency):
// CHF, sobald EINES von drei Signalen auf die Schweiz zeigt. Am 05.12.2026 war
// die Regel hier enger gebaut als dort — im Browser entschied allein die
// Zeitzone —, und eine Prüfung, die nur die eigene Funktion gegen sich selbst
// hält, hat das nicht bemerkt. Deshalb stehen die Fälle hier als GERÄTE, mit
// dem, was der Besucher sehen soll.
import { geoFuerGeraet, istSchweizerLand, istSchweizerSprache, preisText, waehrungFuer } from './waehrung.ts';
import { istUnberuehrt, vorgabeLieferland } from './lieferland.ts';

let fehler = 0;
function pruefe(ist: unknown, soll: unknown, text: string) {
  const gut = ist === soll;
  console.log(`${gut ? '✓' : '✗'} ${text}${gut ? '' : ` — ist ${String(ist)}, soll ${String(soll)}`}`);
  if (!gut) fehler++;
}

// Was der Browser entscheidet und der Server daraus macht.
const geraet = (zeitzone: string | undefined, ipLand: string | null, sprache: string) =>
  waehrungFuer({ geo: geoFuerGeraet({ zeitzone, ipSchweiz: istSchweizerLand(ipLand), sprache }) });

// ── 1. Geräte: was der Besucher sieht ───────────────────────────────────────
pruefe(geraet('Europe/Zurich', 'CH', 'de-CH,de'), 'CHF', 'Schweizer zu Hause');
pruefe(geraet('Europe/Zurich', 'DE', 'de-CH,de'), 'CHF', 'Mac mit Schweizer Zeitzone auf deutscher Leitung');
pruefe(geraet('Europe/Zurich', 'DE', 'en-US,en'), 'CHF', 'Schweizer Zeitzone genügt, auch mit englischem Browser');
pruefe(geraet('Europe/Vaduz', 'LI', 'de-LI,de'), 'CHF', 'Liechtenstein');
pruefe(geraet('Europe/Busingen', 'DE', 'de-DE,de'), 'CHF', 'Büsingen (wie im Shop)');
// Der Fall vom 05.12.2026: Schweizer iPhone meldet im Ausland Europe/Berlin.
pruefe(geraet('Europe/Berlin', 'CH', 'de-DE,de'), 'CHF', 'Zeitzone Berlin, aber Swisscom-Netz oder VPN in die Schweiz');
pruefe(geraet('Europe/Berlin', 'DE', 'de-CH,de'), 'CHF', 'Zeitzone Berlin, deutsche Leitung, aber Telefon auf Region Schweiz');
pruefe(geraet('Europe/Berlin', 'DE', 'fr-CH'), 'CHF', 'Romand im Ausland');
pruefe(geraet('Europe/Berlin', 'LI', 'en-US'), 'CHF', 'IP-Land Liechtenstein');
pruefe(geraet(undefined, 'CH', 'en-US'), 'CHF', 'Zeitzone nicht lesbar, IP Schweiz');
pruefe(geraet('Europe/Berlin', 'DE', 'de-DE,de'), 'EUR', 'Deutscher zu Hause');
pruefe(geraet('Europe/Vienna', 'AT', 'de-AT,de'), 'EUR', 'Österreicher zu Hause');
pruefe(geraet('Europe/Paris', 'FR', 'fr-FR,fr'), 'EUR', 'Franzose zu Hause');
pruefe(geraet('America/New_York', 'US', 'en-US,en'), 'EUR', 'USA');
pruefe(geraet(undefined, null, ''), 'EUR', 'nichts bekannt');

// ── 2. Server: das Cookie des Geräts gilt, ohne Cookie IP-Land und Sprache ──
pruefe(waehrungFuer({ geo: 'ch', land: 'DE', sprache: 'de-DE' }), 'CHF', 'Cookie ch gilt, auch wenn die Leitung inzwischen deutsch ist');
pruefe(waehrungFuer({ geo: 'x', land: 'CH', sprache: 'de-CH' }), 'EUR', 'Cookie x gilt: Kasse zeigt, was die Seite zeigte');
pruefe(waehrungFuer({ land: 'CH', sprache: 'en-US' }), 'CHF', 'ohne Cookie: IP Schweiz');
pruefe(waehrungFuer({ land: 'li' }), 'CHF', 'ohne Cookie: IP Liechtenstein, klein geschrieben');
pruefe(waehrungFuer({ land: 'DE', sprache: 'de-CH,de;q=0.9' }), 'CHF', 'ohne Cookie: Sprache de-CH');
pruefe(waehrungFuer({ land: 'AT', sprache: 'de-LI,de;q=0.9' }), 'CHF', 'ohne Cookie: Sprache de-LI');
pruefe(waehrungFuer({ land: 'DE', sprache: 'de-DE,de;q=0.9' }), 'EUR', 'ohne Cookie: nichts Schweizerisches');
pruefe(waehrungFuer({}), 'EUR', 'ohne alles');

// ── 3. Sprache: nur die Region zählt ────────────────────────────────────────
pruefe(istSchweizerSprache('it-CH'), true, 'it-CH');
pruefe(istSchweizerSprache('de-ch'), true, 'klein geschrieben');
pruefe(istSchweizerSprache('en-US,de-CH;q=0.8'), true, 'de-CH an zweiter Stelle');
pruefe(istSchweizerSprache('de'), false, 'de ohne Region');
pruefe(istSchweizerSprache('ch-GU'), false, 'Sprache "ch" (Chamorro) ist keine Region');
pruefe(istSchweizerSprache('zh-CN'), false, 'zh-CN');

// ── 4. Schreibweise der Preise (Leerzeichen sind je nach Sprache geschützte) ─
const glatt = (s: string) => s.replace(/\s/g, ' ');
pruefe(glatt(preisText(75, 'CHF', 'de')), 'CHF 75.00', 'CHF auf Deutsch');
pruefe(glatt(preisText(40, 'CHF', 'fr')), 'CHF 40.00', 'CHF auf Französisch gleich');
pruefe(glatt(preisText(69.99, 'EUR', 'de')), '69,99 €', 'EUR auf Deutsch');
pruefe(glatt(preisText(69.99, 'EUR', 'en')), '€69.99', 'EUR auf Englisch');

// ── 5. Lieferland-Vorgabe ───────────────────────────────────────────────────
// Die 19 Lieferländer des Shops, gemessen am 05.12.2026.
const LAENDER = ['AT', 'BE', 'CH', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'HR', 'IT', 'LI', 'LT', 'LU', 'LV', 'NL', 'PL', 'PT'];
const vorgabe = (waehrung: string, ipLand: string | null, sprache: string) =>
  vorgabeLieferland({ waehrung, ipLand, sprache, laender: LAENDER });

pruefe(vorgabe('CHF', 'CH', 'de-CH'), 'CH', 'CHF, Schweiz → Schweiz');
pruefe(vorgabe('CHF', 'DE', 'de-CH'), 'CH', 'CHF auf deutscher Leitung → Schweiz (bestellt nach Hause)');
pruefe(vorgabe('CHF', 'LI', 'de-LI'), 'LI', 'CHF, IP Liechtenstein → Liechtenstein');
pruefe(vorgabe('CHF', null, ''), 'CH', 'CHF, sonst nichts bekannt → Schweiz');
pruefe(vorgabe('EUR', 'DE', 'de-DE'), 'DE', 'EUR, Deutschland → Deutschland');
pruefe(vorgabe('EUR', 'AT', 'de-DE,de;q=0.9'), 'AT', 'EUR, Österreich mit de-DE → Österreich (IP vor Sprache)');
pruefe(vorgabe('EUR', 'fr', 'fr-FR'), 'FR', 'EUR, IP klein geschrieben');
pruefe(vorgabe('EUR', 'US', 'es-ES,es;q=0.9'), 'ES', 'EUR, IP ohne Lieferung, Sprache es-ES → Spanien');
pruefe(vorgabe('EUR', 'GB', 'en-GB,en;q=0.9,it-IT;q=0.8'), 'IT', 'EUR, erste lieferbare Region der Sprachen');
pruefe(vorgabe('EUR', 'US', 'en-US,en;q=0.9'), 'DE', 'EUR, nichts Lieferbares → Deutschland');
pruefe(vorgabe('EUR', null, 'de'), 'DE', 'EUR, lokal ohne IP-Land, Sprache ohne Region → Deutschland');
pruefe(vorgabeLieferland({ waehrung: 'EUR', ipLand: 'US', sprache: 'en-US', laender: ['CH'] }), null, 'kein begründbares Land → null');

// ── 6. Unberührter Warenkorb ────────────────────────────────────────────────
pruefe(istUnberuehrt({ country: 'CH', state: 'BS', city: '', postcode: '' }), true, 'Vorbelegung des Shops → unberührt');
pruefe(istUnberuehrt({ country: 'CH', state: '', city: '', postcode: '' }), false, 'Schweiz bewusst gewählt (Bundesland geleert) → nicht anfassen');
pruefe(istUnberuehrt({ country: 'DE', state: '', city: '', postcode: '' }), false, 'anderes Land gewählt → nicht anfassen');
pruefe(istUnberuehrt({ country: 'CH', state: 'BS', city: 'Basel', postcode: '4051' }), false, 'Adresse aus der Kasse in Basel-Stadt → nicht anfassen');
pruefe(istUnberuehrt(undefined), false, 'keine Adresse in der Antwort → nicht anfassen');

console.log(fehler === 0 ? '\nAlle Prüfungen bestanden.' : `\n${fehler} Prüfung(en) fehlgeschlagen.`);
process.exit(fehler === 0 ? 0 : 1);
