// Aufruf: node --experimental-strip-types lib/shop/bildwache.test.ts
//
// Die Bildwache (lib/shop/bildwache.ts) besteht aus drei Teilen, die dieselben drei Merkmale benutzen:
// das Skript im Seitenkopf, die Regel im Stilblatt und der Baustein ShopBild. Läuft einer davon
// auseinander, sind Bilder entweder wieder als Fehlbild zu sehen oder, schlimmer, geladen und unsichtbar.
// Dieser Test lässt das Skript gegen eine nachgestellte Seite laufen und sieht in den anderen beiden
// Dateien nach. Er ersetzt die Messung im Browser nicht (Kopfkommentar von ShopBild.tsx).
// Seit 25.12.2026 (nachts) dazu: der Weg ohne JavaScript (leerer Inhalt, Datei als Hintergrund), die
// Auswahl der Fassung für den Hintergrund, und dass kein Bild der Seite am Baustein vorbeiläuft.
import { readFileSync, readdirSync } from 'node:fs';
import { BILDWACHE_SKRIPT } from './bildwache.ts';
import { cssAdresse, ersatzAdresse, zielbreite } from './ersatzbild.ts';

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
// Jede Regel für ein Bild des Bausteins gehört zu genau einem der zwei Zustände: Skript läuft / läuft nicht.
const regeln = [...stil.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ wahl: m[1].trim(), inhalt: m[2] }));
const bildRegeln = regeln.filter((r) => r.wahl.includes('img[data-shopbild]'));
pruefe(
  bildRegeln.filter((r) => !/^html(\[data-bildwache\]|:not\(\[data-bildwache\]\)) img\[data-shopbild\]/.test(r.wahl)).map((r) => r.wahl),
  [],
  'globals.css: jede Regel für data-shopbild hängt am Merkmal des Skripts oder an seinem Fehlen',
);
pruefe(
  bildRegeln.filter((r) => /visibility|display|opacity/.test(r.inhalt)).map((r) => r.wahl),
  ['html[data-bildwache] img[data-shopbild]:not([data-da])'],
  'globals.css: versteckt wird nur an einer Stelle, und nur wenn das Skript läuft',
);

// --- Ohne JavaScript: leerer Inhalt, die Datei als Hintergrund ------------------------------------
const ohne = bildRegeln.find((r) => r.wahl === 'html:not([data-bildwache]) img[data-shopbild]');
pruefe(!!ohne, true, 'globals.css: es gibt die Regel für „Skript läuft nicht“');
const leer = /content:\s*url\("data:image\/svg\+xml,([^"]*)"\)/.exec(ohne?.inhalt ?? '')?.[1] ?? '';
pruefe(decodeURIComponent(leer), "<svg xmlns='http://www.w3.org/2000/svg'/>", 'ohne Skript: der Inhalt des Bildes ist ein leeres SVG, das nicht scheitern kann');
pruefe(/width|height|viewBox/i.test(decodeURIComponent(leer)), false, 'das leere SVG hat keine eigenen Masse (sonst nähme der Browser dessen Seitenverhältnis)');
pruefe(/background-image:\s*var\(--bild\)/.test(ohne?.inhalt ?? ''), true, 'ohne Skript: die Datei liegt als Hintergrund darunter, Adresse aus --bild');
pruefe(/background-repeat:\s*no-repeat/.test(ohne?.inhalt ?? '') && /background-origin:\s*content-box/.test(ohne?.inhalt ?? ''), true, 'der Hintergrund wiederholt sich nicht und sitzt im Inhaltsfeld wie das Bild');
pruefe(/background-size:\s*100% 100%/.test(ohne?.inhalt ?? ''), true, 'ohne Klasse füllt der Hintergrund das Feld wie ein Bild ohne object-fit');
const FUELLEN: Record<string, RegExp> = {
  'object-contain': /background-size:\s*contain/,
  'object-cover': /background-size:\s*cover/,
  'object-top': /background-position:\s*50% 0/,
};
for (const [klasse, soll] of Object.entries(FUELLEN)) {
  const r = bildRegeln.find((x) => x.wahl === `html:not([data-bildwache]) img[data-shopbild].${klasse}`);
  pruefe(!!r && soll.test(r.inhalt), true, `globals.css: ${klasse} ist für den Hintergrund übersetzt`);
}
const einblenden = regeln.find((r) => r.wahl === 'html:not([data-bildwache]) [data-reveal]');
pruefe(!!einblenden && /opacity:\s*1\s*!important/.test(einblenden.inhalt) && /transform:\s*none\s*!important/.test(einblenden.inhalt), true, 'globals.css: ohne Skript stehen die Abschnitte von Reveal sichtbar da');
pruefe(/data-reveal=""/.test(lies('../../components/Reveal.tsx')), true, 'Reveal.tsx: trägt das Merkmal data-reveal');

// Der Film der Startseite: ohne Skript sein Standbild als Hintergrund, der Film selbst ausgeblendet.
const film = lies('../../components/HeroVideo.tsx');
pruefe(/<div data-film="" [^>]*'--bild': `url\("\$\{STANDBILD\}"\)`/.test(film) && /poster=\{STANDBILD\}/.test(film), true, 'HeroVideo.tsx: das Feld um den Film trägt das Standbild in --bild, dieselbe Datei wie poster');
const filmFeld = regeln.find((r) => r.wahl === 'html:not([data-bildwache]) [data-film]');
const filmAus = regeln.find((r) => r.wahl === 'html:not([data-bildwache]) [data-film] > video');
pruefe(!!filmFeld && /background:\s*var\(--bild\)[^;]*cover[^;]*no-repeat/.test(filmFeld.inhalt), true, 'globals.css: ohne Skript liegt das Standbild als Hintergrund auf dem Feld');
pruefe(!!filmAus && /display:\s*none/.test(filmAus.inhalt), true, 'globals.css: ohne Skript ist der Film ausgeblendet (der Browser zeichnete sonst eine Bedienleiste)');

// Die Fassung für den Hintergrund (lib/shop/ersatzbild.ts)
pruefe(ersatzAdresse('/shop/schwebend/a.webp'), '/shop/schwebend/a.webp', 'Ersatz: ein Bild ohne srcset behält seine Adresse (kein zweiter Abruf)');
pruefe(ersatzAdresse('/x?w=1920', '/x?w=750 1x, /x?w=1920 2x'), '/x?w=1920', 'Ersatz: bei Fassungen nach Dichte die dichteste');
const NACH_BREITE = [640, 750, 828, 1080, 1200, 1920, 2048, 3840].map((w) => `/x?w=${w} ${w}w`).join(', ');
pruefe(ersatzAdresse('/x?w=3840', NACH_BREITE, '100vw'), '/x?w=1200', 'Ersatz: volle Breite → 1200 (nicht die grösste Fassung mit 3840)');
pruefe(ersatzAdresse('/x?w=3840', NACH_BREITE, '520px'), '/x?w=1080', 'Ersatz: 520px → doppelt für dichte Bildschirme → 1080');
pruefe(ersatzAdresse('/x?w=3840', NACH_BREITE, '(min-width: 768px) 560px, 92vw'), '/x?w=1200', 'Ersatz: der grösste Bedarf zählt, die Bedingung in der Klammer nicht');
pruefe(ersatzAdresse('/x?w=3840', NACH_BREITE, '(max-width: 768px) 80vw, 34vw'), '/x?w=1080', 'Ersatz: 80vw → 960 → 1080');
pruefe(ersatzAdresse('/x?w=3840', NACH_BREITE, '(min-width: 1024px) 16vw, 33vw'), '/x?w=640', 'Ersatz: kleine Kachel → kleinste Fassung, die reicht');
pruefe(ersatzAdresse('/x?w=3840', NACH_BREITE), '/x?w=1200', 'Ersatz: ohne sizes wie volle Breite');
pruefe(ersatzAdresse('/x?w=256', '/x?w=128 128w, /x?w=256 256w', '100vw'), '/x?w=256', 'Ersatz: reicht keine Fassung, die grösste');
pruefe(ersatzAdresse('/x', 'unsinn'), '/x', 'Ersatz: ein unlesbares srcset fällt auf die Adresse zurück');
pruefe(zielbreite('calc(100vw - 2rem)'), 1200, 'Ersatz: eine Angabe, die sich nicht lesen lässt, zählt wie volle Breite');
pruefe(cssAdresse('/_next/image?url=%2Fa.png&w=640&q=75'), 'url("/_next/image?url=%2Fa.png&w=640&q=75")', 'CSS-Wert: eine gewöhnliche Adresse bleibt, wie sie ist');
pruefe(cssAdresse('/a"b\\c'), 'url("/a\\22 b\\5c c")', 'CSS-Wert: Anführungszeichen und Rückstrich sprengen den Wert nicht');

const baustein = lies('../../components/shop/ShopBild.tsx');
pruefe((baustein.match(/data-shopbild=""/g) ?? []).length, 2, 'ShopBild.tsx: beide Bausteine setzen data-shopbild');
pruefe((baustein.match(/style=\{mitErsatz\(style, /g) ?? []).length, 2, 'ShopBild.tsx: beide Bausteine schreiben die Adresse für den Hintergrund ans Bild (--bild)');
pruefe(/'--bild': cssAdresse\(adresse\)/.test(baustein), true, 'ShopBild.tsx: --bild ist ein fertiger CSS-Wert');
pruefe(/style\.visibility|visibility:\s*'hidden'/.test(baustein), false, 'ShopBild.tsx: versteckt nicht selbst (das träfe ohne Skript auch den Hintergrund)');
pruefe(/setAttribute\('data-da', ''\)/.test(baustein), true, 'ShopBild.tsx: setzt data-da selbst (das Skript hört nicht alles)');
pruefe(/el\.complete && el\.naturalWidth > 0/.test(baustein), true, 'ShopBild.tsx: ein schon fertiges Bild wird sofort sichtbar');
pruefe(/addEventListener\('load'/.test(baustein), true, 'ShopBild.tsx: hört am Bild selbst auf „geladen“');

// Seit 31.12.2026 steht <html> in app/geruest.tsx; app/layout.tsx reicht nur durch (Begründung dort).
const layout = lies('../../app/geruest.tsx');
pruefe(/dangerouslySetInnerHTML=\{\{ __html: BILDWACHE_SKRIPT \}\}/.test(layout), true, 'geruest.tsx: schreibt das Skript in die Seite');
pruefe(
  layout.indexOf('BILDWACHE_SKRIPT }}') < layout.indexOf('<NextIntlClientProvider') && layout.indexOf('<body') < layout.indexOf('BILDWACHE_SKRIPT }}'),
  true,
  'geruest.tsx: das Skript steht im <body> vor dem Inhalt, also vor jedem Bild',
);
pruefe(/<html lang=\{HTML_LANG\[locale\]\} suppressHydrationWarning>/.test(layout), true, 'geruest.tsx: <html> duldet das Merkmal des Skripts');
// Das Wurzel-Layout darf die Anfrage nicht lesen: Sonst wird jede Seite bei jedem Aufruf neu gerechnet.
const wurzelLayout = lies('../../app/layout.tsx').replace(/^\s*\/\/.*$/gm, '');
pruefe(/headers\(|cookies\(|getLocale\(/.test(wurzelLayout + layout.replace(/^\s*(\/\/|\*|\/\*).*$/gm, '')), false, 'layout.tsx und geruest.tsx: lesen die Anfrage nicht (Seiten bleiben vorgebaut)');
// Die 404-Seite der Wurzel reist als Rückfall mit JEDER Seite mit. Gibt sie den deutschen Textsatz an den Browser,
// trägt ihn jede englische, französische und spanische Seite zusätzlich (31.12.2026: 26 536 Zeichen je Seite).
pruefe(/<Geruest locale=\{SPRACHE_OHNE_PRAEFIX\} ohneTexte>/.test(lies('../../app/not-found.tsx')), true, 'not-found.tsx der Wurzel: gibt keine Texte an den Browser');

// --- Kein Bild läuft am Baustein vorbei ----------------------------------------------------------
// Geparkte Bausteine bleiben, wie sie sind (CLAUDE.md, „Aktueller Stand“): die Karte des Votings.
const GEPARKT = ['components/VotingDesignMap.tsx'];
const wurzel = new URL('../../', import.meta.url);
function tsxDateien(ordner: string): string[] {
  return readdirSync(new URL(ordner + '/', wurzel), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? tsxDateien(`${ordner}/${e.name}`) : e.name.endsWith('.tsx') ? [`${ordner}/${e.name}`] : [],
  );
}
const dateien = [...tsxDateien('app'), ...tsxDateien('components')];
const inhalt = new Map(dateien.map((d) => [d, readFileSync(new URL(d, wurzel), 'utf8')]));
const vorbei = dateien.filter((d) => d !== 'components/shop/ShopBild.tsx' && !GEPARKT.includes(d) && /from 'next\/image'|<img[\s>]|<picture[\s>]/.test(inhalt.get(d) ?? ''));
pruefe(vorbei, [], 'kein <img>, <picture> und kein next/image ausserhalb von ShopBild.tsx (geparkte Bausteine ausgenommen)');
pruefe(dateien.filter((d) => /<video[\s>]/.test(inhalt.get(d) ?? '')), ['components/HeroVideo.tsx'], 'der einzige Film der Seite steht in HeroVideo.tsx (ein weiterer bräuchte dasselbe Feld mit data-film)');
// Die Wortmarke: Ihre Angaben width/height treffen das Seitenverhältnis der Datei (1312 × 273) nur fast. Ohne JavaScript
// zählt allein die Angabe am Bild, deshalb steht das genaue Verhältnis als Klasse daran, an jeder Stelle.
const wortmarken = dateien.flatMap((d) => (inhalt.get(d) ?? '').match(/<ShopBild[^>]*src="\/assets\/logo-white\.png"[^>]*>/g) ?? []);
pruefe(wortmarken.length, 5, 'die Wortmarke steht an fünf Stellen (Kopfzeile, Handymenü, Fusszeile, Lockup, Kassenkopf)');
pruefe(wortmarken.filter((w) => !/className="[^"]*aspect-\[1312\/273\]/.test(w)), [], 'jede Wortmarke trägt das Seitenverhältnis der Datei (aspect-[1312/273])');
pruefe(dateien.length > 60, true, `der Test hat die Dateien gefunden (${dateien.length} .tsx in app/ und components/)`);

// Jede Stelle, an der der Baustein steht: ihre Klassen und Angaben.
const stellen = dateien.flatMap((d) => [...(inhalt.get(d) ?? '').matchAll(/<(ShopBild|ShopBildSchlicht)\b[\s\S]*?\/>/g)].map((m) => ({ datei: d, text: m[0] })));
pruefe(stellen.length >= 24, true, `der Test hat die Stellen gefunden (${stellen.length} mal ShopBild oder ShopBildSchlicht)`);
const fremdeKlassen = stellen.flatMap((s) => (s.text.match(/[\w:[\]/.-]*object-[\w[\]/.%-]+/g) ?? []).filter((k) => !(k in FUELLEN)).map((k) => `${s.datei}: ${k}`));
pruefe(fremdeKlassen, [], 'jede object-Klasse an einem Bild ist für den Hintergrund übersetzt (sonst sitzt das Bild ohne JavaScript anders)');
const ohneMasse = stellen.filter((s) => /\b(w-auto|h-auto)\b/.test(s.text) && !(/\bwidth=\{/.test(s.text) && /\bheight=\{/.test(s.text))).map((s) => s.datei);
pruefe(ohneMasse, [], 'ein Bild mit freier Breite oder Höhe trägt width und height (ohne JavaScript gibt es sonst kein Seitenverhältnis)');
const mitGrund = stellen.filter((s) => /className=[^>]*\bbg-/.test(s.text)).map((s) => s.datei);
pruefe(mitGrund, [], 'kein Bild trägt einen eigenen Hintergrund (er wäre versteckt oder läge unter der Datei)');

// Die Länderwand (26.12.2026): Eine ausgeblendete Kachel trägt kein Bild. Ohne JavaScript beachtet der Browser
// loading="lazy" nicht und holte sonst alle 246 Kacheln auf einmal (12,3 MB, 259 Abrufe); dabei riss die Verbindung
// zu Vercel in 6 von 23 Aufrufen ab, und ohne JavaScript holt niemand ein Bild neu (Kopfkommentar LaenderWand.tsx).
const wand = lies('../../components/shop/LaenderWand.tsx');
const kachel = /const versteckt = eingeklappt && i >= ZEIGEN;[\s\S]*?<li key=\{l\.id\} className=\{versteckt \? 'hidden' : undefined\}>[\s\S]*?<\/li>/.exec(wand)?.[0] ?? '';
pruefe(kachel !== '', true, 'LaenderWand.tsx: die Kachel der Wand kennt „versteckt“ und ist dann ausgeblendet');
pruefe(/\{!versteckt && \(\s*<ShopBild\b/.test(kachel), true, 'LaenderWand.tsx: das Bild einer Kachel steht nur da, wenn sie nicht ausgeblendet ist');
pruefe((kachel.match(/<ShopBild\b/g) ?? []).length, 1, 'LaenderWand.tsx: die Kachel hat genau dieses eine Bild (kein zweites an der Bedingung vorbei)');
pruefe(/\{\.\.\.\(l\.seite \? \{ href: kategoriePfad\(locale, l\.id\) \}/.test(kachel), true, 'LaenderWand.tsx: der Link auf die Seite des Landes steht in jeder Kachel, auch in der ausgeblendeten');

// Der goldene Rahmen des gewählten Bildchens (31.12.2026): Er liegt ausserhalb des Bildchens, und eine rollbare Zeile
// schneidet ab, was über ihre Innenkante ragt, auch nach oben. Ohne Innenrand war der Rahmen oben bei jedem Bildchen
// abgeschnitten und beim ersten auch links. Gilt für jede rollbare Zeile der Bausteine, in der ein Rahmen (ring-) steht.
for (const datei of readdirSync(new URL('../../components/shop/', import.meta.url)).filter((d) => d.endsWith('.tsx'))) {
  const quelle = lies(`../../components/shop/${datei}`);
  for (const zeile of quelle.matchAll(/<(?:div|ul) className="([^"]*\boverflow-x-auto\b[^"]*)">([\s\S]*?)<\/(?:div|ul)>/g)) {
    const breite = Math.max(0, ...[...zeile[2].matchAll(/'[^']*\bring-(\d)\b[^']*'/g)].map((r) => Number(r[1]) + (/\bring-offset-(\d)\b/.exec(r[0]) ? Number(/\bring-offset-(\d)\b/.exec(r[0])![1]) : 0)));
    if (!breite) continue;
    // p-1 sind 4 px ringsum. Reicht das für den Rahmen samt Abstand?
    const rand = /(?:^|\s)p-(\d)(?:\s|$)/.exec(zeile[1]);
    pruefe(!!rand && Number(rand[1]) * 4 >= breite, true, `${datei}: die rollbare Zeile lässt dem Rahmen (${breite} px) ringsum Platz`);
  }
}

// Die Galerie der Produktseite am Computer (31.12.2026): Das grosse Bild ist nie höher als das Fenster, die kleinen
// Bilder stehen senkrecht links daneben. Vorher ragte das Bild auf einem Laptop 216 px unter den Fensterrand, und die
// kleinen Bilder standen dort, wo sie niemand sah (Kommentar in ProduktAnsicht.tsx).
{
  const ansicht = lies('../../components/shop/ProduktAnsicht.tsx');
  const gross = /<div className="([^"]*\baspect-\[4\/5\][^"]*)">\s*\{bild && \(/.exec(ansicht)?.[1] ?? '';
  pruefe(/lg:w-\[min\(100%,max\(20rem,calc\(\(100vh_-_9rem\)_\*_0\.8\)\)\)\]/.test(gross), true, 'ProduktAnsicht.tsx: das grosse Bild ist am Computer höchstens so breit, dass seine Höhe ins Fenster passt');
  pruefe(/\bmax-h-|\bh-\[/.test(gross), false, 'ProduktAnsicht.tsx: das grosse Bild hat keine feste oder Höchst-Höhe (es verlöre das Format 4:5)');
  const zeile = /<div className="([^"]*\boverflow-x-auto\b[^"]*)">\s*\{bilder\.map/.exec(ansicht)?.[1] ?? '';
  pruefe(/\blg:flex-col\b/.test(zeile) && /\blg:col-start-1\b/.test(zeile), true, 'ProduktAnsicht.tsx: die kleinen Bilder stehen am Computer senkrecht in der ersten Spalte');
}

if (fehler) {
  console.log(`\n${fehler} Prüfung(en) fehlgeschlagen.`);
  process.exit(1);
}
console.log('\nAlle Prüfungen bestanden.');
