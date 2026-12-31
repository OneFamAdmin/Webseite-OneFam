// Prüfungen der Vorbestellrunde. Ausführen:
//   node --experimental-strip-types lib/shop/vorbestellung.test.ts
//
// Die Sollwerte sind Labis Entscheide vom 06.12.2026 (docs/stand.md): bestellbar ist
// nur, was zu einer OFFENEN Gruppe der Runde gehört; alles andere ist gesperrt. Jede
// Gruppe (Hoodie für sich, Shirt und Sweater zusammen) hat ihre eigene Mindestmenge
// und kann für sich in Auftrag gehen. Die Fälle stehen als das, was ein Besucher an
// einem bestimmten Tag sieht — nicht als Prüfung der Funktion gegen ihre eigene
// Beschreibung.
import {
  alsRunde,
  datumText,
  heuteImShop,
  kaufstand,
  kaufstandAm,
  kaufstandMitWechseln,
  korbStand,
  tagDanach,
  type Runde,
} from './vorbestellung.ts';

let fehler = 0;
function pruefe(ist: unknown, soll: unknown, text: string) {
  const gut = JSON.stringify(ist) === JSON.stringify(soll);
  console.log(`${gut ? '✓' : '✗'} ${text}${gut ? '' : ` — ist ${JSON.stringify(ist)}, soll ${JSON.stringify(soll)}`}`);
  if (!gut) fehler++;
}

// Eine Runde, wie der Shop sie liefert: Start 04.01.2027, 8 Wochen, Lieferung 8 Wochen danach.
const HOODIE = 2684;
const SWEATER = 6390;
const SHIRT = 3172;
const FREMD = 5172; // Argentinien
const runde: Runde = {
  nr: 1,
  start: '2027-01-04',
  ende: '2027-02-28',
  gruppen: [
    { id: 'hoodie', status: 'offen', produkte: ['albania-hoodie'], varianten: [HOODIE, 2686], schwelle: 25, liefertermin: '2027-04-25' },
    {
      id: 'shirt_sweater',
      status: 'offen',
      produkte: ['albania-sweater', 'albania-shirt'],
      varianten: [SWEATER, SHIRT],
      schwelle: 25,
      liefertermin: '2027-04-25',
    },
  ],
};
/** Dieselbe Runde, eine Gruppe mit anderem Stand. */
const mit = (id: string, teil: Partial<Runde['gruppen'][number]>): Runde => ({
  ...runde,
  gruppen: runde.gruppen.map((g) => (g.id === id ? { ...g, ...teil } : g)),
});
const alle = (teil: Partial<Runde['gruppen'][number]>): Runde => ({ ...runde, gruppen: runde.gruppen.map((g) => ({ ...g, ...teil })) });
const vb = (...gruppen: string[]) => ({ ende: '2027-02-28', liefertermin: '2027-04-25', gruppen: gruppen.map((id) => ({ id, schwelle: 25 })) });
const offen = (gruppe: string) => ({ art: 'vorbestellung', ...vb(gruppe) });
const zu = (grund: string, start: string | null = null) => ({ art: 'gesperrt', grund, start });

// ── 1. Produktseite: was der Besucher an welchem Tag sieht ──────────────────
pruefe(kaufstand('albania-hoodie', runde, '2027-01-04'), offen('hoodie'), 'Albanien-Hoodie am ersten Tag: vorbestellbar, Gruppe Hoodie');
pruefe(kaufstand('albania-shirt', runde, '2027-02-28'), offen('shirt_sweater'), 'Albanien-Shirt am letzten Tag: vorbestellbar, Gruppe Shirt und Sweater');
pruefe(kaufstand('albania-sweater', runde, '2027-01-20'), offen('shirt_sweater'), 'Albanien-Sweater: dieselbe Gruppe wie das Shirt');
pruefe(kaufstand('albania-hoodie', runde, '2027-03-01'), zu('beendet'), 'Albanien am Tag nach dem Ende: gesperrt');
pruefe(kaufstand('albania-hoodie', runde, '2027-01-03'), zu('geplant', '2027-01-04'), 'Albanien am Tag vor dem Start: gesperrt, Start genannt');
pruefe(kaufstand('argentina-hoodie', runde, '2027-01-10'), zu('ohne_runde'), 'Argentinien während der Albanien-Runde: gesperrt');
pruefe(kaufstand('logo-black-hoodie', runde, '2027-01-10'), zu('ohne_runde'), 'Logo-Linie während der Runde: gesperrt');

// ── 2. Sichere Vorgabe: ohne Antwort des Shops ist nichts bestellbar ────────
pruefe(kaufstand('albania-hoodie', null, '2027-01-10'), zu('ohne_runde'), 'Shop antwortet nicht: gesperrt');
pruefe(alsRunde(null), null, 'leere Antwort ergibt keine Runde');
pruefe(alsRunde({ code: 'rest_no_route', message: '…', data: { status: 404 } }), null, 'Fehlerantwort (Snippet fehlt) ergibt keine Runde');
pruefe(
  alsRunde({ nr: 1, status: 'offen', produkte: ['albania-hoodie'], varianten: [HOODIE], start: '2027-01-04', ende: '2027-02-28', liefertermin: '2027-04-25', schwelle: 50 }),
  null,
  'Antwort im alten Aufbau (eine Mindestzahl über alles) ergibt keine Runde',
);
pruefe(alsRunde({ ...runde, gruppen: [] }), null, 'Runde ohne Gruppen ergibt keine Runde');
pruefe(alsRunde(mit('hoodie', { status: 'irgendwas' as never })), null, 'unbekannter Status einer Gruppe ergibt keine Runde');
pruefe(alsRunde(mit('hoodie', { varianten: ['2684'] as never })), null, 'Varianten als Text ergeben keine Runde');
pruefe(alsRunde(mit('hoodie', { schwelle: 0 })), null, 'Mindestmenge 0 ergibt keine Runde');
pruefe(alsRunde({ ...runde, stand: '2027-01-05T10:00:00+00:00' }), runde, 'gültige Antwort wird übernommen, Zusatzfelder fallen weg');
pruefe(alsRunde({ ...runde, ende: '28.02.2027' })?.ende, null, 'Datum in falscher Schreibweise gilt als fehlend');

// ── 3. Der Shop entscheidet; onefam.ch schliesst höchstens zusätzlich ───────
const ohneStart: Runde = { ...alle({ status: 'geplant', liefertermin: null }), start: null, ende: null };
pruefe(kaufstand('albania-hoodie', ohneStart, '2027-01-10'), zu('geplant'), 'Start noch nicht festgelegt: gesperrt, ohne Datum');
pruefe(kaufstand('albania-hoodie', alle({ status: 'geplant' }), '2027-01-10'), zu('geplant'), 'Shop sagt geplant, Tage sagen offen: bleibt gesperrt, kein vergangener Starttag');
pruefe(kaufstand('albania-hoodie', alle({ status: 'geplant' }), '2026-12-20'), zu('geplant', '2027-01-04'), 'Shop sagt geplant, Start steht bevor: Starttag genannt');
pruefe(kaufstand('albania-hoodie', mit('hoodie', { liefertermin: null }), '2027-01-10'), zu('geplant'), 'Shop sagt offen, Liefertermin fehlt: gesperrt');
pruefe(kaufstand('albania-hoodie', alle({ status: 'beendet' }), '2027-03-05'), zu('beendet'), 'Runde beendet: gesperrt');
pruefe(kaufstand('albania-hoodie', runde, '2027-03-01'), zu('beendet'), 'Shop sagt noch offen (alte Antwort), Ende ist vorbei: gesperrt');

// Jede Gruppe für sich: Der Hoodie hat 25 Stück und ist beim Hersteller, Shirt und Sweater sammeln weiter.
const hoodieImAuftrag = mit('hoodie', { status: 'herstellung', liefertermin: '2027-03-22' });
pruefe(kaufstand('albania-hoodie', hoodieImAuftrag, '2027-01-26'), zu('herstellung'), 'Hoodie beim Hersteller: gesperrt, auch vor dem Ende');
pruefe(kaufstand('albania-shirt', hoodieImAuftrag, '2027-01-26'), offen('shirt_sweater'), 'Hoodie beim Hersteller: das Shirt bleibt vorbestellbar');

// ── 4. Warenkorb und Kasse ──────────────────────────────────────────────────
pruefe(korbStand([], runde, '2027-01-10'), { vorbestellung: null, gesperrt: false }, 'leerer Warenkorb: nichts gesperrt, nichts zu zeigen');
pruefe(korbStand([HOODIE], runde, '2027-01-10'), { vorbestellung: vb('hoodie'), gesperrt: false }, 'nur ein Hoodie: Vorbestellung, Gruppe Hoodie');
pruefe(korbStand([SHIRT, SWEATER], runde, '2027-01-10'), { vorbestellung: vb('shirt_sweater'), gesperrt: false }, 'Shirt und Sweater: eine Gruppe, einmal genannt');
pruefe(
  korbStand([SHIRT, HOODIE], runde, '2027-01-10'),
  { vorbestellung: vb('hoodie', 'shirt_sweater'), gesperrt: false },
  'Hoodie und Shirt: beide Gruppen, in der Reihenfolge der Runde',
);
pruefe(korbStand([HOODIE, FREMD], runde, '2027-01-10'), { vorbestellung: null, gesperrt: true }, 'Albanien und ein fremdes Teil: gesperrt');
pruefe(korbStand([FREMD], runde, '2027-01-10'), { vorbestellung: null, gesperrt: true }, 'einzelne fremde Variante darf nicht in den Warenkorb');
pruefe(korbStand([HOODIE], runde, '2027-03-01'), { vorbestellung: null, gesperrt: true }, 'alter Warenkorb nach dem Ende der Runde: gesperrt');
pruefe(korbStand([HOODIE], null, '2027-01-10'), { vorbestellung: null, gesperrt: true }, 'Warenkorb, Shop antwortet nicht: gesperrt');
pruefe(korbStand([FREMD], ohneStart, '2026-12-07'), { vorbestellung: null, gesperrt: true }, 'alter Warenkorb vor dem Start der ersten Runde: gesperrt');
pruefe(korbStand([HOODIE], ohneStart, '2026-12-07'), { vorbestellung: null, gesperrt: true }, 'Albanien vor dem Start: darf noch nicht in den Warenkorb');
pruefe(korbStand([HOODIE, SHIRT], hoodieImAuftrag, '2027-01-26'), { vorbestellung: null, gesperrt: true }, 'Hoodie beim Hersteller, Warenkorb mit Hoodie und Shirt: gesperrt');
pruefe(korbStand([SHIRT], hoodieImAuftrag, '2027-01-26'), { vorbestellung: vb('shirt_sweater'), gesperrt: false }, 'Hoodie beim Hersteller, Warenkorb nur mit Shirt: Vorbestellung');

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

// ── Die gespeicherte Seite: was der Besucher sieht, wenn sie älter ist als der Tag (31.12.2026) ──
// Die Produktseite wird gespeichert ausgeliefert. Sie trägt mit, was ab wann gilt; der Browser wählt.
pruefe(tagDanach('2027-02-28'), '2027-03-01', 'Tag nach dem 28. Februar');
pruefe(tagDanach('2027-12-31'), '2028-01-01', 'Tag nach Silvester');
{
  // Am 31.12.2026 meldete der Shop beide Gruppen als „geplant“, mit Start 04.01.2027 (nachgesehen).
  const am3112 = alle({ status: 'geplant' });
  // Seite am 31.12.2026 gerechnet, danach ruft niemand mehr auf.
  const alt = kaufstandMitWechseln('albania-hoodie', am3112, '2026-12-31');
  pruefe(alt.kauf, zu('geplant', '2027-01-04'), 'Seite vom 31.12.: gesperrt, Start am 4. Januar');
  pruefe(alt.wechsel.map((w) => w.ab), ['2027-01-04', '2027-03-01'], 'Seite vom 31.12.: kennt Starttag und Tag nach dem Ende');
  pruefe(kaufstandAm(alt.kauf, alt.wechsel, '2027-01-03'), zu('geplant', '2027-01-04'), 'Seite vom 31.12., gelesen am 3. Januar: noch gesperrt');
  pruefe(kaufstandAm(alt.kauf, alt.wechsel, '2027-01-04'), offen('hoodie'), 'Seite vom 31.12., gelesen am 4. Januar: bestellbar');
  pruefe(kaufstandAm(alt.kauf, alt.wechsel, '2027-02-28'), offen('hoodie'), 'Seite vom 31.12., gelesen am letzten Tag: bestellbar');
  pruefe(kaufstandAm(alt.kauf, alt.wechsel, '2027-03-01'), zu('beendet'), 'Seite vom 31.12., gelesen am Tag nach dem Ende: gesperrt');
  // Seite während der Runde gerechnet (der Shop meldet dann „offen“).
  const mitten = kaufstandMitWechseln('albania-shirt', runde, '2027-02-27');
  pruefe(mitten.kauf, offen('shirt_sweater'), 'Seite vom 27.2.: bestellbar');
  pruefe(mitten.wechsel.map((w) => w.ab), ['2027-03-01'], 'Seite vom 27.2.: nur noch das Ende steht bevor');
  pruefe(kaufstandAm(mitten.kauf, mitten.wechsel, '2027-03-02'), zu('beendet'), 'Seite vom 27.2., gelesen am 2. März: gesperrt');
  // Was nicht zur Runde gehört, bleibt an jedem Tag gesperrt.
  const fremd = kaufstandMitWechseln('argentina-hoodie', am3112, '2026-12-31');
  pruefe(kaufstandAm(fremd.kauf, fremd.wechsel, '2027-01-10'), zu('ohne_runde'), 'Argentinien, Seite vom 31.12., gelesen in der Runde: gesperrt');
  // Kein Start festgelegt (so hält Labi die Runde an): nichts öffnet von selbst.
  const angehalten = kaufstandMitWechseln('albania-hoodie', { ...am3112, start: null, ende: null }, '2026-12-31');
  pruefe([angehalten.kauf, angehalten.wechsel], [zu('geplant'), []], 'Start geleert: gesperrt, kein Wechsel steht bevor');
  // Eine Gruppe ohne Liefertermin öffnet auch am Starttag nicht.
  const ohneTermin = kaufstandMitWechseln('albania-hoodie', mit('hoodie', { status: 'geplant', liefertermin: null }), '2026-12-31');
  pruefe(kaufstandAm(ohneTermin.kauf, ohneTermin.wechsel, '2027-01-10'), zu('geplant'), 'Kein Liefertermin: auch in der Runde gesperrt');
  // Der Hoodie ist beim Hersteller: Er bleibt zu, Shirt und Sweater laufen weiter bis zum Ende.
  const auftrag = kaufstandMitWechseln('albania-hoodie', hoodieImAuftrag, '2027-01-26');
  pruefe(kaufstandAm(auftrag.kauf, auftrag.wechsel, '2027-03-05'), zu('herstellung'), 'Hoodie beim Hersteller, Seite vom 26.1., gelesen im März: weiter „in Herstellung“');
  const ohne = kaufstandMitWechseln('albania-hoodie', null, '2026-12-31');
  pruefe([ohne.kauf, ohne.wechsel], [zu('ohne_runde'), []], 'Shop antwortet nicht: gesperrt, kein Wechsel');
}

console.log(fehler === 0 ? '\nAlles in Ordnung.' : `\n${fehler} Fehler.`);
process.exit(fehler === 0 ? 0 : 1);
