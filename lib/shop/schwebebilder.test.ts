// Prüfungen der freistehenden Bilder. Ausführen:
//   node --experimental-strip-types lib/shop/schwebebilder.test.ts
//
// Zwei Dinge können still auseinanderlaufen, und beides sieht man auf der Seite erst als
// hellen Kasten oder als fehlendes Bild:
//   1. Der Shop hängt an den Dateinamen an (Grösse, Zähler, "-scaled") — trifft stamm() dann noch?
//   2. Die Liste nennt einen Namen, zu dem die Datei in public/shop/schwebend/ fehlt (oder umgekehrt).
import { existsSync, readdirSync } from 'node:fs';
import { FREISTEHENDE_NAMEN, istStickBild, schwebeBild } from './schwebebilder.ts';

let fehler = 0;
function pruefe(ist: unknown, soll: unknown, text: string) {
  const gut = ist === soll;
  console.log(`${gut ? '✓' : '✗'} ${text}${gut ? '' : ` — ist ${String(ist)}, soll ${String(soll)}`}`);
  if (!gut) fehler++;
}

const SHOP = 'https://shop.onefam.ch/wp-content/uploads';

// ── 1. Bilder bis 11.2026 ("_4k"): der Zähler gehört zum Namen ──────────────
pruefe(
  schwebeBild(`${SHOP}/2026/08/OneFam_Albanien_Hoodie_schwarz_Mann_frontal_4k-825x1024.webp`),
  '/shop/schwebend/OneFam_Albanien_Hoodie_schwarz_Mann_frontal_4k.webp',
  '4k, grosse Fassung',
);
pruefe(
  schwebeBild(`${SHOP}/2026/08/OneFam_Albanien_Hoodie_schwarz_Freihaengend_4k-1-300x300.webp`, true),
  '/shop/schwebend/OneFam_Albanien_Hoodie_schwarz_Freihaengend_4k-1_k.webp',
  '4k mit Zähler, kleine Fassung',
);
const ohneZaehler = `${SHOP}/2026/08/OneFam_Albanien_Hoodie_schwarz_Freihaengend_4k-300x300.webp`;
pruefe(schwebeBild(ohneZaehler, true), ohneZaehler, '4k: derselbe Name OHNE Zähler ist ein anderes Bild und bleibt');
const andereFarbe = `${SHOP}/2026/08/OneFam_Albanien_Hoodie_White_Mann_frontal_4k-825x1024.webp`;
pruefe(schwebeBild(andereFarbe), andereFarbe, '4k: Farbe ohne freistehende Fassung bleibt Shop-Bild');

// ── 2. Stick-Bilder: nichts hinter "_Stick" gehört zum Namen ────────────────
const stick = 'OneFam_Albanien_Sweater_EcoHeather_Mann_Stick';
const gross = `/shop/schwebend/${stick}.webp`;
const klein = `/shop/schwebend/${stick}_k.webp`;
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}.webp`), gross, 'Stick, Original');
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}-825x1024.webp`), gross, 'Stick, grosse Fassung');
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}-300x300.webp`, true), klein, 'Stick, kleine Fassung');
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}-scaled.webp`), gross, 'Stick, "-scaled"');
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}-1.webp`), gross, 'Stick, Zähler');
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}-1-825x1024.webp`), gross, 'Stick, Zähler und Grösse');
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}-2-scaled.webp`), gross, 'Stick, Zähler und "-scaled"');
pruefe(schwebeBild(`${SHOP}/2026/12/${stick}-600x745.webp?ver=3`), gross, 'Stick, mit Abfrage dahinter');

// Das Nahbild füllt das Bild mit Stoff und bleibt rechteckig — es darf NIE getauscht werden.
const nah = `${SHOP}/2026/12/OneFam_Albanien_Sweater_EcoHeather_Nah_Stick-819x1024.webp`;
pruefe(schwebeBild(nah), nah, 'Nahbild bleibt Shop-Bild');
pruefe(FREISTEHENDE_NAMEN.filter((n) => n.includes('_Nah_')).length, 0, 'kein Nahbild in der Liste');

// Stick-Bild erkennen (Kachelbild der Länderseite): auch das Nahbild ist eines, ein 4k-Bild nicht.
pruefe(istStickBild(`${SHOP}/2026/12/${stick}-825x1024.webp`), true, 'istStickBild: Modellbild');
pruefe(istStickBild(nah), true, 'istStickBild: Nahbild');
pruefe(istStickBild(andereFarbe), false, 'istStickBild: 4k-Bild nicht');
pruefe(istStickBild(`${SHOP}/2026/07/logo-black-hoodie-red.webp`), false, 'istStickBild: Logo-Bild nicht');
pruefe(istStickBild(''), false, 'istStickBild: leere Adresse nicht');

// ── 3. Liste gegen Dateien ──────────────────────────────────────────────────
const ordner = new URL('../../public/shop/schwebend/', import.meta.url);
const ohneDatei = FREISTEHENDE_NAMEN.filter(
  (n) => !existsSync(new URL(`${n}.webp`, ordner)) || !existsSync(new URL(`${n}_k.webp`, ordner)),
);
pruefe(ohneDatei.join(', '), '', 'jeder Name hat grosse und kleine Datei');
const namen = new Set(FREISTEHENDE_NAMEN);
const ohneEintrag = readdirSync(ordner).filter((d) => !namen.has(d.replace(/(_k)?\.webp$/, '')));
pruefe(ohneEintrag.join(', '), '', 'jede Datei steht in der Liste');
pruefe(FREISTEHENDE_NAMEN.filter((n) => n.endsWith('_Stick')).length, 150, '150 Stick-Bilder');
pruefe(FREISTEHENDE_NAMEN.length, 172, '172 Bilder im Ganzen');

console.log(fehler === 0 ? '\nAlle Prüfungen bestanden.' : `\n${fehler} Prüfung(en) fehlgeschlagen.`);
process.exit(fehler === 0 ? 0 : 1);
