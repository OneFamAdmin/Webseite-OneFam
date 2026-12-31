// Aufruf: node --experimental-strip-types lib/auswahl.test.ts
// Wacht darüber, dass die geparkte Auswahl niemanden einträgt und keine Mail verschickt.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { AUSWAHL_FREIGEGEBEN } from './auswahl.ts';

// 1. Der Schalter ist aus. Wer ihn umlegt, tut das mit Absicht und stellt diese Zeile mit um:
//    erst nach der rechtlichen Freigabe und nachdem Seite und Mail gegengelesen sind.
assert.equal(AUSWAHL_FREIGEGEBEN, false, 'die Auswahl ist nicht freigegeben');

// 2. Die Seite leitet um, BEVOR sie irgendetwas anderes tut: vor der Anmeldung, vor dem Eintrag, vor der Mail.
const seite = readFileSync(new URL('../app/join/bestaetigen/page.tsx', import.meta.url), 'utf8');
const rumpf = seite.slice(seite.indexOf('export default async function'));
const ohneKommentare = rumpf.replace(/^\s*\/\/.*$/gm, '');
const umleitung = ohneKommentare.indexOf('if (!AUSWAHL_FREIGEGEBEN) redirect(');
assert.ok(umleitung > 0, 'die Seite fragt den Schalter und leitet um');
for (const danach of ['await searchParams', 'createClient()', 'promotePendingBuyer(', ".from('entries')", 'sendWelcomeEmail(']) {
  const stelle = ohneKommentare.indexOf(danach);
  assert.ok(stelle > 0, `${danach} steht noch in der Seite (sie ist der Weg zurück)`);
  assert.ok(umleitung < stelle, `die Umleitung steht vor ${danach}`);
}

// 3. Das Ziel ist die Warteliste, nicht die Anmeldung und nicht der eigene Bereich.
assert.match(ohneKommentare, /if \(!AUSWAHL_FREIGEGEBEN\) redirect\(joinPath\(DEFAULT_LOCALE\)\);/);

console.log('auswahl.test.ts: alle Prüfungen bestanden');
