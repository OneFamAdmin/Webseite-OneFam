// Aufruf: node --experimental-strip-types lib/shop/masstabelle.test.ts
import { dreheMasstabelle } from './masstabelle.ts';

let fehler = 0;
function pruefe(ist: unknown, soll: unknown, name: string) {
  const gut = JSON.stringify(ist) === JSON.stringify(soll);
  console.log(`${gut ? '✓' : '✗'} ${name}${gut ? '' : ` — ist ${JSON.stringify(ist)}, soll ${JSON.stringify(soll)}`}`);
  if (!gut) fehler++;
}

// So liefert der Shop die Tabelle des Hoodies (Snippet 61, am 25.12.2026 abgerufen).
const HOODIE =
  '<h3 class="onefam-masse-titel">Grössentabelle</h3><table class="onefam-masse"><thead><tr><th scope="col">Grösse</th><th scope="col">XXS</th><th scope="col">XS</th><th scope="col">S</th><th scope="col">M</th><th scope="col">L</th><th scope="col">XL</th><th scope="col">2XL</th><th scope="col">3XL</th><th scope="col">4XL</th><th scope="col">5XL</th></tr></thead><tbody><tr><th scope="row">Halbe Brustweite</th><td>51</td><td>53</td><td>55</td><td>59</td><td>62</td><td>65</td><td>69</td><td>73</td><td>78</td><td>83</td></tr><tr><th scope="row">Rückenlänge</th><td>64</td><td>67</td><td>71</td><td>74</td><td>76</td><td>78</td><td>80</td><td>82</td><td>84</td><td>85</td></tr><tr><th scope="row">Ärmellänge</th><td>58,5</td><td>60,5</td><td>64,5</td><td>66,5</td><td>68,5</td><td>69</td><td>69,5</td><td>69,5</td><td>69,5</td><td>69,5</td></tr></tbody></table><p class="onefam-masse-quelle">Alle Masse in Zentimetern.</p>';

const gedreht = dreheMasstabelle(HOODIE);
const zeilen = [...gedreht.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((z) =>
  [...z[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1]),
);
pruefe(zeilen.length, 11, 'elf Zeilen: Kopf und zehn Grössen');
pruefe(zeilen[0], ['Grösse', 'Halbe Brustweite', 'Rückenlänge', 'Ärmellänge'], 'Kopfzeile: Grösse und die drei Masse');
pruefe(zeilen[1], ['XXS', '51', '64', '58,5'], 'erste Grösse');
pruefe(zeilen[4], ['M', '59', '74', '66,5'], 'M');
pruefe(zeilen[10], ['5XL', '83', '85', '69,5'], 'letzte Grösse: 5XL steht da');
pruefe(zeilen.every((z) => z.length === 4), true, 'jede Zeile hat vier Zellen');
pruefe(gedreht.startsWith('<h3 class="onefam-masse-titel">Grössentabelle</h3><table class="onefam-masse"><thead>'), true, 'Text davor bleibt');
pruefe(gedreht.endsWith('</table><p class="onefam-masse-quelle">Alle Masse in Zentimetern.</p>'), true, 'Text danach bleibt');
pruefe((gedreht.match(/scope="row"/g) ?? []).length, 10, 'zehn Zeilenköpfe');
// Jede Zahl des Shops steht noch da, keine mehr und keine weniger.
const zahlen = (s: string) => [...s.matchAll(/<td>([^<]*)<\/td>/g)].map((z) => z[1]).sort();
pruefe(zahlen(gedreht), zahlen(HOODIE), 'dieselben 30 Zahlen wie im Shop');

// Was nicht passt, bleibt unberührt.
pruefe(dreheMasstabelle('<p>ohne Tabelle</p>'), '<p>ohne Tabelle</p>', 'HTML ohne Tabelle bleibt');
const schief = '<table class="onefam-masse"><thead><tr><th>Grösse</th><th>S</th><th>M</th></tr></thead><tbody><tr><th>Breite</th><td>1</td></tr></tbody></table>';
pruefe(dreheMasstabelle(schief), schief, 'ungleiche Zeilenlänge: Tabelle bleibt, wie sie kommt');
const ohneKopf = '<table class="onefam-masse"><tbody><tr><th>Breite</th><td>1</td></tr></tbody></table>';
pruefe(dreheMasstabelle(ohneKopf), ohneKopf, 'ohne <thead>: Tabelle bleibt');
const andere = '<table class="sonst"><thead><tr><th>a</th><th>b</th></tr></thead><tbody><tr><th>c</th><td>1</td></tr></tbody></table>';
pruefe(dreheMasstabelle(andere), andere, 'andere Tabellen bleiben');

if (fehler) {
  console.log(`\n${fehler} Prüfung(en) fehlgeschlagen.`);
  process.exit(1);
}
console.log('\nAlle Prüfungen bestanden.');
