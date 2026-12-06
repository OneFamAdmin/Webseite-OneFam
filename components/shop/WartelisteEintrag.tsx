'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Button from '@/components/Button';

// Eintrag in die Länder-Warteliste des Shops, als Formular in der Seite (06.12.2026).
//
// Steht auf der Produktseite an der Stelle des Kaufknopfs, wenn das Teil gerade nicht
// vorbestellt werden kann (lib/shop/vorbestellung.ts), und seit 06.12.2026 auf der Seite
// jedes Landes, das es noch nicht gibt (components/shop/WunschLand.tsx). Labis Entscheid vom 06.12.2026:
// "Kauf sperren" — die Seiten bleiben sichtbar, statt "In den Warenkorb" steht der
// Eintrag in die Warteliste.
//
// Es ist DIESELBE Warteliste wie im Fenster der Wunschwand (components/shop/LaenderWand.tsx):
// Snippet 18 im Shop, vom Browser direkt angesprochen — dort steht, warum nicht über
// den Server von onefam.ch (Bremse je IP-Adresse). Bestätigungsmail, doppelte
// Bestätigung und Abmeldelink macht der Shop.

/** Die Länder-Warteliste des Shops (Snippet 18). */
export const WARTELISTE = 'https://shop.onefam.ch/wp-json/onefam/v1/waitlist';

export default function WartelisteEintrag({
  schluessel,
  knopf,
}: {
  /** Unter diesem Namen führt der Shop die Liste (lib/shop/laender.ts, wartelistenSchluessel). */
  schluessel: string;
  /** Eigener Knopftext — die Seite eines Landes ohne Produkte sagt "Ich will die Schweiz" wie die Wunschwand. */
  knopf?: string;
}) {
  const t = useTranslations('shop_laender');
  const tSeiten = useTranslations('shop_seiten');
  const tWarte = useTranslations('waitlist');
  const locale = useLocale();
  const [email, setEmail] = useState('');
  const [zustand, setZustand] = useState<'frei' | 'sendet' | 'ok' | 'fehler'>('frei');

  async function eintragen(ereignis: React.FormEvent) {
    ereignis.preventDefault();
    setZustand('sendet');
    try {
      const antwort = await fetch(WARTELISTE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, country: schluessel, lang: locale }),
      });
      const daten = (await antwort.json().catch(() => null)) as { ok?: boolean } | null;
      setZustand(antwort.ok && daten?.ok === true ? 'ok' : 'fehler');
    } catch {
      setZustand('fehler');
    }
  }

  if (zustand === 'ok') {
    return (
      <p className="font-body text-primary" role="status">
        {t('ok')}
      </p>
    );
  }

  return (
    <form onSubmit={eintragen} className="flex flex-col gap-3">
      <label>
        <span className="sr-only">{t('email')}</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('email')}
          autoComplete="email"
          className="h-12 w-full rounded-[4px] border border-white/20 bg-transparent px-4 font-body text-base text-primary placeholder:text-faint focus:border-gold focus:outline-none"
        />
      </label>
      <Button type="submit" disabled={zustand === 'sendet'} className="w-full disabled:cursor-wait disabled:opacity-60">
        {knopf ?? tSeiten('bescheid_knopf')}
      </Button>
      {/* Derselbe Hinweis wie an der Warteliste der Startseite und im Fenster der Wunschwand. */}
      <p className="font-body text-xs text-faint">{tWarte('hinweis')}</p>
      {zustand === 'fehler' && (
        <p className="font-body text-sm text-secondary" role="alert">
          {t('fehler')}
        </p>
      )}
    </form>
  );
}
