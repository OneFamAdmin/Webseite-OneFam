// Ein lesender Abruf beim Shop (shop.onefam.ch): gebremst, mit Zeitgrenze, mit Wiederholung.
// Seit 31.12.2026. NUR serverseitig, nur für GET und HEAD (Katalog, Runde, Kassendaten).
// Warenkorb und Kasse schreiben und laufen über lib/shop/storeApi.ts.
//
// Drei Dinge, jedes aus einem Befund vom 31.12.2026:
//
// 1. BREMSE. Höchstens GLEICHZEITIG Abrufe auf einmal je Prozess, der Rest wartet. Beim ersten
//    Bau, der die Seiten wirklich vorbaute, gingen mehrere hundert Abrufe auf einmal an den
//    Shop, und er antwortete mit 503 („Kategorie andorra: 503“, „Kassendaten: 503“); der Bau
//    brach ab. Die Länderübersicht allein holt 36 Kategorien auf einen Schlag.
//
// 2. ZEITGRENZE. Bis dahin hatte kein Abruf eine: Hing der Shop, hing die Seite, bis Vercel
//    die Funktion beendete. Jetzt gilt der Abruf nach ZEITGRENZE_MS als gescheitert.
//    Die Grenze läuft NEBEN dem Abruf her (Promise.race) und wird ihm beim ersten Versuch nicht
//    als `signal` mitgegeben: React legt gleiche Abrufe eines Seitenaufbaus zusammen
//    (generateMetadata und die Seite holen dasselbe Produkt), aber nur, wenn kein `signal`
//    dabei ist. Mit `signal` ginge jeder dieser Abrufe doppelt an den Shop.
//
// 3. WIEDERHOLUNG. Bei 429, 502, 503, 504 oder ohne Antwort: bis zu zwei weitere Versuche
//    nach kurzer Pause. Die Wiederholungen tragen ein `signal`, und zwar mit Absicht: Ohne
//    gäbe React noch einmal die gemerkte, gescheiterte Antwort des ersten Versuchs zurück.
//
// Der Zwischenspeicher von Next.js (`next: { revalidate }`) bleibt unberührt; er merkt sich
// nur Antworten mit Status 200.

const GLEICHZEITIG = 4;
const ZEITGRENZE_MS = 10_000;
const PAUSEN_MS = [400, 1500];
const NOCHMAL = new Set([429, 502, 503, 504]);

let laufend = 0;
const wartend: (() => void)[] = [];

async function mitPlatz<T>(tun: () => Promise<T>): Promise<T> {
  // Ist kein Platz frei, wartet der Abruf; wer fertig ist, gibt seinen Platz direkt weiter.
  if (laufend >= GLEICHZEITIG) await new Promise<void>((weiter) => wartend.push(weiter));
  else laufend++;
  try {
    return await tun();
  } finally {
    const naechster = wartend.shift();
    if (naechster) naechster();
    else laufend--;
  }
}

function mitZeitgrenze<T>(versprechen: Promise<T>, adresse: string): Promise<T> {
  let uhr: ReturnType<typeof setTimeout> | undefined;
  const grenze = new Promise<never>((_, ablehnen) => {
    uhr = setTimeout(() => ablehnen(new Error(`Shop antwortet nicht (${ZEITGRENZE_MS} ms): ${adresse}`)), ZEITGRENZE_MS);
  });
  return Promise.race([versprechen, grenze]).finally(() => clearTimeout(uhr));
}

const warte = (ms: number) => new Promise<void>((weiter) => setTimeout(weiter, ms));

type Angaben = Omit<RequestInit, 'signal' | 'body' | 'method'> & { method?: 'GET' | 'HEAD' };

/**
 * Wie fetch(), für lesende Abrufe beim Shop. Gibt die Antwort zurück, auch wenn sie nach
 * allen Versuchen kein Erfolg ist (der Aufrufer prüft `ok` und `status` wie bisher), und
 * wirft, wenn bis zuletzt keine Antwort kam.
 */
export async function holeVomShop(adresse: string, angaben: Angaben = {}): Promise<Response> {
  return mitPlatz(async () => {
    let letzterFehler: unknown = null;
    for (let versuch = 0; versuch <= PAUSEN_MS.length; versuch++) {
      if (versuch > 0) await warte(PAUSEN_MS[versuch - 1]);
      try {
        const antwort =
          versuch === 0
            ? await mitZeitgrenze(fetch(adresse, angaben), adresse)
            : await fetch(adresse, { ...angaben, signal: AbortSignal.timeout(ZEITGRENZE_MS) });
        if (!NOCHMAL.has(antwort.status) || versuch === PAUSEN_MS.length) return antwort;
      } catch (fehler) {
        letzterFehler = fehler;
      }
    }
    throw letzterFehler instanceof Error ? letzterFehler : new Error(`Shop nicht erreichbar: ${adresse}`);
  });
}
