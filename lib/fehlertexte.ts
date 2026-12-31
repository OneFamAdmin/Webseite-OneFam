import type { Locale } from '@/i18n/routing';

// Texte der 404-Seite und der Fehlerseite. Sie stehen hier und nicht in messages/, weil beide
// Seiten auch dort greifen, wo es keine Texte aus messages/ gibt: ausserhalb der Sprachstruktur
// (app/not-found.tsx) und wenn das Gerüst selbst ausfällt (app/global-error.tsx).

export const NICHT_GEFUNDEN: Record<Locale, { meta: string; titel: string; text: string; link: string }> = {
  en: { meta: 'Page not found', titel: 'This page does not exist.', text: 'The address may have changed.', link: 'To the home page' },
  de: { meta: 'Seite nicht gefunden', titel: 'Diese Seite gibt es nicht.', text: 'Vielleicht hat sich die Adresse geändert.', link: 'Zur Startseite' },
  fr: { meta: 'Page introuvable', titel: "Cette page n'existe pas.", text: "L'adresse a peut-être changé.", link: "Vers l'accueil" },
  es: { meta: 'Página no encontrada', titel: 'Esta página no existe.', text: 'Puede que la dirección haya cambiado.', link: 'Ir al inicio' },
};

export const STOERUNG: Record<Locale, { titel: string; text: string; nochmal: string; link: string }> = {
  en: { titel: 'That did not work just now.', text: 'The page could not be loaded. Please try again in a moment.', nochmal: 'Try again', link: 'To the home page' },
  de: { titel: 'Das hat gerade nicht geklappt.', text: 'Die Seite konnte nicht geladen werden. Versuch es gleich noch einmal.', nochmal: 'Nochmal versuchen', link: 'Zur Startseite' },
  fr: { titel: "Ça n'a pas fonctionné.", text: "La page n'a pas pu être chargée. Réessaie dans un instant.", nochmal: 'Réessayer', link: "Vers l'accueil" },
  es: { titel: 'Algo no ha funcionado.', text: 'No se ha podido cargar la página. Inténtalo de nuevo en un momento.', nochmal: 'Reintentar', link: 'Ir al inicio' },
};
