// Aufruf: node --experimental-strip-types lib/shop/warteliste.test.ts
// Prüft, welcher Satz zum Stand der Warteliste gehört, und dass alle vier Sprachen die drei Sätze haben.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WARTELISTE_ZIEL, WARTELISTE_STAND_AB, wartelisteSatz } from './warteliste.ts';

// 1. Das Ziel ist die Mindestmenge einer Vorbestell-Runde (25 Stück je Gruppe), nicht mehr die alte Siebdruck-Zahl.
assert.equal(WARTELISTE_ZIEL, 25);
assert.ok(WARTELISTE_STAND_AB < WARTELISTE_ZIEL, 'der Stand muss vor dem Ziel sichtbar werden');

// 2. Ohne Antwort des Shops und bei wenigen Einträgen steht nur der Satz ohne Zahl.
for (const n of [null, undefined, Number.NaN, 0, 1, WARTELISTE_STAND_AB - 1]) assert.equal(wartelisteSatz(n), 'ziel', `bei ${n}`);

// 3. Von 10 bis 24 steht der Stand „n von 25“.
for (const n of [WARTELISTE_STAND_AB, 17, WARTELISTE_ZIEL - 1]) assert.equal(wartelisteSatz(n), 'stand', `bei ${n}`);

// 4. Ab dem Ziel nie „31 von 25“.
for (const n of [WARTELISTE_ZIEL, WARTELISTE_ZIEL + 6, 400]) assert.equal(wartelisteSatz(n), 'stand_erreicht', `bei ${n}`);

// 5. Jede Sprache hat alle drei Sätze, mit Platzhalter statt fester Zahl und ohne Gedankenstrich.
for (const sprache of ['de', 'en', 'fr', 'es']) {
  const texte = JSON.parse(readFileSync(new URL(`../../messages/${sprache}.json`, import.meta.url), 'utf8')).shop_laender;
  for (const [schluessel, braucht] of [['ziel', ['{ziel}']], ['stand', ['{n}', '{ziel}']], ['stand_erreicht', ['{n}', '{ziel}']]] as const) {
    const satz: string = texte[schluessel];
    assert.equal(typeof satz, 'string', `${sprache}: shop_laender.${schluessel} fehlt`);
    for (const platz of braucht) assert.ok(satz.includes(platz), `${sprache}: ${schluessel} ohne ${platz}`);
    assert.ok(!/\d/.test(satz.replace(/\{[a-z]+\}/g, '')), `${sprache}: ${schluessel} trägt eine feste Zahl`);
    assert.ok(!/[—–]/.test(satz), `${sprache}: ${schluessel} trägt einen Gedankenstrich`);
  }
}

console.log('warteliste.test.ts: alle Prüfungen bestanden');
