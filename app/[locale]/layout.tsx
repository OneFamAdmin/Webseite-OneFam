import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Geruest from '../geruest';
import { LOCALES, isLocale } from '@/i18n/routing';

// Das Layout aller Seiten MIT Sprache (seit 31.12.2026). Es nimmt die Sprache aus der Adresse
// und gibt sie dem Gerüst. Vorher bestimmte app/layout.tsx sie aus den Kopfzeilen der Anfrage;
// damit war keine Seite vorgebaut (Begründung und Messung dort).
//
// Die Liste der Sprachen steht hier, damit Next.js das Layout für alle vier vorbauen kann.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function SprachLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  // Die Middleware lässt nur die vier Sprachen durch. Hierher kommt eine andere Angabe nur,
  // wenn eine Adresse an der Middleware vorbeiläuft (etwa /gibt-es-nicht.png: Bildendungen
  // sind dort ausgenommen). Dann 404 über app/not-found.tsx.
  if (!isLocale(locale)) notFound();
  return <Geruest locale={locale}>{children}</Geruest>;
}
