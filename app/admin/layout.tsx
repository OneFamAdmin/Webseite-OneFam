import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Geruest from '../geruest';
import { SPRACHE_OHNE_PRAEFIX } from '@/i18n/routing';

// Der Adminbereich ist bereits durch den ADMIN_EMAIL-Abgleich geschützt — Suchmaschinen
// kämen ohnehin nur bis zur Weiterleitung. Trotzdem gehört hier ein ausdrückliches
// noindex hin: sonst erbt /admin den Canonical der Startseite aus dem Root-Layout und
// meldet Google eine Adresse, die es gar nicht geben soll.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: undefined,
  twitter: undefined,
};

// Seit 31.12.2026 reicht app/layout.tsx nur noch durch (Begründung dort); <html>, Schriften und
// Texte bringt darum dieses Layout mit. Der Adminbereich ist deutsch.
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <Geruest locale={SPRACHE_OHNE_PRAEFIX}>{children}</Geruest>;
}
