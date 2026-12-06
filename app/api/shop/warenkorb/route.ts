import { type NextRequest, NextResponse } from 'next/server';
import { SHOP_AUF_ONEFAM } from '@/i18n/routing';
import { COUNTRY_HEADER } from '@/i18n/geo';
import { absenderAus } from '@/lib/shop/absender';
import { holeLieferlaender } from '@/lib/shop/katalog';
import { type StoreAdresse, istUnberuehrt, vorgabeLieferland } from '@/lib/shop/lieferland';
import {
  type Absender,
  type StoreAntwort,
  BESTELLT_COOKIE,
  WARENKORB_COOKIE,
  WARENKORB_COOKIE_MAX_AGE,
  alsWarenkorb,
  store,
  storeSammel,
} from '@/lib/shop/storeApi';
import { heuteImShop, holeRunde, offeneRunde } from '@/lib/shop/vorbestellung';

// /api/shop/warenkorb — der Warenkorb auf onefam.ch (Probeaufbau 20.11.2026).
//
// Der Browser spricht nur mit onefam.ch. Diese Route reicht an die Store API
// des Shops weiter (lib/shop/storeApi.ts) und hält den Cart-Token in einem
// eigenen, für JavaScript unsichtbaren Cookie.
//
//   GET                                   Warenkorb lesen
//   POST {aktion:'hinzu', id, menge}      Variante hinzufügen; beim ersten Teil
//                                         wird das Lieferland vorgewählt. Nur Teile
//                                         einer offenen Vorbestellrunde, sonst 409.
//   POST {aktion:'menge', key, menge}     Menge ändern
//   POST {aktion:'entfernen', key}        Position entfernen
//   POST {aktion:'land', land}            Versandland setzen
//   POST {aktion:'abschluss'}             nach bezahlter Bestellung: Warenkorb vergessen
//   POST {aktion:'abbruch'}               Zahlung abgebrochen: Warenkorb behalten
//
// Eingaben werden hier geprüft und nicht ungesehen an den Shop durchgereicht:
// Die Route ist öffentlich, und alles, was sie annimmt, landet in WooCommerce.

export const dynamic = 'force-dynamic';

async function antworten(ergebnis: { status: number; daten: unknown; token: string | null }) {
  const daten = ergebnis.daten as { items?: unknown; message?: string } | null;
  if (!daten || !('items' in daten)) {
    return NextResponse.json(
      { fehler: daten?.message ?? 'Der Warenkorb ist gerade nicht erreichbar.' },
      { status: ergebnis.status >= 400 ? ergebnis.status : 502 },
    );
  }
  // Die Runde geht mit: Daraus weiss die Seite, ob der Inhalt bestellt werden kann
  // und welcher Liefertermin gilt (lib/shop/vorbestellung.ts).
  const [laender, runde] = await Promise.all([holeLieferlaender(), holeRunde()]);
  const antwort = NextResponse.json(alsWarenkorb(daten, laender, runde, heuteImShop()));
  if (ergebnis.token) {
    antwort.cookies.set(WARENKORB_COOKIE, ergebnis.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: WARENKORB_COOKIE_MAX_AGE,
    });
  }
  return antwort;
}

// Lieferland vorwählen, solange noch niemand eines gesetzt hat (05.12.2026).
//
// Der Shop belegt jeden neuen Warenkorb mit der Schweiz vor; ein Besucher aus
// Deutschland sah deshalb zuerst 19,80 € Versand statt 7,70 €. Regel und
// Begründung: lib/shop/lieferland.ts. Gesetzt wird beim ersten Teil, auf zwei
// Wegen (siehe 'hinzu' unten):
//
//   Frischer Warenkorb — der Besucher hatte noch keinen Token. Das ist der
//   übliche Weg: Produktseite, "In den Warenkorb". Land und Teil gehen in EINER
//   Anfrage an den Shop (storeSammel), der Klick dauert so lang wie vorher.
//
//   Warenkorb mit Token, aber noch unberührt — wer zuerst den leeren Warenkorb
//   geöffnet hat. Ob er unberührt ist, steht erst in einer Antwort des Shops,
//   und die liefert das Hinzufügen ohnehin; danach folgt eine zweite Anfrage
//   (rund 0,6 s, einmal). Nacheinander, nie gleichzeitig: WooCommerce speichert
//   die Sitzung als Ganzes, und zwei gleichzeitige Schreiber könnten sich das
//   Teil im Warenkorb gegenseitig überschreiben.

/** So nimmt die Store API ein Lieferland an: Bundesland mitleeren (lib/shop/storeApi.ts). */
function alsLand(land: string) {
  const adresse = { country: land, state: '' };
  return { shipping_address: adresse, billing_address: adresse };
}

/** Das Land, auf das dieser Warenkorb umzustellen ist — oder null, wenn nichts zu tun ist. */
async function vorzuwaehlen(request: NextRequest, absender: Absender, korb: StoreAntwort): Promise<string | null> {
  const adresse = (korb.daten as { shipping_address?: StoreAdresse } | null)?.shipping_address;
  if (korb.status >= 400 || !istUnberuehrt(adresse)) return null;
  const land = vorgabeLieferland({
    waehrung: absender.waehrung,
    ipLand: request.headers.get(COUNTRY_HEADER),
    sprache: absender.sprache,
    laender: await holeLieferlaender(),
  });
  return land && land !== adresse?.country ? land : null;
}

/**
 * Der zweite Weg: nach dem Hinzufügen umstellen. Scheitert das, bleibt die
 * Antwort des Hinzufügens gültig — das Teil liegt im Warenkorb, nur eben mit dem
 * Land des Shops.
 */
async function mitLieferlandVorgabe(
  request: NextRequest,
  absender: Absender,
  hinzu: StoreAntwort,
): Promise<StoreAntwort> {
  const land = await vorzuwaehlen(request, absender, hinzu);
  if (!land) return hinzu;
  const umgestellt = await store('/cart/update-customer', { ...absender, token: hinzu.token }, alsLand(land)).catch(
    () => null,
  );
  const daten = umgestellt?.daten as object | null | undefined;
  return umgestellt && umgestellt.status < 400 && daten && 'items' in daten ? umgestellt : hinzu;
}

export async function GET(request: NextRequest) {
  // Gesperrt, solange der Shop nicht auf onefam.ch läuft (i18n/routing.ts, SHOP_AUF_ONEFAM).
  if (!SHOP_AUF_ONEFAM) return NextResponse.json({ fehler: 'aus' }, { status: 404 });
  return antworten(await store('/cart', absenderAus(request)));
}

const ganzzahl = (x: unknown, min: number, max: number) =>
  typeof x === 'number' && Number.isInteger(x) && x >= min && x <= max ? x : null;

export async function POST(request: NextRequest) {
  // Gesperrt, solange der Shop nicht auf onefam.ch läuft (i18n/routing.ts, SHOP_AUF_ONEFAM).
  if (!SHOP_AUF_ONEFAM) return NextResponse.json({ fehler: 'aus' }, { status: 404 });
  const eingabe = (await request.json().catch(() => null)) as Record<string, unknown> | null;

  // Rückkehr von zahls.ch — beide ohne Anfrage an den Shop.
  if (eingabe?.aktion === 'abschluss') {
    // Nur wenn die Kasse gerade eine Bestellung angelegt hat (Merker). Der
    // Warenkorb wird vergessen, indem sein Token verfällt; im Shop räumt
    // WooCommerce ihn nach 48 Stunden selbst ab.
    const bestellt = request.cookies.get(BESTELLT_COOKIE)?.value === '1';
    const antwort = NextResponse.json({ geleert: bestellt });
    if (bestellt) {
      antwort.cookies.delete(WARENKORB_COOKIE);
      antwort.cookies.delete(BESTELLT_COOKIE);
    }
    return antwort;
  }
  if (eingabe?.aktion === 'abbruch') {
    const antwort = NextResponse.json({ ok: true });
    antwort.cookies.delete(BESTELLT_COOKIE);
    return antwort;
  }

  const absender = absenderAus(request);

  // KAUFSPERRE (06.12.2026): In den Warenkorb kommt nur, was zu einer offenen
  // Vorbestellrunde gehört. Seit PodOS getrennt ist, steht hinter allem anderen
  // kein Hersteller. Die Regel und ihre Quelle: lib/shop/vorbestellung.ts — die
  // Runde hält der Shop, und er sperrt selbst noch einmal (Snippet "OneFam
  // Vorbestellung"). Diese Prüfung steht davor, damit onefam.ch auch dann nichts
  // annimmt, wenn das Snippet fehlt oder der Shop die Runde nicht nennt.
  // Vor der Anfrage an den Shop: Für ein gesperrtes Teil soll dort keine Sitzung entstehen.
  if (eingabe?.aktion === 'hinzu') {
    const offen = offeneRunde(await holeRunde(), heuteImShop());
    const id = typeof eingabe.id === 'number' ? eingabe.id : null;
    if (!offen || id == null || !offen.varianten.includes(id)) {
      return NextResponse.json({ fehler: 'gesperrt' }, { status: 409 });
    }
  }

  // Ohne Cart-Token verlangt die Store API für jede Änderung einen Nonce und
  // antwortet mit 401 — so geschehen am 20.11.2026 beim ersten Klick auf
  // "In den Warenkorb" in einem frischen Browser (im curl-Test fiel es nicht auf,
  // weil dort zuerst gelesen wurde). Deshalb zuerst einen Token holen: Den gibt
  // jede lesende Anfrage mit.
  // Die Antwort dieser Anfrage ist zugleich der Beleg, dass der Warenkorb frisch
  // ist — 'hinzu' wählt daran das Lieferland vor.
  let frischerKorb: StoreAntwort | null = null;
  if (!absender.token) {
    frischerKorb = await store('/cart', absender);
    absender.token = frischerKorb.token;
  }
  const key = typeof eingabe?.key === 'string' && /^[a-f0-9]{32}$/.test(eingabe.key) ? eingabe.key : null;

  switch (eingabe?.aktion) {
    case 'hinzu': {
      const id = ganzzahl(eingabe.id, 1, 10_000_000);
      const menge = ganzzahl(eingabe.menge, 1, 10);
      if (!id || !menge) break;
      const teil = { id, quantity: menge };
      if (frischerKorb && absender.token) {
        const land = await vorzuwaehlen(request, absender, frischerKorb);
        const beides = land
          ? await storeSammel(absender, [
              { pfad: '/cart/update-customer', koerper: alsLand(land) },
              { pfad: '/cart/add-item', koerper: teil },
            ])
          : null;
        // Die Antwort auf das Hinzufügen zählt — auch wenn sie ein Fehler ist
        // (ausverkauft): Dann ist das Teil NICHT im Warenkorb, und ein zweiter
        // Versuch unten wäre derselbe Fehler noch einmal.
        if (beides) return antworten(beides[1]);
      }
      const hinzu = await store('/cart/add-item', absender, teil);
      return antworten(await mitLieferlandVorgabe(request, absender, hinzu));
    }
    case 'menge': {
      const menge = ganzzahl(eingabe.menge, 1, 10);
      if (!key || !menge) break;
      return antworten(await store('/cart/update-item', absender, { key, quantity: menge }));
    }
    case 'entfernen': {
      if (!key) break;
      return antworten(await store('/cart/remove-item', absender, { key }));
    }
    case 'land': {
      const land = typeof eingabe.land === 'string' ? eingabe.land : '';
      if (!(await holeLieferlaender()).includes(land)) break;
      return antworten(await store('/cart/update-customer', absender, alsLand(land)));
    }
  }
  return NextResponse.json({ fehler: 'Ungültige Eingabe.' }, { status: 400 });
}
