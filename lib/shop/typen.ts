// lib/shop/typen.ts
//
// Die Form der Shop-Daten auf onefam.ch (Probeaufbau seit 20.11.2026).
//
// Der Shop kommt in die Landing Page (docs/plan-zusammenfuehrung-onefam.md):
// onefam.ch zeigt Produkte, Warenkorb und später die Kasse, WooCommerce bleibt
// unsichtbar im Hintergrund. Diese Typen sind die Grenze zwischen beiden — alles,
// was die Seiten brauchen, und nichts von dem, wie WooCommerce es intern ablegt.
// Die Quelle (seit 20.11.2026 der eigene Katalog-Endpunkt im Shop, Snippet 114)
// steckt allein in lib/shop/katalog.ts.

import type { Vorbestellung } from './vorbestellung';

export type Waehrung = 'CHF' | 'EUR';

export type Bild = {
  /** Grosse Fassung von WordPress (z. B. 825 x 1024) — nicht das 2,3-MB-Original. */
  src: string;
  /** Kleine quadratische Fassung (300 x 300) für Vorschaubildchen. */
  klein: string;
  alt: string;
};

export type Farbe = {
  /** So heisst die Farbe in WooCommerce und in der Bestellung, z. B. "Heather Grey". */
  name: string;
  /**
   * Galerie dieser Farbe, in der Reihenfolge aus WooCommerce. Bei den Drucken (Hoodie, Logo-Linien)
   * beginnt sie mit dem freihängenden Teil, bei den Stick-Bildern von Shirt und Sweater (seit
   * 20.12.2026) mit dem Modell — das freihängende Teil steht dort zuletzt.
   */
  bilder: Bild[];
  /**
   * Das freihängende Teil in genau dieser Farbe (das Variantenbild aus WooCommerce) — für die
   * Farbwahl. null nur, wenn die Farbe gar kein Bild hat. Regel: lib/shop/farbbilder.ts.
   */
  muster: Bild | null;
};

export type Variante = {
  /** WooCommerce-Variations-ID — genau sie geht in den Warenkorb. */
  id: number;
  farbe: string;
  groesse: string;
  /** Preis in CHF, wie in WooCommerce eingetragen. */
  chf: number;
  /**
   * EUR-Festpreis aus der CURCY-Meta `_regular_price_wmcp`.
   * null heisst: fehlt. Dann wird NICHT umgerechnet — 82,50 / 71,50 / 44,00 ist
   * kein Preis, sondern das Fehlerbild eines fehlenden Festpreises (CLAUDE.md, Preise).
   */
  eur: number | null;
  lieferbar: boolean;
};

export type Produkt = {
  id: number;
  slug: string;
  name: string;
  /**
   * Beschreibung samt Grössentabelle, Material und Versand — dasselbe HTML, das
   * der Shop über den Filter the_content erzeugt (Snippets 61, 62, 68, 69, 71),
   * in der Sprache der Seite. Am 20.11.2026 für alle 18 Produkte gegen die
   * Shop-Seite verglichen: gleicher Text.
   */
  beschreibungHtml: string;
  /**
   * Derselbe Inhalt, in seine Teile zerlegt (seit 21.11.2026, für die Reiter der
   * Produktseite): die Zeile zum Stück ("Wie es sich trägt: …"), die Erzählung zum
   * Motiv und die drei Klappen des Shops (Grössentabelle, Material, Versand).
   * Lässt sich das HTML nicht zerlegen, steht alles in `erzaehlung`.
   */
  abschnitte: { stueck: string | null; erzaehlung: string | null; klappen: { titel: string; html: string }[] };
  /**
   * Lieferzeit-Zeile in der Sprache der Seite (Shop-Snippet 102).
   * Seit 06.12.2026 NICHT MEHR ANGEZEIGT: Sie nannte die Lieferzeit von Shirt-King
   * ("3-7 Werktage"), und PodOS ist getrennt. Den Liefertermin nennt seither die
   * Vorbestellrunde (lib/shop/vorbestellung.ts). Das Feld bleibt, solange der
   * Katalog es liefert.
   */
  lieferzeit: string | null;
  kategorie: { slug: string; name: string } | null;
  farben: Farbe[];
  groessen: string[];
  varianten: Variante[];
  /** Vorauswahl der Farbe — die Farbe des ersten Bildes in WooCommerce. */
  startFarbe: string;
  /**
   * Das erste Produktbild als JPEG für Link-Vorschauen (seit 06.12.2026), 825 x 1024.
   * Die Produktbilder sind WebP, und WhatsApp zeigt WebP-Vorschauen unzuverlässig
   * (lib/seo.ts). Der Shop hält dafür je Hauptbild ein JPEG vor (Snippet 65:
   * wp-content/uploads/og-jpg/<Bild-ID>-825-f1.jpg; am 06.12.2026 für alle 18 Produkte
   * mit 200 gemessen). null: Das Produkt hat kein Bild.
   * ACHTUNG: Das JPEG entstand beim Aufruf der ALTEN Produktseite, und die ist seit
   * 24.11.2026 abgeschaltet (Snippet 118). Für ein neues Produkt gibt es es also nicht
   * von selbst — deshalb prüft die Produktseite die Adresse, bevor sie sie nennt.
   */
  vorschauJpg: string | null;
};

/** Ein Produkt als Kachel auf einer Länder- oder Kollektionsseite. */
export type KachelProdukt = {
  slug: string;
  name: string;
  chf: number;
  /** EUR-Festpreis; null, wenn er auf einer Variante fehlt — dann wird in EUR kein Preis gezeigt. */
  eur: number | null;
  /** false, wenn die Varianten verschieden viel kosten — dann steht "ab" vor dem Preis. */
  einheitlich: boolean;
  /** Anzahl Farben, in denen es das Teil gibt. */
  farben: number;
  /**
   * Kachelbild: ein Stick-Produktbild oder ein neues Hoodie-Produktbild (seit 23.12.2026) des
   * Shops, sonst das von Hand gewählte Bild (lib/shop/kachelbilder.ts), sonst das Produktbild.
   */
  bild: string;
  /**
   * Produktbild aus WooCommerce — für den Einstieg der Länderseite. Bei den Logo-Linien das
   * freihängende Teil, bei den Stick-Produkten (Shirt, Sweater seit 20.12.2026) und den Hoodies der
   * vier Länder (seit 23.12.2026, sobald im Shop umgehängt) ein Modellbild.
   */
  produktbild: string | null;
  /** Dasselbe Bild als JPEG für Link-Vorschauen — siehe Produkt.vorschauJpg. */
  vorschauJpg: string | null;
};

/**
 * Der Erzähltext eines Motivs aus Shop-Snippet 68, in Abschnitte geteilt.
 * Aufbau dort für alle Motive gleich: zuletzt "Für wen", davor "Das Zeichen",
 * davor die Erzählung (ein oder zwei Absätze).
 */
export type MotivText = {
  erzaehlung: string[];
  zeichen: string;
  fuer: string;
  schluss: string;
  /** Die beiden Überschriften aus Snippet 68 ("Das Zeichen.", "Für wen."). */
  titel: { zeichen: string; fuer: string } | null;
};

/** Eine Länderseite (Albanien …) oder Kollektion (Logo-Linien). */
export type Kategorie = {
  slug: string;
  /** Name aus WooCommerce in der Sprache der Seite (Shop-Snippet 57). */
  name: string;
  /** Kategorietext aus Shop-Snippet 70, in der Sprache der Seite. */
  text: string | null;
  motiv: MotivText | null;
  /** Versand und Rückgabe: Titel und Text der dritten Klappe der Produktseite (Shop-Snippet 69). */
  versand: { titel: string; html: string } | null;
  produkte: KachelProdukt[];
};

/** Der Warenkorb, so wie onefam.ch ihn anzeigt. Beträge in Rappen bzw. Cent. */
export type Warenkorb = {
  waehrung: Waehrung | string;
  positionen: {
    key: string;
    id: number;
    name: string;
    farbe: string;
    groesse: string;
    menge: number;
    bild: string | null;
    einzelpreis: number;
    summe: number;
  }[];
  anzahl: number;
  zwischensumme: number;
  versand: number | null;
  total: number;
  land: string;
  laender: string[];
  fehler: string[];
  /** Die offene Vorbestellrunde, wenn ALLE Teile im Warenkorb zu ihr gehören (lib/shop/vorbestellung.ts). */
  vorbestellung: Vorbestellung | null;
  /** true: mindestens ein Teil kann gerade nicht bestellt werden — dann führt kein Weg zur Kasse. */
  gesperrt: boolean;
};
