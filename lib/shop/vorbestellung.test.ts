// Prüfungen der Vorbestellrunde. Ausführen:
//   node --experimental-strip-types lib/shop/vorbestellung.test.ts
//
// Die Sollwerte sind Labis Entscheide vom 06.12.2026 (docs/stand.md): bestellbar ist
// nur, was zu einer OFFENEN Runde gehört; alles andere ist gesperrt. Die Fälle stehen
// als das, was ein Besucher an einem bestimmten Tag sieht — nicht als Prüfung der
// Funktion gegen ihre eigene Beschreibung.
import { alsRunde, datumText, heuteImShop, kaufstand, korbStand, offeneRunde, type Runde } from './vorbestellung.ts';

let fehler = 0;
function pruefe(ist: unknown, soll: unknown, text: string) {
  const gut = JSON.stringify(ist) === JSON.stringify(soll);
  console.log(`${gut ? '✓' : '✗'} ${text}${gut ? '' : ` — ist ${JSON.stringify(ist)}, soll ${JSON.stringify(soll)}`}`);
  if (!gut) fehler++;
}

// Eine Runde, wie der Shop sie liefert: Start 04.01.2027, 8 Wochen, Lieferung 8 Wochen danach.
const runde: Runde = {
  nr: 1,
  status: 'offen',
  produkte: ['albania-hoodie', 'albania-sweater', 'albania-shirt'],
  varianten: [2682, 2683, 2723, 3169],
  start: '2027-01-04',
  ende: '2027-02-28',
  liefertermin: '2027-04-25',
  schwelle: 50,
};
const offen = { art: 'vorbestellung', ende: '2027-02-28', liefertermin: '2027-04-25', schwelle: 50 };
const zu = (grund: string, start: string | null = null) => ({ art: 'gesperrt', grund, start });

// ── 1. Produktseite: was der Besucher an welchem Tag sieht ──────────────────
pruefe(kaufstand('albania-hoodie', runde, '2027-01-04'), offen, 'Albanien am ersten Tag: vorbestellbar');
pruefe(kaufstand('albania-shirt', runde, '2027-02-28'), offen, 'Albanien am letzten Tag: vorbestellbar');
pruefe(kaufstand('albania-hoodie', runde, '2027-03-01'), zu('beendet'), 'Albanien am Tag nach dem Ende: gesperrt');
pruefe(kaufstand('albania-hoodie', runde, '2027-01-03'), zu('geplant', '2027-01-04'), 'Albanien am Tag vor dem Start: gesperrt, Start genannt');
pruefe(kaufstand('argentina-hoodie', runde, '2027-01-10'), zu('ohne_runde'), 'Argentinien während der Albanien-Runde: gesperrt');
pruefe(kaufstand('logo-black-hoodie', runde, '2027-01-10'), zu('ohne_runde'), 'Logo-Linie während der Runde: gesperrt');

// ── 2. Sichere Vorgabe: ohne Antwort des Shops ist nichts bestellbar ────────
pruefe(kaufstand('albania-hoodie', null, '2027-01-10'), zu('ohne_runde'), 'Shop antwortet nicht: gesperrt');
pruefe(alsRunde(null), null, 'leere Antwort ergibt keine Runde');
pruefe(alsRunde({ code: 'rest_no_route', message: '…', data: { status: 404 } }), null, 'Fehlerantwort (Snippet fehlt) ergibt keine Runde');
pruefe(alsRunde({ ...runde, status: 'irgendwas' }), null, 'unbekannter Status ergibt keine Runde');
pruefe(alsRunde({ ...runde, varianten: ['2682'] }), null, 'Varianten als Text ergeben keine Runde');
pruefe(alsRunde({ ...runde, schwelle: 0 }), null, 'Schwelle 0 ergibt keine Runde');
pruefe(alsRunde({ ...runde, stand: '2027-01-05T10:00:00+00:00' }), runde, 'gültige Antwort wird übernommen, Zusatzfelder fallen weg');
pruefe(alsRunde({ ...runde, ende: '28.02.2027' })?.ende, null, 'Datum in falscher Schreibweise gilt als fehlend');

// ── 3. Der Shop entscheidet; onefam.ch schliesst höchstens zusätzlich ───────
const ohneStart: Runde = { ...runde, status: 'geplant', start: null, ende: null, liefertermin: null };
pruefe(kaufstand('albania-hoodie', ohneStart, '2027-01-10'), zu('geplant'), 'Start noch nicht festgelegt: gesperrt, ohne Datum');
pruefe(kaufstand('albania-hoodie', { ...runde, status: 'geplant' }, '2027-01-10'), zu('geplant'), 'Shop sagt geplant, Tage sagen offen: bleibt gesperrt, kein vergangener Starttag');
pruefe(kaufstand('albania-hoodie', { ...runde, status: 'geplant' }, '2026-12-20'), zu('geplant', '2027-01-04'), 'Shop sagt geplant, Start steht bevor: Starttag genannt');
pruefe(kaufstand('albania-hoodie', { ...runde, liefertermin: null }, '2027-01-10'), zu('geplant'), 'Shop sagt offen, Liefertermin fehlt: gesperrt');
pruefe(kaufstand('albania-hoodie', { ...runde, status: 'herstellung' }, '2027-01-20'), zu('herstellung'), 'Auftrag beim Hersteller: gesperrt, auch vor dem Ende');
pruefe(kaufstand('albania-hoodie', { ...runde, status: 'beendet' }, '2027-03-05'), zu('beendet'), 'Runde beendet: gesperrt');
pruefe(kaufstand('albania-hoodie', runde, '2027-03-01'), zu('beendet'), 'Shop sagt noch offen (alte Antwort), Ende ist vorbei: gesperrt');
pruefe(offeneRunde({ ...runde, liefertermin: null }, '2027-01-10'), null, 'offen ohne Liefertermin gibt es nicht');
pruefe(offeneRunde({ ...runde, ende: null }, '2027-01-10'), null, 'offen ohne Ende gibt es nicht');

// ── 4. Warenkorb und Kasse ──────────────────────────────────────────────────
const vb = { ende: '2027-02-28', liefertermin: '2027-04-25', schwelle: 50 };
pruefe(korbStand([], runde, '2027-01-10'), { vorbestellung: null, gesperrt: false }, 'leerer Warenkorb: nichts gesperrt, nichts zu zeigen');
pruefe(korbStand([2682, 3169], runde, '2027-01-10'), { vorbestellung: vb, gesperrt: false }, 'nur Albanien im Warenkorb: Vorbestellung');
pruefe(korbStand([2682, 1788], runde, '2027-01-10'), { vorbestellung: null, gesperrt: true }, 'Albanien und ein fremdes Teil: gesperrt');
pruefe(korbStand([2682], runde, '2027-03-01'), { vorbestellung: null, gesperrt: true }, 'alter Warenkorb nach dem Ende der Runde: gesperrt');
pruefe(korbStand([2682], null, '2027-01-10'), { vorbestellung: null, gesperrt: true }, 'Warenkorb, Shop antwortet nicht: gesperrt');
pruefe(korbStand([1788], ohneStart, '2026-12-07'), { vorbestellung: null, gesperrt: true }, 'alter Warenkorb vor dem Start der ersten Runde: gesperrt');

// ── 5. Tage ─────────────────────────────────────────────────────────────────
pruefe(heuteImShop(new Date('2027-02-28T22:59:59Z')), '2027-02-28', '23:59 in Zürich ist noch der 28. Februar');
pruefe(heuteImShop(new Date('2027-02-28T23:00:00Z')), '2027-03-01', 'Mitternacht in Zürich ist der 1. März');
pruefe(heuteImShop(new Date('2027-06-30T21:59:59Z')), '2027-06-30', 'Sommerzeit: 23:59 in Zürich ist noch der 30. Juni');
pruefe(datumText('2027-02-28', 'de'), '28. Februar 2027', 'Datum deutsch');
pruefe(datumText('2027-02-28', 'en'), '28 February 2027', 'Datum englisch');
pruefe(datumText('2027-02-28', 'fr'), '28 février 2027', 'Datum französisch');
pruefe(datumText('2027-02-28', 'es'), '28 de febrero de 2027', 'Datum spanisch');
pruefe(datumText('2027-04-01', 'de'), '1. April 2027', 'Datum ohne führende Null');
pruefe(datumText('2027-03-01', 'fr'), '1er mars 2027', 'Französisch: der Monatserste heisst 1er');
pruefe(datumText('2027-03-11', 'fr'), '11 mars 2027', 'Französisch: der 11. bleibt 11');

console.log(fehler === 0 ? '\nAlles in Ordnung.' : `\n${fehler} Fehler.`);
process.exit(fehler === 0 ? 0 : 1);
