// lib/shop/masstabelle.ts — dreht die Grössentabelle des Shops (25.12.2026).
//
// Der Shop liefert die Tabelle quer: eine Spalte je Grösse, eine Zeile je Mass
// (Snippet 61, <table class="onefam-masse">). Bei Hoodie und Sweater sind das zehn
// Grössen, also elf Spalten. Gemessen am 25.12.2026 auf onefam.ch: Am Computer ist die
// Spalte für die Tabelle 496 px breit, die Tabelle selbst 532 px — "5XL" stand ausserhalb
// und erschien erst beim seitlichen Schieben; am Handy (358 px) fehlten vier Grössen.
// Wer nur hinsieht, hält "4XL" oder "L" für die grösste Grösse.
//
// Deshalb steht die Tabelle auf onefam.ch hochkant: eine Zeile je Grösse, eine Spalte je
// Mass. Vier Spalten passen auf jedes Gerät, und alle Grössen stehen ohne Schieben da.
// Die Zahlen bleiben die des Shops; hier wird nur umgestellt, nichts gerechnet.
//
// Passt das Format einmal nicht (andere Zeilenlänge, kein <thead>), bleibt die Tabelle,
// wie sie kommt — lieber quer als falsch.

const TABELLE = /<table class="onefam-masse">([\s\S]*?)<\/table>/g;

function zellen(zeile: string): string[] {
  return [...zeile.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((z) => z[1].trim());
}

/** Dreht jede <table class="onefam-masse"> im HTML um; alles andere bleibt unverändert. */
export function dreheMasstabelle(html: string): string {
  return html.replace(TABELLE, (ganz: string, innen: string) => {
    const kopf = innen.match(/<thead>\s*<tr>([\s\S]*?)<\/tr>\s*<\/thead>/);
    const rumpf = innen.match(/<tbody>([\s\S]*?)<\/tbody>/);
    if (!kopf || !rumpf) return ganz;
    // Kopf: "Grösse", dann die Grössen. Rumpf: je Zeile der Name des Masses, dann die Werte.
    const [ecke, ...groessen] = zellen(kopf[1]);
    const masse = [...rumpf[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((z) => zellen(z[1]));
    if (groessen.length === 0 || masse.length === 0) return ganz;
    if (masse.some((m) => m.length !== groessen.length + 1)) return ganz;
    const kopfzeile = [ecke, ...masse.map((m) => m[0])].map((z) => `<th scope="col">${z}</th>`).join('');
    const zeilen = groessen
      .map((g, i) => `<tr><th scope="row">${g}</th>${masse.map((m) => `<td>${m[i + 1]}</td>`).join('')}</tr>`)
      .join('');
    return `<table class="onefam-masse"><thead><tr>${kopfzeile}</tr></thead><tbody>${zeilen}</tbody></table>`;
  });
}
