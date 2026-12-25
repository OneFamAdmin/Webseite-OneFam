// Aufruf: node --experimental-strip-types lib/shop/bildwache.test.ts
//
// Die Bildwache (lib/shop/bildwache.ts) besteht aus drei Teilen, die dieselben drei Merkmale benutzen:
// das Skript im Seitenkopf, die Regel im Stilblatt und der Baustein ShopBild. Läuft einer davon
// auseinander, sind Bilder entweder wieder als Fehlbild zu sehen oder, schlimmer, geladen und unsichtbar.
// Dieser Test lässt das Skript gegen eine nachgestellte Seite laufen und sieht in den anderen beiden
// Dateien nach. Er ersetzt die Messung im Browser nicht (Kopfkommentar von ShopBild.tsx).
import { readFileSync } from 'node:fs';
import { BILDWACHE_SKRIPT } from './bildwache.ts';

let fehler = 0;
function pruefe(ist: unknown, soll: unknown, name: string) {
  const gut = JSON.stringify(ist) === JSON.stringify(soll);
  console.log(`${gut ? '✓' : '✗'} ${name}${gut ? '' : ` — ist ${JSON.stringify(ist)}, soll ${JSON.stringify(soll)}`}`);
  if (!gut) fehler++;
}

// --- Das Skript gegen eine nachgestellte Seite ---------------------------------------------------
type Hoerer = { art: string; fn: (e: { target: unknown }) => void; einfangen: unknown };
type Bild = ReturnType<typeof element>;
function seite() {
  const ablauf: string[] = [];
  const hoerer: Hoerer[] = [];
  const html = new Map<string, string>();
  // Was der Browser vor dem nächsten gezeichneten Bild rufen soll, und die Bilder der Seite.
  const vorDemZeichnen: (() => void)[] = [];
  const bilder: Bild[] = [];
  const zustand = { readyState: 'loading', gesucht: [] as string[] };
  const document = {
    get readyState() {
      return zustand.readyState;
    },
    querySelectorAll(wahl: string) {
      zustand.gesucht.push(wahl);
      return bilder.filter((b) => b.tagName === 'IMG' && b.hasAttribute('data-shopbild') && !b.hasAttribute('data-da'));
    },
    addEventListener(art: string, fn: Hoerer['fn'], einfangen: unknown) {
      ablauf.push('hoerer');
      hoerer.push({ art, fn, einfangen });
    },
    documentElement: {
      setAttribute(name: string, wert: string) {
        ablauf.push('merkmal');
        html.set(name, wert);
      },
    },
  };
  const requestAnimationFrame = (fn: () => void) => void vorDemZeichnen.push(fn);
  // Ein gezeichnetes Bild: alles rufen, was bis jetzt angemeldet ist.
  const zeichne = () => vorDemZeichnen.splice(0).forEach((fn) => fn());
  return { document, requestAnimationFrame, zeichne, vorDemZeichnen, bilder, zustand, ablauf, hoerer, html };
}
const starte = (s: ReturnType<typeof seite>, jetzt: { ms: number }) =>
  new Function('document', 'requestAnimationFrame', 'Date', BILDWACHE_SKRIPT)(s.document, s.requestAnimationFrame, { now: () => jetzt.ms });
function element(tagName: string, merkmale: string[], fertig = false, breite = 0) {
  const m = new Map<string, string>(merkmale.map((n) => [n, '']));
  return {
    tagName,
    complete: fertig,
    naturalWidth: breite,
    hasAttribute: (n: string) => m.has(n),
    setAttribute: (n: string, w: string) => void m.set(n, w),
    merkmale: m,
  };
}

const s = seite();
const uhr = { ms: 1000 };
starte(s, uhr);
pruefe(s.hoerer.length, 1, 'das Skript hängt genau einen Hörer an');
pruefe(s.hoerer[0]?.art, 'load', 'der Hörer hört auf „geladen“');
pruefe(s.hoerer[0]?.einfangen, true, 'in der Einfangphase: „geladen“ steigt an Bildern nicht auf');
pruefe([...s.html.keys()], ['data-bildwache'], 'an <html> steht data-bildwache');
pruefe(s.ablauf, ['hoerer', 'merkmal'], 'erst der Hörer, dann das Merkmal: nie versteckt, ohne dass jemand sichtbar macht');

const bild = element('IMG', ['data-shopbild']);
s.hoerer[0].fn({ target: bild });
pruefe(bild.merkmale.has('data-da'), true, 'ein geladenes Bild des Shops bekommt data-da');
const fremd = element('IMG', []);
s.hoerer[0].fn({ target: fremd });
pruefe(fremd.merkmale.has('data-da'), false, 'ein Bild ohne data-shopbild bleibt unberührt');
const anderes = element('IFRAME', ['data-shopbild']);
s.hoerer[0].fn({ target: anderes });
pruefe(anderes.merkmale.has('data-da'), false, 'nur <img>, nichts anderes, das „geladen“ meldet');
let geworfen = false;
try {
  s.hoerer[0].fn({ target: null });
} catch {
  geworfen = true;
}
pruefe(geworfen, false, '„geladen“ ohne Ziel wirft nicht');

// Scheitert das Skript, darf nichts versteckt werden: kein Merkmal an <html>, kein Fehler nach aussen.
const kaputt = seite();
kaputt.document.addEventListener = () => {
  throw new Error('kein addEventListener');
};
let nachAussen = false;
try {
  starte(kaputt, { ms: 0 });
} catch {
  nachAussen = true;
}
pruefe(nachAussen, false, 'ein Fehler im Skript dringt nicht nach aussen');
pruefe(kaputt.html.size, 0, 'und setzt kein Merkmal an <html>: die Bilder bleiben sichtbar');

// Der Blick vor jedem gezeichneten Bild: sichtbar ohne das Ereignis abzuwarten, aber kein Dauerläufer.
pruefe(s.vorDemZeichnen.length, 1, 'der Blick ist für das nächste gezeichnete Bild angemeldet');
const laedt = element('IMG', ['data-shopbild'], false, 0);
const fertig = element('IMG', ['data-shopbild'], true, 1600);
const gescheitert = element('IMG', ['data-shopbild'], true, 0);
s.bilder.push(laedt, fertig, gescheitert);
s.zeichne();
pruefe(s.zustand.gesucht[0], 'img[data-shopbild]:not([data-da])', 'der Blick sucht nur Bilder des Shops, die noch unsichtbar sind');
pruefe(fertig.merkmale.has('data-da'), true, 'Blick: ein fertiges Bild wird sichtbar, ohne dass „geladen“ gefeuert hat');
pruefe(laedt.merkmale.has('data-da'), false, 'Blick: ein Bild, das noch lädt, bleibt unsichtbar');
pruefe(gescheitert.merkmale.has('data-da'), false, 'Blick: ein gescheitertes Bild (fertig, aber ohne Breite) bleibt unsichtbar');
pruefe(s.vorDemZeichnen.length, 1, 'solange die Seite lädt, meldet sich der Blick wieder an');
uhr.ms = 60000;
s.zeichne();
pruefe(s.vorDemZeichnen.length, 1, 'auch nach einer Minute Laden noch (langsames Netz)');
s.zustand.readyState = 'complete';
laedt.complete = true;
laedt.naturalWidth = 800;
s.zeichne();
pruefe(laedt.merkmale.has('data-da'), true, 'Blick: das Bild wird sichtbar, sobald es fertig ist');
pruefe(s.vorDemZeichnen.length, 1, 'ist die Seite fertig geladen, läuft der Blick noch weiter');
uhr.ms = 60000 + 2999;
s.zeichne();
pruefe(s.vorDemZeichnen.length, 1, 'knapp drei Sekunden danach: läuft noch');
uhr.ms = 60000 + 3000;
s.zeichne();
pruefe(s.vorDemZeichnen.length, 0, 'drei Sekunden nach dem Laden hört der Blick auf (kein Dauerläufer)');

pruefe(/<\/script|<!--/i.test(BILDWACHE_SKRIPT), false, 'das Skript enthält nichts, was den <script>-Block beenden könnte');
pruefe(/=>|\blet\b|\bconst\b|`|\?\./.test(BILDWACHE_SKRIPT), false, 'das Skript kommt ohne neue Sprachmittel aus (alte Handys)');

// --- Die beiden anderen Teile tragen dieselben Namen ---------------------------------------------
const lies = (pfad: string) => readFileSync(new URL(pfad, import.meta.url), 'utf8');
const stil = lies('../../app/globals.css');
pruefe(
  /html\[data-bildwache\]\s+img\[data-shopbild\]:not\(\[data-da\]\)\s*\{\s*visibility:\s*hidden;\s*\}/.test(stil),
  true,
  'globals.css: unsichtbar nur unter html[data-bildwache], nur mit data-shopbild, nur ohne data-da',
);
pruefe(
  (stil.match(/img\[data-shopbild\]/g) ?? []).length,
  1,
  'globals.css: genau eine Regel für data-shopbild (keine zweite, die ohne das Merkmal des Skripts versteckt)',
);

const baustein = lies('../../components/shop/ShopBild.tsx');
pruefe((baustein.match(/data-shopbild=""/g) ?? []).length, 2, 'ShopBild.tsx: beide Bausteine setzen data-shopbild');
pruefe(/setAttribute\('data-da', ''\)/.test(baustein), true, 'ShopBild.tsx: setzt data-da selbst (das Skript hört nicht alles)');
pruefe(/el\.complete && el\.naturalWidth > 0/.test(baustein), true, 'ShopBild.tsx: ein schon fertiges Bild wird sofort sichtbar');
pruefe(/addEventListener\('load'/.test(baustein), true, 'ShopBild.tsx: hört am Bild selbst auf „geladen“');

const layout = lies('../../app/layout.tsx');
pruefe(/dangerouslySetInnerHTML=\{\{ __html: BILDWACHE_SKRIPT \}\}/.test(layout), true, 'layout.tsx: schreibt das Skript in die Seite');
pruefe(
  layout.indexOf('BILDWACHE_SKRIPT }}') < layout.indexOf('<NextIntlClientProvider') && layout.indexOf('<body') < layout.indexOf('BILDWACHE_SKRIPT }}'),
  true,
  'layout.tsx: das Skript steht im <body> vor dem Inhalt, also vor jedem Bild',
);
pruefe(/<html lang=\{htmlSprache\} suppressHydrationWarning>/.test(layout), true, 'layout.tsx: <html> duldet das Merkmal des Skripts');

if (fehler) {
  console.log(`\n${fehler} Prüfung(en) fehlgeschlagen.`);
  process.exit(1);
}
console.log('\nAlle Prüfungen bestanden.');
