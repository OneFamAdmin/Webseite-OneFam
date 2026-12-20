import { SITE_NAME, SITE_URL } from '@/lib/seo';
import { DEFAULT_LOCALE, homePath, type Locale } from '@/i18n/routing';

// Strukturierte Daten nach schema.org, ausgegeben als JSON-LD auf der Startseite
// und seit 06.12.2026 auch auf den Shop-Seiten (Product, BreadcrumbList,
// CollectionPage — unten in dieser Datei, mit den Regeln zu Preis und Kaufstand).
//
// Bis zum 10.08.2026 hatte die Seite davon nichts. Suchmaschinen mussten aus dem
// Fliesstext erraten, wer OneFam ist, wo die Firma sitzt und was die FAQ-Abschnitte
// bedeuten. Drei Typen decken das ab:
//
//   Organization  Wer wir sind. Verbindet Name, Anschrift, Kontakt und die
//                 Social-Profile zu einer Einheit.
//   WebSite       Die Seite selbst, mit Sprache und Verweis auf die Organisation.
//   FAQPage       Die sechs Fragen aus dem FAQ-Abschnitt. Google zeigt dafür seit
//                 2023 nur noch bei behördlichen und medizinischen Seiten eigene
//                 Suchergebnisse an — die Auszeichnung hilft trotzdem beim
//                 Verstehen der Seite und kostet nichts.
//
// ACHTUNG bei den Firmendaten unten: Sie stehen bewusst hier und nicht in den
// Übersetzungsdateien. Anschrift und Telefonnummer sind Tatsachen und dürfen
// sich nicht je nach Sprache unterscheiden — im Impressum steht der Ort übersetzt
// (Basel, Bäle, Basilea), und genau das darf hier nicht passieren. Wer das
// Impressum ändert, ändert diese Werte mit.
// Exportiert seit 18.10.2026: die Bestätigungsmail der Warteliste nennt den
// Absender mit Anschrift (Pflicht für geschäftliche Mails) und nimmt ihn von hier.
export const FIRMA = {
  rechtsform: 'OneFam — Einzelfirma, Schweiz',
  inhaber: 'Labinot Bajrami',
  strasse: 'Riehenstrasse 236',
  plz: '4058',
  ort: 'Basel',
  land: 'CH',
  email: 'info@onefam.ch',
  telefon: '+41762258058',
};

// Vertreterin in der EU nach Art. 27 DSGVO (seit 06.12.2026).
// OneFam sitzt in der Schweiz und liefert regelmässig an Kunden in der EU. Dafür
// verlangt die DSGVO eine Vertretung in einem Mitgliedstaat, in dem Kunden wohnen;
// Name und Kontaktdaten gehören in die Datenschutzerklärung (Art. 13 Abs. 1 lit. a).
// Benannt ist eine Privatperson — Art. 4 Nr. 17 DSGVO lässt das ausdrücklich zu.
// Sie ist mit der Veröffentlichung von Name und Anschrift einverstanden; eine eigene
// E-Mail-Adresse hat sie nicht, deshalb steht hier eine Adresse des Inhabers.
// Die schriftliche Bestellung liegt nur lokal (docs/privat/vertraege/).
//
// Steht aus demselben Grund hier wie FIRMA: Tatsachen dürfen sich nicht je Sprache
// unterscheiden. Angezeigt wird sie in Ziffer 1 der Datenschutzerklärung über den
// Block { "art": "vertreter" } (components/LegalDoc.tsx). Wer die Vertretung
// beendet, nimmt den Block und die zwei Absätze darum in ALLEN vier Dateien
// messages/legal/<sprache>.json heraus — nicht nur diesen Eintrag.
export const EU_VERTRETUNG = {
  name: 'N. Bajrami',
  strasse: 'Werderstrasse 34',
  plz: '79618',
  ort: 'Rheinfelden',
  land: 'Deutschland',
  email: 'labinot.bajrami@t-online.de',
};

const SOCIAL = [
  'https://www.instagram.com/onefam_official/',
  'https://www.facebook.com/profile.php?id=61568690728641',
  // Der Shop gehört zur selben Marke (seit 19.11.2026 hier, damit beide verbunden sind).
  'https://shop.onefam.ch/',
];

export type FaqEintrag = { question: string; answer: string };

/** Feste Kennung, damit WebSite auf dieselbe Organisation zeigen kann. */
const ORGANISATION_ID = `${SITE_URL}/#organisation`;

export function organisationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANISATION_ID,
    name: SITE_NAME,
    legalName: FIRMA.rechtsform,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo-white.png`,
    email: FIRMA.email,
    telephone: FIRMA.telefon,
    founder: { '@type': 'Person', name: FIRMA.inhaber },
    // Seit 19.11.2026: Sprachen, Kontaktweg und der Shop als Teil derselben Marke.
    // Hilft Suchmaschinen und KI-Diensten, onefam.ch und shop.onefam.ch als EIN
    // Unternehmen zu lesen statt als zwei fremde Seiten.
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: FIRMA.email,
      availableLanguage: ['de', 'en', 'fr', 'es'],
    },
    brand: { '@type': 'Brand', name: SITE_NAME, logo: `${SITE_URL}/assets/logo-white.png` },
    address: {
      '@type': 'PostalAddress',
      streetAddress: FIRMA.strasse,
      postalCode: FIRMA.plz,
      addressLocality: FIRMA.ort,
      addressCountry: FIRMA.land,
    },
    sameAs: SOCIAL,
  };
}

export function webseiteSchema(locale: Locale, beschreibung: string) {
  const url = locale === DEFAULT_LOCALE ? SITE_URL : `${SITE_URL}${homePath(locale)}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url,
    description: beschreibung,
    inLanguage: locale,
    publisher: { '@id': ORGANISATION_ID },
  };
}

export function faqSchema(eintraege: FaqEintrag[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: eintraege.map((eintrag) => ({
      '@type': 'Question',
      name: eintrag.question,
      acceptedAnswer: { '@type': 'Answer', text: eintrag.answer },
    })),
  };
}

/**
 * Das script-Element für strukturierte Daten. Das Ersetzen von < verhindert, dass ein
 * Text mit spitzer Klammer das Element vorzeitig schliesst; JSON-LD erlaubt die
 * Escape-Schreibweise. (Die Startseite hat dieselbe Funktion noch lokal.)
 */
export function jsonLd(daten: object) {
  return { __html: JSON.stringify(daten).replace(/</g, '\\u003c') };
}

/** Der Weg zur Seite (Start › Nach Land shoppen › Albanien › Albanien Hoodie). Adressen absolut. */
export function brotkrumenSchema(stufen: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: stufen.map((stufe, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: stufe.name,
      item: stufe.url,
    })),
  };
}

/**
 * Wie Google den Kaufstand lesen soll (06.12.2026).
 *   vorbestellbar  PreOrder   — bezahlte Vorbestellung in einer offenen Runde
 *   gesperrt       OutOfStock — gerade nicht bestellbar (keine Runde, Runde geplant,
 *                               in Herstellung, beendet)
 * Bewusst nie InStock: Es liegt keine Ware am Lager, hergestellt wird nach der Runde.
 * Eine Angabe "auf Lager" wäre ein Versprechen, das die AGB (Ziffer 4) verneinen.
 */
export type SchemaVerfuegbarkeit = 'PreOrder' | 'OutOfStock';

/**
 * Versand und Rückgabe in den Produktdaten (seit 12.12.2026).
 *
 * Bis dahin meldete die Search Console auf allen Händlereinträgen „shippingDetails
 * fehlt“ und „hasMerchantReturnPolicy fehlt“ (gemessen 19.11.2026, 21 Einträge).
 * Zurückgestellt war das, solange das Widerrufsrecht offen war; seit 21.11.2026 gilt
 * es für EU und EWR, und am 12.12.2026 hat Labi den Einbau freigegeben.
 *
 * NICHTS HIER IST EINE EIGENE REGEL. Jede Angabe steht schon in den Rechtstexten des
 * Shops, und dort gilt sie — hier wird sie nur für Suchmaschinen abgeschrieben:
 *
 *   Versand     Versandzonen in WooCommerce (Zone 2 Deutschland, 3 Schweiz &
 *               Liechtenstein, 4–6 übrige EU), Versandrichtlinie (Snippet 11) und die
 *               Klappe „Versand und Rückgabe“ der Produktseite (Snippet 69).
 *               Deutschland 7,00 €, übrige EU-Länder 15,00 €, Schweiz und
 *               Liechtenstein CHF 9.00 — Pauschale je Bestellung (docs/stand.md).
 *   Rückgabe    Rückgabe- und Widerrufsrichtlinie (Snippet 11, 42, 117), AGB Ziffer 5:
 *               EU und EWR 14 Tage ab Erhalt, ohne Angabe von Gründen; die Kundschaft
 *               trägt die unmittelbaren Kosten der Rücksendung; erstattet wird alles,
 *               auch der Versand. Zurück an Basel oder an die Adresse in Rheinfelden
 *               (Baden) — aus der EU nach Deutschland (kein Zoll), aus Liechtenstein
 *               nach Basel. Schweiz: kein Widerruf und keine Rückgabe bei
 *               Meinungsänderung oder falscher Grösse oder Farbe.
 *
 * WER EINE DIESER STELLEN ÄNDERT, ÄNDERT DIESE DATEI MIT — und umgekehrt. Sonst
 * verspricht Google etwas, das die AGB nicht halten (CLAUDE.md, Arbeitsregel 7).
 *
 * Bewusst NICHT angegeben: die Lieferzeit (deliveryTime). Hergestellt wird in
 * Vorbestellrunden; wann geliefert wird, hängt am Ende der Runde (spätestens acht
 * Wochen danach, AGB Ziffer 4) und nicht am Tag der Bestellung. Eine feste Zahl von
 * Tagen wäre ein Versprechen, das es so nicht gibt. Google führt die Angabe nur als
 * empfohlen, nicht als Pflicht.
 */

/** Die 27 Mitgliedstaaten der EU (ISO 3166-1). Nur in sie geht der Versand aus Deutschland. */
const EU = new Set([
  'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU',
  'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK',
]);

/** Versandpauschalen je Bestellung, wie in den Versandzonen des Shops. */
const VERSAND = {
  schweizLiechtenstein: { betrag: 9, waehrung: 'CHF' },
  deutschland: { betrag: 7, waehrung: 'EUR' },
  uebrigeEu: { betrag: 15, waehrung: 'EUR' },
} as const;

/** Frist für Widerruf und Rückgabe in Tagen ab Erhalt der Ware (EU und EWR). */
const WIDERRUF_TAGE = 14;

/**
 * Versandkosten eines Angebots, je Gruppe von Lieferländern. Ein Land, das hier in
 * keine Gruppe fällt (etwa ein Nicht-EU-Land, das der Shop eines Tages dazunimmt),
 * bekommt KEINE Angabe — lieber keine als eine erfundene. Dann hier eine Gruppe
 * ergänzen, mit dem Betrag aus der neuen Versandzone.
 */
function versandAngaben(laender: string[]) {
  const gruppe = (codes: string[], satz: { betrag: number; waehrung: string }) =>
    codes.length === 0
      ? []
      : [
          {
            '@type': 'OfferShippingDetails',
            shippingRate: { '@type': 'MonetaryAmount', value: satz.betrag, currency: satz.waehrung },
            shippingDestination: codes.map((land) => ({ '@type': 'DefinedRegion', addressCountry: land })),
          },
        ];
  return [
    ...gruppe(laender.filter((l) => l === 'CH' || l === 'LI'), VERSAND.schweizLiechtenstein),
    ...gruppe(laender.filter((l) => l === 'DE'), VERSAND.deutschland),
    ...gruppe(laender.filter((l) => l !== 'DE' && EU.has(l)), VERSAND.uebrigeEu),
  ];
}

/**
 * Rückgaberegeln eines Angebots, je Gruppe von Lieferländern (gleicher Grundsatz wie
 * beim Versand: ein Land ohne Gruppe bekommt keine Angabe).
 *
 * Schweiz als MerchantReturnNotPermitted: Das trifft den Fall, den Google meint —
 * Rückgabe, weil das Teil nicht gefällt. Die gesetzlichen Rechte bei mangelhafter
 * Ware (Rückgaberichtlinie Ziffer 3) berührt das nicht; dafür hat schema.org hier
 * keine eigene Angabe, und eine Einschränkung verspricht nichts, was die AGB verneinen.
 */
function rueckgabeAngaben(laender: string[]) {
  const frist = (codes: string[], zurueckNach: string) =>
    codes.length === 0
      ? []
      : [
          {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: codes,
            returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
            merchantReturnDays: WIDERRUF_TAGE,
            returnMethod: 'https://schema.org/ReturnByMail',
            // "Sie tragen die unmittelbaren Kosten der Rücksendung der Waren."
            returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
            // Erstattet werden alle Zahlungen einschliesslich der Lieferkosten.
            refundType: 'https://schema.org/FullRefund',
            // Wohin die Ware zurückgeht: aus der EU nach Rheinfelden (DE), aus
            // Liechtenstein nach Basel (CH).
            returnPolicyCountry: zurueckNach,
          },
        ];
  return [
    ...(laender.includes('CH')
      ? [
          {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: 'CH',
            returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
          },
        ]
      : []),
    // Liechtenstein gehört zum EWR: gleiches Widerrufsrecht wie in der EU.
    ...frist(laender.filter((l) => l === 'LI'), 'CH'),
    ...frist(laender.filter((l) => EU.has(l)), 'DE'),
  ];
}

/**
 * Lieferdatum einer Vorbestellung für Google (seit 12.12.2026), als `availabilityStarts`
 * im Angebot — so liest das Merchant Center sein Pflichtfeld `availability_date`:
 * „Für Vorbestellungen … muss das Datum angegeben werden, ab dem geliefert wird“, sonst
 * erscheint das Produkt weder in Anzeigen noch in kostenlosen Einträgen
 * (support.google.com/merchants/answer/6324470 und 6386198).
 *
 * Genommen wird der Liefertermin der Runde (AGB Ziffer 4: „spätestens“). Er steht auf
 * der Produktseite sichtbar unter dem Knopf („Lieferung spätestens am …“,
 * VorbestellHinweis) — Google verlangt, dass das Datum dort steht. Ein früheres Datum
 * wäre ein Versprechen, das die AGB nicht machen.
 *
 * Mit Uhrzeit und Zeitzone, weil Google ohne sie Mitternacht UTC annimmt — in Basel
 * wäre das schon 01:00 oder 02:00 des Tages. Mitternacht in Zürich, Versatz aus der
 * Zeitzonen-Datenbank, damit Sommer- und Winterzeit stimmen.
 *
 * Google nimmt höchstens ein Jahr im Voraus. Liegt der Termin weiter weg, fehlt die
 * Angabe lieber, als dass Google das ganze Produkt ablehnt; dann gehört die Runde
 * angesehen, nicht diese Funktion.
 */
export function lieferdatumFuerGoogle(liefertermin: string, heute: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(liefertermin) || !/^\d{4}-\d{2}-\d{2}$/.test(heute)) return null;
  const tage = (Date.parse(`${liefertermin}T00:00:00Z`) - Date.parse(`${heute}T00:00:00Z`)) / 86_400_000;
  if (tage < 0 || tage > 365) return null;
  // 00:00 UTC ist in Zürich 01:00 oder 02:00 desselben Tages — beide vor der
  // Umstellung um 02:00 bzw. 03:00, also derselbe Versatz wie um Mitternacht.
  const versatz =
    new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Zurich', timeZoneName: 'longOffset' })
      .formatToParts(new Date(`${liefertermin}T00:00:00Z`))
      .find((teil) => teil.type === 'timeZoneName')
      ?.value.replace('GMT', '') || '+00:00';
  return `${liefertermin}T00:00:00${versatz}`;
}

/**
 * Produktdaten für Suchmaschinen (Plan docs/plan-zusammenfuehrung-onefam.md, Schritt 4).
 *
 * PREISE: nur, was der Katalog liefert — CHF aus WooCommerce, EUR als Festpreis.
 * Fehlt der EUR-Festpreis (eur === null), gibt es KEIN EUR-Angebot; umgerechnet wird
 * nie (82,50 / 71,50 / 44,00 ist ein Fehlerbild, kein Preis — CLAUDE.md, Preise).
 * Kosten die Varianten verschieden viel, steht der niedrigste Preis als "ab"-Preis
 * (AggregateOffer).
 */
export function produktSchema({
  name,
  beschreibung,
  url,
  bilder,
  slug,
  kategorie,
  farben,
  groessen,
  chf,
  eur,
  verfuegbarkeit,
  lieferlaenderEur,
  lieferdatum = null,
}: {
  name: string;
  beschreibung: string;
  url: string;
  bilder: string[];
  slug: string;
  kategorie: string | null;
  farben: string[];
  groessen: string[];
  /** Niedrigster und höchster Preis über alle Varianten. */
  chf: { von: number; bis: number };
  /** null: auf mindestens einer Variante fehlt der Festpreis — dann kein EUR-Angebot. */
  eur: { von: number; bis: number } | null;
  verfuegbarkeit: SchemaVerfuegbarkeit;
  /** Lieferländer ausser Schweiz und Liechtenstein (ISO-Kürzel) — dorthin gilt der EUR-Preis. */
  lieferlaenderEur: string[];
  /**
   * Nur bei PreOrder: lieferdatumFuerGoogle(...) — ohne Datum lehnt das Merchant Center
   * eine Vorbestellung ab. Bei OutOfStock bewusst nichts.
   */
  lieferdatum?: string | null;
}) {
  const angebot = (waehrung: 'CHF' | 'EUR', preis: { von: number; bis: number }, laender: string[]) => {
    const versand = versandAngaben(laender);
    const rueckgabe = rueckgabeAngaben(laender);
    return {
      ...(preis.von === preis.bis
        ? { '@type': 'Offer', price: preis.von.toFixed(2) }
        : { '@type': 'AggregateOffer', lowPrice: preis.von.toFixed(2), highPrice: preis.bis.toFixed(2) }),
      priceCurrency: waehrung,
      url,
      availability: `https://schema.org/${verfuegbarkeit}`,
      ...(verfuegbarkeit === 'PreOrder' && lieferdatum ? { availabilityStarts: lieferdatum } : {}),
      itemCondition: 'https://schema.org/NewCondition',
      // Ausgeschrieben statt als Verweis auf die Kennung der Startseite: Verweise gelten nur
      // innerhalb EINER Seite, und die Organisation steht nur auf der Startseite.
      seller: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      // ISO-Kürzel der Länder, in die zu diesem Preis geliefert wird.
      ...(laender.length > 0 ? { eligibleRegion: laender } : {}),
      // Versand und Rückgabe für genau diese Länder (seit 12.12.2026, Begründung oben).
      ...(versand.length > 0 ? { shippingDetails: versand } : {}),
      ...(rueckgabe.length > 0 ? { hasMerchantReturnPolicy: rueckgabe } : {}),
    };
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: beschreibung,
    url,
    sku: slug,
    image: bilder.map(bildAdresse),
    brand: { '@type': 'Brand', name: SITE_NAME },
    ...(kategorie ? { category: kategorie } : {}),
    ...(farben.length > 0 ? { color: farben.join(', ') } : {}),
    ...(groessen.length > 0 ? { size: groessen.join(', ') } : {}),
    audience: { '@type': 'PeopleAudience', suggestedGender: 'unisex' },
    offers: [
      angebot('CHF', chf, ['CH', 'LI']),
      ...(eur ? [angebot('EUR', eur, lieferlaenderEur)] : []),
    ],
  };
}

/**
 * Bildadresse mit Domain (20.12.2026). Die freistehenden Fassungen liegen auf onefam.ch und kommen
 * aus lib/shop/schwebebilder.ts als Pfad (`/shop/schwebend/…`); Bilder des Shops kommen mit Domain.
 * In den strukturierten Daten stand deshalb bei jedem schwebenden Bild ein blosser Pfad — live
 * gemessen am 20.12.: Produktseite des Hoodies ein Bild mit Domain und eins ohne, Albanien-Sweater
 * nach dem Umhängen alle zehn ohne, Länderseite Albanien alle drei ohne. Alle anderen Adressen hier
 * sind absolut; darauf, dass ein Leser den Pfad gegen die Seite auflöst, soll sich das Bild nicht
 * verlassen.
 */
function bildAdresse(adresse: string): string {
  return adresse.startsWith('/') ? `${SITE_URL}${adresse}` : adresse;
}

/** Eine Länderseite oder Kollektion als Liste ihrer Produkte. */
export function kollektionSchema({
  name,
  beschreibung,
  url,
  produkte,
}: {
  name: string;
  beschreibung: string;
  url: string;
  produkte: { name: string; url: string; bild: string | null }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description: beschreibung,
    url,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: produkte.length,
      itemListElement: produkte.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: p.url,
        ...(p.bild ? { image: bildAdresse(p.bild) } : {}),
      })),
    },
  };
}
