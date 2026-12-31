'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Jahr from './Jahr';
import { homePath, legalPath, type Locale } from '@/i18n/routing';
import Lockup from './Lockup';

type LegalLayoutProps = {
  eyebrow?: string;
  title: string;
  updated?: string;
  lead?: React.ReactNode;
  children: React.ReactNode;
};

/**
 * Self-contained dark/gold chrome for the standalone legal pages
 * (/datenschutz, /agb). Deliberately does NOT reuse the homepage Nav/Footer,
 * whose in-page anchor links (#about, #faq …) would be dead on a sub-route.
 */
export default function LegalLayout({ eyebrow = 'Rechtliches', title, updated, lead, children }: LegalLayoutProps) {
  const t = useTranslations('legal.layout');
  const locale = useLocale() as Locale;
  const home = homePath(locale);

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      {/* top bar */}
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <Link href={home} aria-label="OneFam Home" className="flex items-center">
            <Lockup />
          </Link>
          <Link
            href={home}
            className="inline-flex items-center gap-2 font-body text-sm text-secondary transition-colors duration-[180ms] hover:text-primary"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            {t('zur_startseite')}
          </Link>
        </div>
      </header>

      {/* content */}
      <main className="mx-auto w-full max-w-[720px] flex-1 px-6 py-16 md:py-24">
        <p className="font-body text-sm font-medium uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-[clamp(2.08rem,5.2vw,3.12rem)] font-normal text-primary">
          {title}
        </h1>
        {updated && (
          <p className="mt-4 font-body text-sm text-faint">
            {t('stand_prefix')} {updated}
          </p>
        )}

        {lead && <div className="mt-10 font-body text-lg leading-[1.8] text-secondary">{lead}</div>}

        <div className="mt-10 space-y-10">{children}</div>
      </main>

      {/* slim footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 font-body text-sm">
            <Link href={legalPath(locale, 'datenschutz')} className="text-secondary transition-colors duration-[180ms] hover:text-primary">
              {t('fuss_datenschutz')}
            </Link>
            <Link href={legalPath(locale, 'agb')} className="text-secondary transition-colors duration-[180ms] hover:text-primary">
              {t('fuss_agb')}
            </Link>
            <Link href={home} className="text-secondary transition-colors duration-[180ms] hover:text-primary">
              {t('zur_startseite')}
            </Link>
          </nav>
          <p className="font-body text-xs text-faint">© <Jahr /> OneFam (Einzelfirma, Schweiz)</p>
        </div>
      </footer>
    </div>
  );
}

/* ── typographic helpers for legal content ── */

export function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-xl font-normal text-primary md:text-2xl">
        <span className="text-gold">{n}.</span> {title}
      </h2>
      <div className="space-y-4 font-body text-[15px] leading-[1.8] text-secondary md:text-base">{children}</div>
    </section>
  );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 flex-none rounded-full bg-gold" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function ContactCard() {
  return (
    <div className="rounded-[8px] border border-line bg-surface p-5">
      <p className="font-body text-primary">OneFam (Einzelfirma)</p>
      <p className="font-body">Inhaber: Labinot Bajrami</p>
      <p className="font-body">Riehenstrasse 236, 4058 Basel, Schweiz</p>
      <p className="mt-2 font-body">
        E-Mail:{' '}
        <a href="mailto:info@onefam.ch" className="text-gold transition-colors duration-[180ms] hover:text-gold-hover">
          info@onefam.ch
        </a>
      </p>
      <p className="font-body">
        Telefon:{' '}
        <a href="tel:+41762258058" className="text-gold transition-colors duration-[180ms] hover:text-gold-hover">
          +41 76 225 80 58
        </a>
      </p>
    </div>
  );
}

/**
 * Vertreterin in der EU nach Art. 27 DSGVO (seit 06.12.2026) — Ziffer 1 der
 * Datenschutzerklärung. Gleiche Karte wie die Kontaktkarte darüber, damit beide
 * Anschriften gleich gewichtet dastehen. Die Angaben kommen als Eigenschaft herein
 * und nicht per Import: Diese Datei läuft im Browser, die Quelle (lib/schema.ts)
 * baut daneben die Auszeichnung für Suchmaschinen und gehört nicht ins Browser-Paket.
 */
export function VertreterCard({
  vertretung,
}: {
  vertretung: { name: string; strasse: string; plz: string; ort: string; land: string; email: string };
}) {
  return (
    <div className="rounded-[8px] border border-line bg-surface p-5">
      <p className="font-body text-primary">{vertretung.name}</p>
      <p className="font-body">
        {vertretung.strasse}, {vertretung.plz} {vertretung.ort}, {vertretung.land}
      </p>
      <p className="mt-2 font-body">
        E-Mail:{' '}
        <a
          href={`mailto:${vertretung.email}`}
          className="text-gold transition-colors duration-[180ms] hover:text-gold-hover"
        >
          {vertretung.email}
        </a>
      </p>
    </div>
  );
}
