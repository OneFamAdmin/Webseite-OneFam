// lib/shop/schwebebilder.ts
//
// Freistehende Produkt- und Modellbilder auf onefam.ch.
//
// Die Bilder des Shops haben einen hellen Studio-Hintergrund und standen auf der schwarzen
// Seite als heller Kasten — der stärkste Bruch zur Startseite (Befund 6 der Durchsicht vom
// 21.11.2026). Labi am 22.11.2026 zur Vorschau: kein Kasten, die Stücke und die Models sollen
// "in der Webseite schweben" — "passt perfekt, so können wir es weiterführen".
//
// Für die Bilder in der Liste unten liegt deshalb eine freigestellte Fassung in
// public/shop/schwebend/: dasselbe Bild mit durchsichtigem Hintergrund (WebP), Figur, Stoff
// und Druck sind die Originalpixel. Models laufen unten weich aus, weil sie angeschnitten sind.
// Erzeugt werden sie ausserhalb des Repos (onefam-material/mockups/
// albanien-dunkler-grund-probe-21112026/, LIESMICH.md dort) — das Repo trägt nur das Ergebnis.
//
// Die Seite bekommt weiter die Bildadressen des Shops (WooCommerce bleibt die Quelle für
// Galerie, Reihenfolge und Farbzuordnung). schwebeBild() tauscht eine Adresse genau dann, wenn
// ihr Dateiname in der Liste steht — unabhängig von der Grösse, die der Shop anhängt
// ("…_4k-825x1024.webp", "…_4k-1-300x300.webp"). Alles andere bleibt, wie es ist.
//
// STAND 22.11.2026: Albanien in Schwarz — alle sieben Ansichten von Hoodie, Sweater und Shirt,
// dazu Hoodie Red (Mann von vorn). Die übrigen Farben und Länder zeigen noch das Shop-Bild.
// Weiss und Heather Grey lassen sich mit dem heutigen Verfahren nicht freistellen.
//
// STAND 20.12.2026: dazu die Stick-Bilder von Shirt und Sweater für Albanien, Afghanistan,
// Andorra und Argentinien — 150 Bilder, je Farbe Frau, Mann und das freihängende Teil, in ALLEN
// Farben, auch Weiss und Heather Grey (neues Verfahren, onefam-material/mockups/
// schwebend-stick-17122026/, LIESMICH.md dort). Die 50 Nahbilder (…_Nah_Stick) stehen bewusst
// NICHT in der Liste: Sie füllen das Bild mit Stoff und bleiben rechteckig.
//
// STAND 23.12.2026: dazu die neuen Hoodie-Bilder derselben vier Länder — 96 Bilder, je Farbe Frau,
// Mann und das freihängende Teil, in allen 32 Farben (onefam-material/mockups/
// schwebend-hoodie-23122026/, LIESMICH.md dort). Ihre Namen enden auf "_Frau", "_Mann" oder
// "_Freihaengend", OHNE "_4k" und ohne "_Stick" — dafür die dritte Regel in stamm(). Die 32
// Nahbilder (…_Nah) stehen wieder bewusst NICHT in der Liste. Die alten Hoodie-Namen oben
// (…_4k) bleiben stehen, solange ein Zurückstellen auf die alten Bilder denkbar ist.
//
// STAND 24.12.2026: dazu die Logo-Linie — Bilder für vier Logos (Logo Black, OneFam Logo, Logo White,
// Logo Pink) auf Hoodie, Sweater und Shirt, je Farbe Frau, Mann und das freihängende Teil, 207 Bilder
// in 69 Farben (onefam-material/mockups/schwebend-logo-24122026/, LIESMICH.md und UEBERGABE-web.md dort).
// Namen: "OneFam_Logo<Linie>_<Teil>_<Farbe>_<Ansicht>", "LogoMain" ist das Produkt "OneFam Logo".
// Die Hoodies trifft schon die dritte Regel; Sweater und Shirt tragen hier KEIN "_Stick" — dafür die
// vierte Regel in stamm(). Die Nahbilder (…_Nah) stehen wieder bewusst NICHT in der Liste.
// Seit 24.12.2026 zeigen die sechs Produkte von Logo Black und OneFam Logo die neuen Bilder, seit
// 25.12.2026 sind auch Logo White und Logo Pink im Shop öffentlich (sechs Produkte, Labis Ja am 25.12.2026).
// Ein fünftes Logo (Silber, 51 Bilder) lag bis 25.12.2026 mit im Repo, ohne dass ein Produkt es zeigte.
// Labi hat es am 25.12.2026 gestrichen ("lassen wir komplett weg"): Dateien und Namen sind entfernt.
// Die Vorlagen liegen weiter im Material-Ordner; wer es doch braucht, findet den Stand in Git vor diesem Commit.
//
// STAND 29.12.2026: dazu Logo Gold — 45 Bilder, je Farbe Frau, Mann und das freihängende Teil, in 15 Farben
// (Hoodie, Sweater und Shirt je Anthracite, Black, Glazed Green, Stargazer, Worker Blue; UEBERGABE-web.md im
// selben Material-Ordner, Nachtrag vom 27.12.2026). Kein neues Muster nötig, die Regel LOGO_NEU trifft die Namen.
// Im Material liegt auch Rot (Hoodie und Sweater, sechs Bilder). Labi hat es am 29.12.2026 gestrichen, weil Gold
// auf Rot zu schwach steht (3,13 : 1 und 2,64 : 1) — die roten Gold-Bilder gehören nicht hierher.
//
// EIN BILD DAZU: Datei <Name>.webp (1200 x 1490) und <Name>_k.webp (240 x 298) nach
// public/shop/schwebend/ legen und den Namen hier eintragen. <Name> = Dateiname im Shop ohne
// Grössenanhang und ohne ".webp" (bei den Stick-, den neuen Hoodie- und den Logo-Bildern auch
// ohne Zähler und ohne "-scaled", siehe stamm()).

const ORDNER = '/shop/schwebend';

const FREISTEHEND = new Set<string>([
  'OneFam_Albanien_Hoodie_Red_Mann_frontal_4k',
  'OneFam_Albanien_Hoodie_schwarz_Frau_Huefte_4k',
  'OneFam_Albanien_Hoodie_schwarz_Frau_Taschen_4k',
  'OneFam_Albanien_Hoodie_schwarz_Frau_frontal_4k',
  'OneFam_Albanien_Hoodie_schwarz_Freihaengend_4k-1',
  'OneFam_Albanien_Hoodie_schwarz_Mann_Huefte_4k',
  'OneFam_Albanien_Hoodie_schwarz_Mann_Taschen_4k',
  'OneFam_Albanien_Hoodie_schwarz_Mann_frontal_4k',
  'OneFam_Albanien_Shirt_schwarz_Frau_Huefte_4k',
  'OneFam_Albanien_Shirt_schwarz_Frau_Taschen_4k',
  'OneFam_Albanien_Shirt_schwarz_Frau_frontal_4k',
  'OneFam_Albanien_Shirt_schwarz_Freihaengend_4k-1',
  'OneFam_Albanien_Shirt_schwarz_Mann_Huefte_4k',
  'OneFam_Albanien_Shirt_schwarz_Mann_Taschen_4k',
  'OneFam_Albanien_Shirt_schwarz_Mann_frontal_4k',
  'OneFam_Albanien_Sweater_schwarz_Frau_Huefte_4k',
  'OneFam_Albanien_Sweater_schwarz_Frau_Taschen_4k',
  'OneFam_Albanien_Sweater_schwarz_Frau_frontal_4k',
  'OneFam_Albanien_Sweater_schwarz_Freihaengend_4k-1',
  'OneFam_Albanien_Sweater_schwarz_Mann_Huefte_4k',
  'OneFam_Albanien_Sweater_schwarz_Mann_Taschen_4k',
  'OneFam_Albanien_Sweater_schwarz_Mann_frontal_4k',

  // Stick-Bilder (20.12.2026): Shirt und Sweater, vier Länder, alle Farben.
  'OneFam_Afghanistan_Shirt_Anthracite_Frau_Stick',
  'OneFam_Afghanistan_Shirt_Anthracite_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_Anthracite_Mann_Stick',
  'OneFam_Afghanistan_Shirt_Black_Frau_Stick',
  'OneFam_Afghanistan_Shirt_Black_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_Black_Mann_Stick',
  'OneFam_Afghanistan_Shirt_GlazedGreen_Frau_Stick',
  'OneFam_Afghanistan_Shirt_GlazedGreen_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_GlazedGreen_Mann_Stick',
  'OneFam_Afghanistan_Shirt_GreenBay_Frau_Stick',
  'OneFam_Afghanistan_Shirt_GreenBay_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_GreenBay_Mann_Stick',
  'OneFam_Afghanistan_Shirt_White_Frau_Stick',
  'OneFam_Afghanistan_Shirt_White_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_White_Mann_Stick',
  'OneFam_Afghanistan_Shirt_WorkerBlue_Frau_Stick',
  'OneFam_Afghanistan_Shirt_WorkerBlue_Freihaengend_Stick',
  'OneFam_Afghanistan_Shirt_WorkerBlue_Mann_Stick',
  'OneFam_Afghanistan_Sweater_Anthracite_Frau_Stick',
  'OneFam_Afghanistan_Sweater_Anthracite_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_Anthracite_Mann_Stick',
  'OneFam_Afghanistan_Sweater_Black_Frau_Stick',
  'OneFam_Afghanistan_Sweater_Black_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_Black_Mann_Stick',
  'OneFam_Afghanistan_Sweater_CottonPink_Frau_Stick',
  'OneFam_Afghanistan_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_CottonPink_Mann_Stick',
  'OneFam_Afghanistan_Sweater_GlazedGreen_Frau_Stick',
  'OneFam_Afghanistan_Sweater_GlazedGreen_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_GlazedGreen_Mann_Stick',
  'OneFam_Afghanistan_Sweater_GreenBay_Frau_Stick',
  'OneFam_Afghanistan_Sweater_GreenBay_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_GreenBay_Mann_Stick',
  'OneFam_Afghanistan_Sweater_MindfulBlue_Frau_Stick',
  'OneFam_Afghanistan_Sweater_MindfulBlue_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_MindfulBlue_Mann_Stick',
  'OneFam_Afghanistan_Sweater_Red_Frau_Stick',
  'OneFam_Afghanistan_Sweater_Red_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_Red_Mann_Stick',
  'OneFam_Afghanistan_Sweater_White_Frau_Stick',
  'OneFam_Afghanistan_Sweater_White_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_White_Mann_Stick',
  'OneFam_Afghanistan_Sweater_WorkerBlue_Frau_Stick',
  'OneFam_Afghanistan_Sweater_WorkerBlue_Freihaengend_Stick',
  'OneFam_Afghanistan_Sweater_WorkerBlue_Mann_Stick',
  'OneFam_Albanien_Shirt_Aloe_Frau_Stick',
  'OneFam_Albanien_Shirt_Aloe_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_Aloe_Mann_Stick',
  'OneFam_Albanien_Shirt_Anthracite_Frau_Stick',
  'OneFam_Albanien_Shirt_Anthracite_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_Anthracite_Mann_Stick',
  'OneFam_Albanien_Shirt_Black_Frau_Stick',
  'OneFam_Albanien_Shirt_Black_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_Black_Mann_Stick',
  'OneFam_Albanien_Shirt_GlazedGreen_Frau_Stick',
  'OneFam_Albanien_Shirt_GlazedGreen_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_GlazedGreen_Mann_Stick',
  'OneFam_Albanien_Shirt_GreenBay_Frau_Stick',
  'OneFam_Albanien_Shirt_GreenBay_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_GreenBay_Mann_Stick',
  'OneFam_Albanien_Shirt_White_Frau_Stick',
  'OneFam_Albanien_Shirt_White_Freihaengend_Stick',
  'OneFam_Albanien_Shirt_White_Mann_Stick',
  'OneFam_Albanien_Sweater_Aloe_Frau_Stick',
  'OneFam_Albanien_Sweater_Aloe_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Aloe_Mann_Stick',
  'OneFam_Albanien_Sweater_Anthracite_Frau_Stick',
  'OneFam_Albanien_Sweater_Anthracite_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Anthracite_Mann_Stick',
  'OneFam_Albanien_Sweater_Black_Frau_Stick',
  'OneFam_Albanien_Sweater_Black_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Black_Mann_Stick',
  'OneFam_Albanien_Sweater_CottonPink_Frau_Stick',
  'OneFam_Albanien_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_CottonPink_Mann_Stick',
  'OneFam_Albanien_Sweater_EcoHeather_Frau_Stick',
  'OneFam_Albanien_Sweater_EcoHeather_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_EcoHeather_Mann_Stick',
  'OneFam_Albanien_Sweater_FrenchNavy_Frau_Stick',
  'OneFam_Albanien_Sweater_FrenchNavy_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_FrenchNavy_Mann_Stick',
  'OneFam_Albanien_Sweater_GreenBay_Frau_Stick',
  'OneFam_Albanien_Sweater_GreenBay_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_GreenBay_Mann_Stick',
  'OneFam_Albanien_Sweater_HeatherGrey_Frau_Stick',
  'OneFam_Albanien_Sweater_HeatherGrey_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_HeatherGrey_Mann_Stick',
  'OneFam_Albanien_Sweater_Red_Frau_Stick',
  'OneFam_Albanien_Sweater_Red_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_Red_Mann_Stick',
  'OneFam_Albanien_Sweater_White_Frau_Stick',
  'OneFam_Albanien_Sweater_White_Freihaengend_Stick',
  'OneFam_Albanien_Sweater_White_Mann_Stick',
  'OneFam_Andorra_Shirt_Anthracite_Frau_Stick',
  'OneFam_Andorra_Shirt_Anthracite_Freihaengend_Stick',
  'OneFam_Andorra_Shirt_Anthracite_Mann_Stick',
  'OneFam_Andorra_Shirt_Black_Frau_Stick',
  'OneFam_Andorra_Shirt_Black_Freihaengend_Stick',
  'OneFam_Andorra_Shirt_Black_Mann_Stick',
  'OneFam_Andorra_Shirt_WorkerBlue_Frau_Stick',
  'OneFam_Andorra_Shirt_WorkerBlue_Freihaengend_Stick',
  'OneFam_Andorra_Shirt_WorkerBlue_Mann_Stick',
  'OneFam_Andorra_Sweater_AquaBlue_Frau_Stick',
  'OneFam_Andorra_Sweater_AquaBlue_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_AquaBlue_Mann_Stick',
  'OneFam_Andorra_Sweater_Black_Frau_Stick',
  'OneFam_Andorra_Sweater_Black_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_Black_Mann_Stick',
  'OneFam_Andorra_Sweater_CottonPink_Frau_Stick',
  'OneFam_Andorra_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_CottonPink_Mann_Stick',
  'OneFam_Andorra_Sweater_HeatherGrey_Frau_Stick',
  'OneFam_Andorra_Sweater_HeatherGrey_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_HeatherGrey_Mann_Stick',
  'OneFam_Andorra_Sweater_MindfulBlue_Frau_Stick',
  'OneFam_Andorra_Sweater_MindfulBlue_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_MindfulBlue_Mann_Stick',
  'OneFam_Andorra_Sweater_Red_Frau_Stick',
  'OneFam_Andorra_Sweater_Red_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_Red_Mann_Stick',
  'OneFam_Andorra_Sweater_White_Frau_Stick',
  'OneFam_Andorra_Sweater_White_Freihaengend_Stick',
  'OneFam_Andorra_Sweater_White_Mann_Stick',
  'OneFam_Argentinien_Shirt_Black_Frau_Stick',
  'OneFam_Argentinien_Shirt_Black_Freihaengend_Stick',
  'OneFam_Argentinien_Shirt_Black_Mann_Stick',
  'OneFam_Argentinien_Shirt_White_Frau_Stick',
  'OneFam_Argentinien_Shirt_White_Freihaengend_Stick',
  'OneFam_Argentinien_Shirt_White_Mann_Stick',
  'OneFam_Argentinien_Sweater_AquaBlue_Frau_Stick',
  'OneFam_Argentinien_Sweater_AquaBlue_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_AquaBlue_Mann_Stick',
  'OneFam_Argentinien_Sweater_Black_Frau_Stick',
  'OneFam_Argentinien_Sweater_Black_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_Black_Mann_Stick',
  'OneFam_Argentinien_Sweater_CottonPink_Frau_Stick',
  'OneFam_Argentinien_Sweater_CottonPink_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_CottonPink_Mann_Stick',
  'OneFam_Argentinien_Sweater_HeatherGrey_Frau_Stick',
  'OneFam_Argentinien_Sweater_HeatherGrey_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_HeatherGrey_Mann_Stick',
  'OneFam_Argentinien_Sweater_MindfulBlue_Frau_Stick',
  'OneFam_Argentinien_Sweater_MindfulBlue_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_MindfulBlue_Mann_Stick',
  'OneFam_Argentinien_Sweater_Red_Frau_Stick',
  'OneFam_Argentinien_Sweater_Red_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_Red_Mann_Stick',
  'OneFam_Argentinien_Sweater_White_Frau_Stick',
  'OneFam_Argentinien_Sweater_White_Freihaengend_Stick',
  'OneFam_Argentinien_Sweater_White_Mann_Stick',

  // Hoodie-Bilder (23.12.2026): vier Länder, alle Farben — je Farbe Frau, Mann, freihängend.
  'OneFam_Afghanistan_Hoodie_Anthracite_Frau',
  'OneFam_Afghanistan_Hoodie_Anthracite_Freihaengend',
  'OneFam_Afghanistan_Hoodie_Anthracite_Mann',
  'OneFam_Afghanistan_Hoodie_Black_Frau',
  'OneFam_Afghanistan_Hoodie_Black_Freihaengend',
  'OneFam_Afghanistan_Hoodie_Black_Mann',
  'OneFam_Afghanistan_Hoodie_CottonPink_Frau',
  'OneFam_Afghanistan_Hoodie_CottonPink_Freihaengend',
  'OneFam_Afghanistan_Hoodie_CottonPink_Mann',
  'OneFam_Afghanistan_Hoodie_GlazedGreen_Frau',
  'OneFam_Afghanistan_Hoodie_GlazedGreen_Freihaengend',
  'OneFam_Afghanistan_Hoodie_GlazedGreen_Mann',
  'OneFam_Afghanistan_Hoodie_GreenBay_Frau',
  'OneFam_Afghanistan_Hoodie_GreenBay_Freihaengend',
  'OneFam_Afghanistan_Hoodie_GreenBay_Mann',
  'OneFam_Afghanistan_Hoodie_Red_Frau',
  'OneFam_Afghanistan_Hoodie_Red_Freihaengend',
  'OneFam_Afghanistan_Hoodie_Red_Mann',
  'OneFam_Afghanistan_Hoodie_Stargazer_Frau',
  'OneFam_Afghanistan_Hoodie_Stargazer_Freihaengend',
  'OneFam_Afghanistan_Hoodie_Stargazer_Mann',
  'OneFam_Afghanistan_Hoodie_White_Frau',
  'OneFam_Afghanistan_Hoodie_White_Freihaengend',
  'OneFam_Afghanistan_Hoodie_White_Mann',
  'OneFam_Afghanistan_Hoodie_WorkerBlue_Frau',
  'OneFam_Afghanistan_Hoodie_WorkerBlue_Freihaengend',
  'OneFam_Afghanistan_Hoodie_WorkerBlue_Mann',
  'OneFam_Albanien_Hoodie_Aloe_Frau',
  'OneFam_Albanien_Hoodie_Aloe_Freihaengend',
  'OneFam_Albanien_Hoodie_Aloe_Mann',
  'OneFam_Albanien_Hoodie_Anthracite_Frau',
  'OneFam_Albanien_Hoodie_Anthracite_Freihaengend',
  'OneFam_Albanien_Hoodie_Anthracite_Mann',
  'OneFam_Albanien_Hoodie_Black_Frau',
  'OneFam_Albanien_Hoodie_Black_Freihaengend',
  'OneFam_Albanien_Hoodie_Black_Mann',
  'OneFam_Albanien_Hoodie_CottonPink_Frau',
  'OneFam_Albanien_Hoodie_CottonPink_Freihaengend',
  'OneFam_Albanien_Hoodie_CottonPink_Mann',
  'OneFam_Albanien_Hoodie_GlazedGreen_Frau',
  'OneFam_Albanien_Hoodie_GlazedGreen_Freihaengend',
  'OneFam_Albanien_Hoodie_GlazedGreen_Mann',
  'OneFam_Albanien_Hoodie_GreenBay_Frau',
  'OneFam_Albanien_Hoodie_GreenBay_Freihaengend',
  'OneFam_Albanien_Hoodie_GreenBay_Mann',
  'OneFam_Albanien_Hoodie_HeatherGrey_Frau',
  'OneFam_Albanien_Hoodie_HeatherGrey_Freihaengend',
  'OneFam_Albanien_Hoodie_HeatherGrey_Mann',
  'OneFam_Albanien_Hoodie_Red_Frau',
  'OneFam_Albanien_Hoodie_Red_Freihaengend',
  'OneFam_Albanien_Hoodie_Red_Mann',
  'OneFam_Albanien_Hoodie_White_Frau',
  'OneFam_Albanien_Hoodie_White_Freihaengend',
  'OneFam_Albanien_Hoodie_White_Mann',
  'OneFam_Andorra_Hoodie_Anthracite_Frau',
  'OneFam_Andorra_Hoodie_Anthracite_Freihaengend',
  'OneFam_Andorra_Hoodie_Anthracite_Mann',
  'OneFam_Andorra_Hoodie_Black_Frau',
  'OneFam_Andorra_Hoodie_Black_Freihaengend',
  'OneFam_Andorra_Hoodie_Black_Mann',
  'OneFam_Andorra_Hoodie_BrightBlue_Frau',
  'OneFam_Andorra_Hoodie_BrightBlue_Freihaengend',
  'OneFam_Andorra_Hoodie_BrightBlue_Mann',
  'OneFam_Andorra_Hoodie_CottonPink_Frau',
  'OneFam_Andorra_Hoodie_CottonPink_Freihaengend',
  'OneFam_Andorra_Hoodie_CottonPink_Mann',
  'OneFam_Andorra_Hoodie_MidHeatherGrey_Frau',
  'OneFam_Andorra_Hoodie_MidHeatherGrey_Freihaengend',
  'OneFam_Andorra_Hoodie_MidHeatherGrey_Mann',
  'OneFam_Andorra_Hoodie_Red_Frau',
  'OneFam_Andorra_Hoodie_Red_Freihaengend',
  'OneFam_Andorra_Hoodie_Red_Mann',
  'OneFam_Andorra_Hoodie_VivaYellow_Frau',
  'OneFam_Andorra_Hoodie_VivaYellow_Freihaengend',
  'OneFam_Andorra_Hoodie_VivaYellow_Mann',
  'OneFam_Andorra_Hoodie_White_Frau',
  'OneFam_Andorra_Hoodie_White_Freihaengend',
  'OneFam_Andorra_Hoodie_White_Mann',
  'OneFam_Argentinien_Hoodie_AquaBlue_Frau',
  'OneFam_Argentinien_Hoodie_AquaBlue_Freihaengend',
  'OneFam_Argentinien_Hoodie_AquaBlue_Mann',
  'OneFam_Argentinien_Hoodie_Black_Frau',
  'OneFam_Argentinien_Hoodie_Black_Freihaengend',
  'OneFam_Argentinien_Hoodie_Black_Mann',
  'OneFam_Argentinien_Hoodie_CottonPink_Frau',
  'OneFam_Argentinien_Hoodie_CottonPink_Freihaengend',
  'OneFam_Argentinien_Hoodie_CottonPink_Mann',
  'OneFam_Argentinien_Hoodie_HeatherGrey_Frau',
  'OneFam_Argentinien_Hoodie_HeatherGrey_Freihaengend',
  'OneFam_Argentinien_Hoodie_HeatherGrey_Mann',
  'OneFam_Argentinien_Hoodie_Red_Frau',
  'OneFam_Argentinien_Hoodie_Red_Freihaengend',
  'OneFam_Argentinien_Hoodie_Red_Mann',
  'OneFam_Argentinien_Hoodie_White_Frau',
  'OneFam_Argentinien_Hoodie_White_Freihaengend',
  'OneFam_Argentinien_Hoodie_White_Mann',

  // Logo-Linie (24.12.2026): fünf Logos, Hoodie, Sweater und Shirt, alle Farben.
  'OneFam_LogoBlack_Hoodie_Aloe_Frau',
  'OneFam_LogoBlack_Hoodie_Aloe_Freihaengend',
  'OneFam_LogoBlack_Hoodie_Aloe_Mann',
  'OneFam_LogoBlack_Hoodie_CottonPink_Frau',
  'OneFam_LogoBlack_Hoodie_CottonPink_Freihaengend',
  'OneFam_LogoBlack_Hoodie_CottonPink_Mann',
  'OneFam_LogoBlack_Hoodie_GreenBay_Frau',
  'OneFam_LogoBlack_Hoodie_GreenBay_Freihaengend',
  'OneFam_LogoBlack_Hoodie_GreenBay_Mann',
  'OneFam_LogoBlack_Hoodie_HeatherGrey_Frau',
  'OneFam_LogoBlack_Hoodie_HeatherGrey_Freihaengend',
  'OneFam_LogoBlack_Hoodie_HeatherGrey_Mann',
  'OneFam_LogoBlack_Hoodie_Red_Frau',
  'OneFam_LogoBlack_Hoodie_Red_Freihaengend',
  'OneFam_LogoBlack_Hoodie_Red_Mann',
  'OneFam_LogoBlack_Hoodie_White_Frau',
  'OneFam_LogoBlack_Hoodie_White_Freihaengend',
  'OneFam_LogoBlack_Hoodie_White_Mann',
  'OneFam_LogoBlack_Shirt_Aloe_Frau',
  'OneFam_LogoBlack_Shirt_Aloe_Freihaengend',
  'OneFam_LogoBlack_Shirt_Aloe_Mann',
  'OneFam_LogoBlack_Shirt_GreenBay_Frau',
  'OneFam_LogoBlack_Shirt_GreenBay_Freihaengend',
  'OneFam_LogoBlack_Shirt_GreenBay_Mann',
  'OneFam_LogoBlack_Shirt_HeatherGrey_Frau',
  'OneFam_LogoBlack_Shirt_HeatherGrey_Freihaengend',
  'OneFam_LogoBlack_Shirt_HeatherGrey_Mann',
  'OneFam_LogoBlack_Shirt_White_Frau',
  'OneFam_LogoBlack_Shirt_White_Freihaengend',
  'OneFam_LogoBlack_Shirt_White_Mann',
  'OneFam_LogoBlack_Sweater_Aloe_Frau',
  'OneFam_LogoBlack_Sweater_Aloe_Freihaengend',
  'OneFam_LogoBlack_Sweater_Aloe_Mann',
  'OneFam_LogoBlack_Sweater_CottonPink_Frau',
  'OneFam_LogoBlack_Sweater_CottonPink_Freihaengend',
  'OneFam_LogoBlack_Sweater_CottonPink_Mann',
  'OneFam_LogoBlack_Sweater_GreenBay_Frau',
  'OneFam_LogoBlack_Sweater_GreenBay_Freihaengend',
  'OneFam_LogoBlack_Sweater_GreenBay_Mann',
  'OneFam_LogoBlack_Sweater_HeatherGrey_Frau',
  'OneFam_LogoBlack_Sweater_HeatherGrey_Freihaengend',
  'OneFam_LogoBlack_Sweater_HeatherGrey_Mann',
  'OneFam_LogoBlack_Sweater_Red_Frau',
  'OneFam_LogoBlack_Sweater_Red_Freihaengend',
  'OneFam_LogoBlack_Sweater_Red_Mann',
  'OneFam_LogoBlack_Sweater_White_Frau',
  'OneFam_LogoBlack_Sweater_White_Freihaengend',
  'OneFam_LogoBlack_Sweater_White_Mann',
  'OneFam_LogoGold_Hoodie_Anthracite_Frau',
  'OneFam_LogoGold_Hoodie_Anthracite_Freihaengend',
  'OneFam_LogoGold_Hoodie_Anthracite_Mann',
  'OneFam_LogoGold_Hoodie_Black_Frau',
  'OneFam_LogoGold_Hoodie_Black_Freihaengend',
  'OneFam_LogoGold_Hoodie_Black_Mann',
  'OneFam_LogoGold_Hoodie_GlazedGreen_Frau',
  'OneFam_LogoGold_Hoodie_GlazedGreen_Freihaengend',
  'OneFam_LogoGold_Hoodie_GlazedGreen_Mann',
  'OneFam_LogoGold_Hoodie_Stargazer_Frau',
  'OneFam_LogoGold_Hoodie_Stargazer_Freihaengend',
  'OneFam_LogoGold_Hoodie_Stargazer_Mann',
  'OneFam_LogoGold_Hoodie_WorkerBlue_Frau',
  'OneFam_LogoGold_Hoodie_WorkerBlue_Freihaengend',
  'OneFam_LogoGold_Hoodie_WorkerBlue_Mann',
  'OneFam_LogoGold_Shirt_Anthracite_Frau',
  'OneFam_LogoGold_Shirt_Anthracite_Freihaengend',
  'OneFam_LogoGold_Shirt_Anthracite_Mann',
  'OneFam_LogoGold_Shirt_Black_Frau',
  'OneFam_LogoGold_Shirt_Black_Freihaengend',
  'OneFam_LogoGold_Shirt_Black_Mann',
  'OneFam_LogoGold_Shirt_GlazedGreen_Frau',
  'OneFam_LogoGold_Shirt_GlazedGreen_Freihaengend',
  'OneFam_LogoGold_Shirt_GlazedGreen_Mann',
  'OneFam_LogoGold_Shirt_Stargazer_Frau',
  'OneFam_LogoGold_Shirt_Stargazer_Freihaengend',
  'OneFam_LogoGold_Shirt_Stargazer_Mann',
  'OneFam_LogoGold_Shirt_WorkerBlue_Frau',
  'OneFam_LogoGold_Shirt_WorkerBlue_Freihaengend',
  'OneFam_LogoGold_Shirt_WorkerBlue_Mann',
  'OneFam_LogoGold_Sweater_Anthracite_Frau',
  'OneFam_LogoGold_Sweater_Anthracite_Freihaengend',
  'OneFam_LogoGold_Sweater_Anthracite_Mann',
  'OneFam_LogoGold_Sweater_Black_Frau',
  'OneFam_LogoGold_Sweater_Black_Freihaengend',
  'OneFam_LogoGold_Sweater_Black_Mann',
  'OneFam_LogoGold_Sweater_GlazedGreen_Frau',
  'OneFam_LogoGold_Sweater_GlazedGreen_Freihaengend',
  'OneFam_LogoGold_Sweater_GlazedGreen_Mann',
  'OneFam_LogoGold_Sweater_Stargazer_Frau',
  'OneFam_LogoGold_Sweater_Stargazer_Freihaengend',
  'OneFam_LogoGold_Sweater_Stargazer_Mann',
  'OneFam_LogoGold_Sweater_WorkerBlue_Frau',
  'OneFam_LogoGold_Sweater_WorkerBlue_Freihaengend',
  'OneFam_LogoGold_Sweater_WorkerBlue_Mann',
  'OneFam_LogoMain_Hoodie_Anthracite_Frau',
  'OneFam_LogoMain_Hoodie_Anthracite_Freihaengend',
  'OneFam_LogoMain_Hoodie_Anthracite_Mann',
  'OneFam_LogoMain_Hoodie_Black_Frau',
  'OneFam_LogoMain_Hoodie_Black_Freihaengend',
  'OneFam_LogoMain_Hoodie_Black_Mann',
  'OneFam_LogoMain_Hoodie_GlazedGreen_Frau',
  'OneFam_LogoMain_Hoodie_GlazedGreen_Freihaengend',
  'OneFam_LogoMain_Hoodie_GlazedGreen_Mann',
  'OneFam_LogoMain_Hoodie_HeatherGrey_Frau',
  'OneFam_LogoMain_Hoodie_HeatherGrey_Freihaengend',
  'OneFam_LogoMain_Hoodie_HeatherGrey_Mann',
  'OneFam_LogoMain_Hoodie_Stargazer_Frau',
  'OneFam_LogoMain_Hoodie_Stargazer_Freihaengend',
  'OneFam_LogoMain_Hoodie_Stargazer_Mann',
  'OneFam_LogoMain_Hoodie_White_Frau',
  'OneFam_LogoMain_Hoodie_White_Freihaengend',
  'OneFam_LogoMain_Hoodie_White_Mann',
  'OneFam_LogoMain_Shirt_Anthracite_Frau',
  'OneFam_LogoMain_Shirt_Anthracite_Freihaengend',
  'OneFam_LogoMain_Shirt_Anthracite_Mann',
  'OneFam_LogoMain_Shirt_Black_Frau',
  'OneFam_LogoMain_Shirt_Black_Freihaengend',
  'OneFam_LogoMain_Shirt_Black_Mann',
  'OneFam_LogoMain_Shirt_GlazedGreen_Frau',
  'OneFam_LogoMain_Shirt_GlazedGreen_Freihaengend',
  'OneFam_LogoMain_Shirt_GlazedGreen_Mann',
  'OneFam_LogoMain_Shirt_HeatherGrey_Frau',
  'OneFam_LogoMain_Shirt_HeatherGrey_Freihaengend',
  'OneFam_LogoMain_Shirt_HeatherGrey_Mann',
  'OneFam_LogoMain_Shirt_Stargazer_Frau',
  'OneFam_LogoMain_Shirt_Stargazer_Freihaengend',
  'OneFam_LogoMain_Shirt_Stargazer_Mann',
  'OneFam_LogoMain_Shirt_White_Frau',
  'OneFam_LogoMain_Shirt_White_Freihaengend',
  'OneFam_LogoMain_Shirt_White_Mann',
  'OneFam_LogoMain_Sweater_Anthracite_Frau',
  'OneFam_LogoMain_Sweater_Anthracite_Freihaengend',
  'OneFam_LogoMain_Sweater_Anthracite_Mann',
  'OneFam_LogoMain_Sweater_Black_Frau',
  'OneFam_LogoMain_Sweater_Black_Freihaengend',
  'OneFam_LogoMain_Sweater_Black_Mann',
  'OneFam_LogoMain_Sweater_GlazedGreen_Frau',
  'OneFam_LogoMain_Sweater_GlazedGreen_Freihaengend',
  'OneFam_LogoMain_Sweater_GlazedGreen_Mann',
  'OneFam_LogoMain_Sweater_HeatherGrey_Frau',
  'OneFam_LogoMain_Sweater_HeatherGrey_Freihaengend',
  'OneFam_LogoMain_Sweater_HeatherGrey_Mann',
  'OneFam_LogoMain_Sweater_Stargazer_Frau',
  'OneFam_LogoMain_Sweater_Stargazer_Freihaengend',
  'OneFam_LogoMain_Sweater_Stargazer_Mann',
  'OneFam_LogoMain_Sweater_White_Frau',
  'OneFam_LogoMain_Sweater_White_Freihaengend',
  'OneFam_LogoMain_Sweater_White_Mann',
  'OneFam_LogoPink_Hoodie_Anthracite_Frau',
  'OneFam_LogoPink_Hoodie_Anthracite_Freihaengend',
  'OneFam_LogoPink_Hoodie_Anthracite_Mann',
  'OneFam_LogoPink_Hoodie_Black_Frau',
  'OneFam_LogoPink_Hoodie_Black_Freihaengend',
  'OneFam_LogoPink_Hoodie_Black_Mann',
  'OneFam_LogoPink_Hoodie_GlazedGreen_Frau',
  'OneFam_LogoPink_Hoodie_GlazedGreen_Freihaengend',
  'OneFam_LogoPink_Hoodie_GlazedGreen_Mann',
  'OneFam_LogoPink_Hoodie_Stargazer_Frau',
  'OneFam_LogoPink_Hoodie_Stargazer_Freihaengend',
  'OneFam_LogoPink_Hoodie_Stargazer_Mann',
  'OneFam_LogoPink_Hoodie_White_Frau',
  'OneFam_LogoPink_Hoodie_White_Freihaengend',
  'OneFam_LogoPink_Hoodie_White_Mann',
  'OneFam_LogoPink_Hoodie_WorkerBlue_Frau',
  'OneFam_LogoPink_Hoodie_WorkerBlue_Freihaengend',
  'OneFam_LogoPink_Hoodie_WorkerBlue_Mann',
  'OneFam_LogoPink_Shirt_Anthracite_Frau',
  'OneFam_LogoPink_Shirt_Anthracite_Freihaengend',
  'OneFam_LogoPink_Shirt_Anthracite_Mann',
  'OneFam_LogoPink_Shirt_Black_Frau',
  'OneFam_LogoPink_Shirt_Black_Freihaengend',
  'OneFam_LogoPink_Shirt_Black_Mann',
  'OneFam_LogoPink_Shirt_GlazedGreen_Frau',
  'OneFam_LogoPink_Shirt_GlazedGreen_Freihaengend',
  'OneFam_LogoPink_Shirt_GlazedGreen_Mann',
  'OneFam_LogoPink_Shirt_Stargazer_Frau',
  'OneFam_LogoPink_Shirt_Stargazer_Freihaengend',
  'OneFam_LogoPink_Shirt_Stargazer_Mann',
  'OneFam_LogoPink_Shirt_White_Frau',
  'OneFam_LogoPink_Shirt_White_Freihaengend',
  'OneFam_LogoPink_Shirt_White_Mann',
  'OneFam_LogoPink_Shirt_WorkerBlue_Frau',
  'OneFam_LogoPink_Shirt_WorkerBlue_Freihaengend',
  'OneFam_LogoPink_Shirt_WorkerBlue_Mann',
  'OneFam_LogoPink_Sweater_Anthracite_Frau',
  'OneFam_LogoPink_Sweater_Anthracite_Freihaengend',
  'OneFam_LogoPink_Sweater_Anthracite_Mann',
  'OneFam_LogoPink_Sweater_Black_Frau',
  'OneFam_LogoPink_Sweater_Black_Freihaengend',
  'OneFam_LogoPink_Sweater_Black_Mann',
  'OneFam_LogoPink_Sweater_GlazedGreen_Frau',
  'OneFam_LogoPink_Sweater_GlazedGreen_Freihaengend',
  'OneFam_LogoPink_Sweater_GlazedGreen_Mann',
  'OneFam_LogoPink_Sweater_Stargazer_Frau',
  'OneFam_LogoPink_Sweater_Stargazer_Freihaengend',
  'OneFam_LogoPink_Sweater_Stargazer_Mann',
  'OneFam_LogoPink_Sweater_White_Frau',
  'OneFam_LogoPink_Sweater_White_Freihaengend',
  'OneFam_LogoPink_Sweater_White_Mann',
  'OneFam_LogoPink_Sweater_WorkerBlue_Frau',
  'OneFam_LogoPink_Sweater_WorkerBlue_Freihaengend',
  'OneFam_LogoPink_Sweater_WorkerBlue_Mann',
  'OneFam_LogoWhite_Hoodie_Anthracite_Frau',
  'OneFam_LogoWhite_Hoodie_Anthracite_Freihaengend',
  'OneFam_LogoWhite_Hoodie_Anthracite_Mann',
  'OneFam_LogoWhite_Hoodie_Black_Frau',
  'OneFam_LogoWhite_Hoodie_Black_Freihaengend',
  'OneFam_LogoWhite_Hoodie_Black_Mann',
  'OneFam_LogoWhite_Hoodie_GlazedGreen_Frau',
  'OneFam_LogoWhite_Hoodie_GlazedGreen_Freihaengend',
  'OneFam_LogoWhite_Hoodie_GlazedGreen_Mann',
  'OneFam_LogoWhite_Hoodie_Red_Frau',
  'OneFam_LogoWhite_Hoodie_Red_Freihaengend',
  'OneFam_LogoWhite_Hoodie_Red_Mann',
  'OneFam_LogoWhite_Hoodie_Stargazer_Frau',
  'OneFam_LogoWhite_Hoodie_Stargazer_Freihaengend',
  'OneFam_LogoWhite_Hoodie_Stargazer_Mann',
  'OneFam_LogoWhite_Hoodie_WorkerBlue_Frau',
  'OneFam_LogoWhite_Hoodie_WorkerBlue_Freihaengend',
  'OneFam_LogoWhite_Hoodie_WorkerBlue_Mann',
  'OneFam_LogoWhite_Shirt_Anthracite_Frau',
  'OneFam_LogoWhite_Shirt_Anthracite_Freihaengend',
  'OneFam_LogoWhite_Shirt_Anthracite_Mann',
  'OneFam_LogoWhite_Shirt_Black_Frau',
  'OneFam_LogoWhite_Shirt_Black_Freihaengend',
  'OneFam_LogoWhite_Shirt_Black_Mann',
  'OneFam_LogoWhite_Shirt_GlazedGreen_Frau',
  'OneFam_LogoWhite_Shirt_GlazedGreen_Freihaengend',
  'OneFam_LogoWhite_Shirt_GlazedGreen_Mann',
  'OneFam_LogoWhite_Shirt_Stargazer_Frau',
  'OneFam_LogoWhite_Shirt_Stargazer_Freihaengend',
  'OneFam_LogoWhite_Shirt_Stargazer_Mann',
  'OneFam_LogoWhite_Shirt_WorkerBlue_Frau',
  'OneFam_LogoWhite_Shirt_WorkerBlue_Freihaengend',
  'OneFam_LogoWhite_Shirt_WorkerBlue_Mann',
  'OneFam_LogoWhite_Sweater_Anthracite_Frau',
  'OneFam_LogoWhite_Sweater_Anthracite_Freihaengend',
  'OneFam_LogoWhite_Sweater_Anthracite_Mann',
  'OneFam_LogoWhite_Sweater_Black_Frau',
  'OneFam_LogoWhite_Sweater_Black_Freihaengend',
  'OneFam_LogoWhite_Sweater_Black_Mann',
  'OneFam_LogoWhite_Sweater_GlazedGreen_Frau',
  'OneFam_LogoWhite_Sweater_GlazedGreen_Freihaengend',
  'OneFam_LogoWhite_Sweater_GlazedGreen_Mann',
  'OneFam_LogoWhite_Sweater_Red_Frau',
  'OneFam_LogoWhite_Sweater_Red_Freihaengend',
  'OneFam_LogoWhite_Sweater_Red_Mann',
  'OneFam_LogoWhite_Sweater_Stargazer_Frau',
  'OneFam_LogoWhite_Sweater_Stargazer_Freihaengend',
  'OneFam_LogoWhite_Sweater_Stargazer_Mann',
  'OneFam_LogoWhite_Sweater_WorkerBlue_Frau',
  'OneFam_LogoWhite_Sweater_WorkerBlue_Freihaengend',
  'OneFam_LogoWhite_Sweater_WorkerBlue_Mann',
]);

/**
 * Der Name eines Shop-Bildes ohne das, was WordPress anhängt — null, wenn es keines der vier
 * Namensmuster ist (bis 20.12.2026 waren es zwei; seither Stick, neue Hoodies, Logo-Linie).
 *
 * Bilder bis 11.2026 enden auf "_4k". Ein Zähler dahinter GEHÖRT dort zum Namen: Die Liste
 * führt die Namen so, wie sie im Shop stehen ("…_Freihaengend_4k-1"), und unter demselben
 * Namen ohne Zähler kann ein älteres Bild liegen (docs/RUNBOOK-laenderlauf.md, Abschnitt 5).
 *   "…_Mann_frontal_4k-825x1024.webp"        → "…_Mann_frontal_4k"
 *   "…_Freihaengend_4k-1-300x300.webp"       → "…_Freihaengend_4k-1"
 *
 * Stick-Bilder (seit 20.12.2026) enden auf "_Stick". Dort gehört NICHTS dahinter zum Namen:
 * weder der Zähler, den WordPress bei belegtem Dateinamen setzt ("-1"), noch "-scaled" (die
 * verkleinerte Fassung eines Bildes über 2560 px), noch die Grösse.
 *   "…_Mann_Stick-825x1024.webp"             → "…_Mann_Stick"
 *   "…_Mann_Stick-1-scaled.webp"             → "…_Mann_Stick"
 *
 * Die neuen Hoodie-Bilder (seit 23.12.2026) enden auf die Ansicht selbst: "_Frau", "_Mann",
 * "_Freihaengend" — ohne "_4k", ohne "_Stick". Auch dort gehört nichts dahinter zum Namen.
 * Die Regel ist bewusst eng (nur "OneFam_<Land>_Hoodie_<Farbe>_<Ansicht>"), damit sie kein
 * fremdes Bild trifft, und sie nennt "_Nah" mit Absicht nicht: Das Nahbild bleibt rechteckig.
 * Die alten Hoodie-Bilder trifft sie nicht — bei denen folgt auf die Ansicht "_frontal_4k"
 * oder "_4k", und die fängt die erste Regel.
 *   "…_Hoodie_Aloe_Frau-825x1024.webp"       → "…_Hoodie_Aloe_Frau"
 *   "…_Hoodie_Aloe_Freihaengend-1-scaled.webp" → "…_Hoodie_Aloe_Freihaengend"
 * Geprüft wird das in lib/shop/schwebebilder.test.ts.
 */
const HOODIE_NEU = /^(OneFam_[A-Za-z]+_Hoodie_[A-Za-z]+_(?:Frau|Mann|Freihaengend))(?:-\d+)?(?:-scaled)?(?:-\d+x\d+)?\.webp$/;
/** Wie HOODIE_NEU, aber mit dem Nahbild — nur zum Erkennen, nie zum Tauschen (istHoodieBild). */
const HOODIE_NEU_MIT_NAH = /^OneFam_[A-Za-z]+_Hoodie_[A-Za-z]+_(?:Frau|Mann|Nah|Freihaengend)(?:-\d+)?(?:-scaled)?(?:-\d+x\d+)?\.webp$/;

/**
 * Die Logo-Linie (seit 24.12.2026): "OneFam_Logo<Linie>_<Teil>_<Farbe>_<Ansicht>", zum Beispiel
 * "OneFam_LogoBlack_Sweater_Aloe_Mann". Auch hier gehört nichts hinter der Ansicht zum Namen.
 * Die Hoodies der Logo-Linie trifft HOODIE_NEU schon (die Regel nennt kein Land); Sweater und
 * Shirt enden bei den Logos aber auf die Ansicht selbst, OHNE "_Stick" — anders als bei den
 * Ländern. Die Regel verlangt "Logo" am Anfang der Linie, damit sie kein Länderbild trifft, und
 * nennt "_Nah" wieder mit Absicht nicht.
 *   "…_LogoBlack_Sweater_Aloe_Mann-825x1024.webp"        → "…_LogoBlack_Sweater_Aloe_Mann"
 *   "…_LogoMain_Shirt_White_Freihaengend-1-scaled.webp"  → "…_LogoMain_Shirt_White_Freihaengend"
 * Am 24.12.2026 gegen alle 1112 Bildadressen der 18 Produkte geprüft: Sie traf keine.
 */
const LOGO_NEU = /^(OneFam_Logo[A-Za-z]+_(?:Hoodie|Sweater|Shirt)_[A-Za-z]+_(?:Frau|Mann|Freihaengend))(?:-\d+)?(?:-scaled)?(?:-\d+x\d+)?\.webp$/;
/** Wie LOGO_NEU, aber mit dem Nahbild — nur zum Erkennen, nie zum Tauschen (istLogoBild). */
const LOGO_NEU_MIT_NAH = /^OneFam_Logo[A-Za-z]+_(?:Hoodie|Sweater|Shirt)_[A-Za-z]+_(?:Frau|Mann|Nah|Freihaengend)(?:-\d+)?(?:-scaled)?(?:-\d+x\d+)?\.webp$/;

function dateiname(adresse: string): string {
  return adresse.split('?')[0].split('/').pop() ?? '';
}

function stamm(adresse: string): string | null {
  const datei = dateiname(adresse);
  const alt = datei.match(/^(.+?_4k(?:-\d)?)(?:-\d+x\d+)?\.webp$/);
  if (alt) return alt[1];
  const stick = datei.match(/^(.+_Stick)(?:-\d+)?(?:-scaled)?(?:-\d+x\d+)?\.webp$/);
  if (stick) return stick[1];
  const hoodie = datei.match(HOODIE_NEU);
  if (hoodie) return hoodie[1];
  const logo = datei.match(LOGO_NEU);
  return logo ? logo[1] : null;
}

/**
 * Ist das ein Stick-Bild (Shirt und Sweater seit 20.12.2026)? Am Dateinamen erkannt, mit allem,
 * was WordPress anhängt. Gebraucht für das Kachelbild der Länderseite (lib/shop/katalog.ts).
 */
export function istStickBild(adresse: string): boolean {
  return stamm(adresse)?.endsWith('_Stick') ?? false;
}

/**
 * Ist das eines der neuen Hoodie-Bilder (seit 23.12.2026)? Am Dateinamen erkannt, mit allem, was
 * WordPress anhängt; auch das Nahbild zählt. Die alten Hoodie-Bilder ("…_4k") sind es nicht.
 * Seit 24.12.2026 trifft das auch die Hoodies der Logo-Linie ("OneFam_LogoBlack_Hoodie_…") —
 * gewollt, die Regel nennt kein Land.
 * Gebraucht für das Kachelbild der Länderseite (lib/shop/katalog.ts) — wie istStickBild().
 */
export function istHoodieBild(adresse: string): boolean {
  return HOODIE_NEU_MIT_NAH.test(dateiname(adresse));
}

/**
 * Ist das eines der neuen Bilder der Logo-Linie (seit 24.12.2026)? Am Dateinamen erkannt, mit
 * allem, was WordPress anhängt; auch das Nahbild zählt, und Hoodie, Sweater und Shirt gleich.
 * Die alten Logo-Bilder ("logo-black-hoodie-red.webp", "hf_2026….webp") sind es nicht.
 * Gebraucht für das Kachelbild der Kollektionsseite (lib/shop/katalog.ts) — wie istStickBild().
 * Ein Logo-Hoodie ist zugleich ein istHoodieBild(); für Sweater und Shirt braucht es diese Frage.
 */
export function istLogoBild(adresse: string): boolean {
  return LOGO_NEU_MIT_NAH.test(dateiname(adresse));
}

/**
 * Die freistehende Fassung eines Shop-Bildes, wenn es eine gibt — sonst die Adresse unverändert.
 * `klein` für Vorschauleiste, Farbwahl und Warenkorb.
 */
export function schwebeBild(adresse: string, klein = false): string {
  const name = stamm(adresse);
  return name && FREISTEHEND.has(name) ? `${ORDNER}/${name}${klein ? '_k' : ''}.webp` : adresse;
}

/** Alle Namen mit freistehender Fassung — für die Prüfung gegen die Dateien in public/shop/schwebend/. */
export const FREISTEHENDE_NAMEN: readonly string[] = [...FREISTEHEND];
