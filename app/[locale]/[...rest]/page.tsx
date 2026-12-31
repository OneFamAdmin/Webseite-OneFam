import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ohneInhaltMetadata } from '@/lib/seo';
import { isLocale } from '@/i18n/routing';

// Fängt jede Adresse mit Sprache, zu der es keine Seite gibt (etwa /de/a/b), und zeigt die
// 404-Seite in dieser Sprache (app/[locale]/not-found.tsx). Ohne diese Datei landete so eine
// Adresse bei app/not-found.tsx, und die ist immer deutsch.
// Einstellige Adressen (/de/irgendwas) fängt weiter app/[locale]/[kategorie]/page.tsx.
type Props = { params: Promise<{ locale: string; rest: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? ohneInhaltMetadata(locale, 'fehlt') : {};
}

export default function Rest() {
  notFound();
}
