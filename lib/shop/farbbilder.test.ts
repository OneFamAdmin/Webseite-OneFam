// Prüfungen der Farbzuordnung der Galerie. Ausführen:
//   node --experimental-strip-types lib/shop/farbbilder.test.ts
//
// Drei Gestalten, die der Katalog des Shops liefert — jede mit dem, was die Seite zeigen soll.
import { bilderJeFarbe } from './farbbilder.ts';

let fehler = 0;
function pruefe(ist: unknown, soll: unknown, text: string) {
  const a = JSON.stringify(ist);
  const b = JSON.stringify(soll);
  console.log(`${a === b ? '✓' : '✗'} ${text}${a === b ? '' : ` — ist ${a}, soll ${b}`}`);
  if (a !== b) fehler++;
}
const U = 'https://shop.onefam.ch/wp-content/uploads/';
const ids = (liste: { id: number }[] | undefined) => (liste ?? []).map((b) => b.id);

// ── 1. Druck (Hoodie): je Farbe freihängend, dann Modelle; Schwarz heisst "schwarz" ──
{
  const bilder = [
    { id: 1, voll: `${U}OneFam_Albanien_Hoodie_schwarz_Freihaengend_4k-1.webp` },
    { id: 2, voll: `${U}OneFam_Albanien_Hoodie_schwarz_Frau_frontal_4k.webp` },
    { id: 3, voll: `${U}OneFam_Albanien_Hoodie_HeatherGrey_Freihaengend_4k-1.webp` },
    { id: 4, voll: `${U}OneFam_Albanien_Hoodie_HeatherGrey_Frau_frontal_4k.webp` },
    { id: 5, voll: `${U}OneFam_Albanien_Hoodie_EcoHeather_Freihaengend_4k-1.webp` },
  ];
  const varianten = [
    { farbe: 'Black', bild: 1 },
    { farbe: 'Heather Grey', bild: 3 },
    { farbe: 'Eco Heather', bild: 5 },
  ];
  const f = bilderJeFarbe(['Black', 'Heather Grey', 'Eco Heather'], bilder, varianten);
  pruefe(ids(f.get('Black')?.bilder), [1, 2], 'Druck: Schwarz findet "schwarz" im Dateinamen');
  pruefe(ids(f.get('Heather Grey')?.bilder), [3, 4], 'Druck: Heather Grey ohne die Bilder von Eco Heather');
  pruefe(ids(f.get('Eco Heather')?.bilder), [5], 'Druck: Eco Heather');
  pruefe(f.get('Black')?.muster?.id, 1, 'Druck: Musterbild ist das freihängende Teil');
}

// ── 2. Stick (Sweater): Modell, Modell, Nahbild, freihängend; Schwarz heisst "Black" ──
{
  const bilder = [
    { id: 11, voll: `${U}OneFam_Albanien_Sweater_EcoHeather_Mann_Stick.webp` },
    { id: 12, voll: `${U}OneFam_Albanien_Sweater_EcoHeather_Frau_Stick.webp` },
    { id: 13, voll: `${U}OneFam_Albanien_Sweater_EcoHeather_Nah_Stick.webp` },
    { id: 14, voll: `${U}OneFam_Albanien_Sweater_EcoHeather_Freihaengend_Stick.webp` },
    { id: 21, voll: `${U}OneFam_Albanien_Sweater_Black_Mann_Stick-scaled.webp` },
    { id: 22, voll: `${U}OneFam_Albanien_Sweater_Black_Frau_Stick-scaled.webp` },
    { id: 23, voll: `${U}OneFam_Albanien_Sweater_Black_Nah_Stick.webp` },
    { id: 24, voll: `${U}OneFam_Albanien_Sweater_Black_Freihaengend_Stick-scaled.webp` },
  ];
  const varianten = [
    { farbe: 'Eco Heather', bild: 14 },
    { farbe: 'Eco Heather', bild: 14 },
    { farbe: 'Black', bild: 24 },
  ];
  const f = bilderJeFarbe(['Black', 'Eco Heather'], bilder, varianten);
  pruefe(ids(f.get('Eco Heather')?.bilder), [11, 12, 13, 14], 'Stick: Reihenfolge der Galerie, freihängend zuletzt');
  pruefe(ids(f.get('Black')?.bilder), [21, 22, 23, 24], 'Stick: Schwarz findet "Black" im Dateinamen');
  pruefe(f.get('Eco Heather')?.muster?.id, 14, 'Stick: Musterbild ist das freihängende Teil, nicht das erste Bild');
  pruefe(f.get('Black')?.muster?.id, 24, 'Stick: Musterbild Schwarz');
  pruefe(ids(f.get('Eco Heather')?.eigene), [11, 12, 13, 14], 'Stick: das Produktbild (11) gehört zu Eco Heather');
}

// ── 2b. Neue Hoodie-Bilder (23.12.2026): Namen ohne "_4k" und ohne "_Stick"; Schwarz heisst "Black" ──
{
  const bilder = [
    { id: 51, voll: `${U}OneFam_Andorra_Hoodie_BrightBlue_Mann.webp` },
    { id: 52, voll: `${U}OneFam_Andorra_Hoodie_BrightBlue_Frau.webp` },
    { id: 53, voll: `${U}OneFam_Andorra_Hoodie_BrightBlue_Nah.webp` },
    { id: 54, voll: `${U}OneFam_Andorra_Hoodie_BrightBlue_Freihaengend.webp` },
    { id: 61, voll: `${U}OneFam_Andorra_Hoodie_Black_Mann-scaled.webp` },
    { id: 62, voll: `${U}OneFam_Andorra_Hoodie_Black_Frau-scaled.webp` },
    { id: 63, voll: `${U}OneFam_Andorra_Hoodie_Black_Nah.webp` },
    { id: 64, voll: `${U}OneFam_Andorra_Hoodie_Black_Freihaengend-scaled.webp` },
    { id: 71, voll: `${U}OneFam_Andorra_Hoodie_MidHeatherGrey_Mann.webp` },
    { id: 72, voll: `${U}OneFam_Andorra_Hoodie_MidHeatherGrey_Frau.webp` },
    { id: 73, voll: `${U}OneFam_Andorra_Hoodie_MidHeatherGrey_Nah.webp` },
    { id: 74, voll: `${U}OneFam_Andorra_Hoodie_MidHeatherGrey_Freihaengend.webp` },
    { id: 81, voll: `${U}OneFam_Andorra_Hoodie_HeatherGrey_Mann.webp` },
    { id: 84, voll: `${U}OneFam_Andorra_Hoodie_HeatherGrey_Freihaengend.webp` },
  ];
  const varianten = [
    { farbe: 'Black', bild: 64 },
    { farbe: 'Bright Blue', bild: 54 },
    { farbe: 'Mid Heather Grey', bild: 74 },
    { farbe: 'Heather Grey', bild: 84 },
  ];
  const f = bilderJeFarbe(['Black', 'Bright Blue', 'Mid Heather Grey', 'Heather Grey'], bilder, varianten);
  pruefe(ids(f.get('Bright Blue')?.bilder), [51, 52, 53, 54], 'Hoodie neu: Reihenfolge der Galerie, freihängend zuletzt');
  pruefe(ids(f.get('Black')?.bilder), [61, 62, 63, 64], 'Hoodie neu: Schwarz findet "Black" im Dateinamen');
  pruefe(ids(f.get('Mid Heather Grey')?.bilder), [71, 72, 73, 74], 'Hoodie neu: Mid Heather Grey nur mit den eigenen Bildern');
  pruefe(ids(f.get('Heather Grey')?.bilder), [81, 84], 'Hoodie neu: Heather Grey ohne die Bilder von Mid Heather Grey');
  pruefe(f.get('Bright Blue')?.muster?.id, 54, 'Hoodie neu: Musterbild ist das freihängende Teil');
  pruefe(ids(f.get('Bright Blue')?.eigene), [51, 52, 53, 54], 'Hoodie neu: das Produktbild (51) gehört zu Bright Blue');
}

// ── 2c. Logo-Linie neu (24.12.2026): das Logo trägt selbst ein Farbwort ("LogoBlack", "LogoWhite", "LogoPink") ──
{
  const bilder = [
    { id: 91, voll: `${U}OneFam_LogoBlack_Sweater_White_Mann.webp` },
    { id: 92, voll: `${U}OneFam_LogoBlack_Sweater_White_Frau.webp` },
    { id: 93, voll: `${U}OneFam_LogoBlack_Sweater_White_Nah.webp` },
    { id: 94, voll: `${U}OneFam_LogoBlack_Sweater_White_Freihaengend.webp` },
    { id: 95, voll: `${U}OneFam_LogoBlack_Sweater_HeatherGrey_Mann-scaled.webp` },
    { id: 96, voll: `${U}OneFam_LogoBlack_Sweater_HeatherGrey_Frau-scaled.webp` },
    { id: 97, voll: `${U}OneFam_LogoBlack_Sweater_HeatherGrey_Nah.webp` },
    { id: 98, voll: `${U}OneFam_LogoBlack_Sweater_HeatherGrey_Freihaengend-scaled.webp` },
  ];
  const varianten = [
    { farbe: 'White', bild: 94 },
    { farbe: 'Heather Grey', bild: 98 },
    { farbe: 'Black', bild: 0 },
  ];
  const f = bilderJeFarbe(['White', 'Heather Grey', 'Black'], bilder, varianten);
  pruefe(ids(f.get('White')?.bilder), [91, 92, 93, 94], 'Logo neu: Reihenfolge der Galerie, freihängend zuletzt');
  pruefe(ids(f.get('Heather Grey')?.bilder), [95, 96, 97, 98], 'Logo neu: Farbe aus zwei Wörtern');
  pruefe(ids(f.get('Black')?.eigene), [], 'Logo neu: "LogoBlack" im Namen macht kein Bild zur Farbe Black');
  pruefe(f.get('White')?.muster?.id, 94, 'Logo neu: Musterbild ist das freihängende Teil');
}
{
  // Umgekehrt: Logo White und Logo Pink auf schwarzem und weissem Stoff, OneFam Logo auf Schwarz.
  const bilder = [
    { id: 101, voll: `${U}OneFam_LogoWhite_Shirt_Black_Frau.webp` },
    { id: 102, voll: `${U}OneFam_LogoWhite_Shirt_Black_Freihaengend.webp` },
    { id: 103, voll: `${U}OneFam_LogoPink_Shirt_White_Mann.webp` },
    { id: 104, voll: `${U}OneFam_LogoPink_Shirt_White_Freihaengend.webp` },
    { id: 105, voll: `${U}OneFam_LogoMain_Shirt_Black_Mann.webp` },
  ];
  const f = bilderJeFarbe(['Black', 'White', 'Cotton Pink'], bilder, [
    { farbe: 'Black', bild: 102 },
    { farbe: 'White', bild: 104 },
  ]);
  pruefe(ids(f.get('Black')?.bilder), [101, 102, 105], 'Logo neu: Black ohne die Bilder von "LogoWhite" auf Weiss');
  pruefe(ids(f.get('White')?.bilder), [103, 104], 'Logo neu: "LogoWhite" im Namen macht kein Bild zur Farbe White');
  pruefe(ids(f.get('Cotton Pink')?.eigene), [], 'Logo neu: "LogoPink" im Namen macht kein Bild zur Farbe Cotton Pink');
}

// ── 3. Logo-Linie alt (bis 24.12.2026): Dateinamen ohne Farbe; Modellbilder hängen an jeder Farbe ──
{
  const bilder = [
    { id: 31, voll: `${U}logo-black-hoodie-red.webp` },
    { id: 32, voll: `${U}logo-black-hoodie-white.webp` },
    { id: 33, voll: `${U}hf_20260714_210404_modell.webp` },
  ];
  const varianten = [
    { farbe: 'Red', bild: 31 },
    { farbe: 'White', bild: 32 },
  ];
  const f = bilderJeFarbe(['Red', 'White'], bilder, varianten);
  pruefe(ids(f.get('Red')?.bilder), [31, 33], 'Logo: Variantenbild, dahinter das Modellbild ohne Farbe');
  pruefe(ids(f.get('White')?.bilder), [32, 33], 'Logo: zweite Farbe ebenso');
  pruefe(ids(f.get('Red')?.eigene), [31], 'Logo: eigen ist nur das Variantenbild');
  pruefe(f.get('White')?.muster?.id, 32, 'Logo: Musterbild ist das Variantenbild');
}

// ── 4. Farbe ohne Variantenbild in der Galerie ──
{
  const bilder = [{ id: 41, voll: `${U}OneFam_Andorra_Shirt_Black_Frau_Stick.webp` }];
  const f = bilderJeFarbe(['Black'], bilder, [{ farbe: 'Black', bild: 99 }]);
  pruefe(f.get('Black')?.muster?.id, 41, 'fehlt das Variantenbild in der Galerie, gilt das erste Bild');
  pruefe(bilderJeFarbe(['Black'], [], [{ farbe: 'Black', bild: 0 }]).get('Black')?.muster ?? null, null, 'keine Bilder → kein Musterbild');
}

console.log(fehler === 0 ? '\nAlle Prüfungen bestanden.' : `\n${fehler} Prüfung(en) fehlgeschlagen.`);
process.exit(fehler === 0 ? 0 : 1);
