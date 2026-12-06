import { SITE_NAME, SITE_URL } from '@/lib/seo';
import { DEFAULT_LOCALE, homePath, type Locale } from '@/i18n/routing';

// Strukturierte Daten nach schema.org, ausgegeben als JSON-LD auf der Startseite.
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
