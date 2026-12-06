'use client';

import { useLocale, useTranslations } from 'next-intl';
import { datumText, type Vorbestellung } from '@/lib/shop/vorbestellung';

// Die Bedingungen der Vorbestellung, an EINER Stelle formuliert (06.12.2026) und an
// drei Stellen gezeigt: unter dem Knopf der Produktseite, im Warenkorb und an der
// Kasse direkt vor dem Bestellknopf.
//
// Warum an allen dreien: Der Kunde zahlt im Voraus und wartet. Wie lange höchstens,
// und was geschieht, wenn die Mindestmenge nicht zusammenkommt, muss er wissen, BEVOR
// er sich bindet — nicht erst aus den AGB (Art. 6 Abs. 1 lit. g und Art. 8 Abs. 2
// RL 2011/83/EU: Liefertermin vor Vertragsschluss, an der Kasse klar und hervorgehoben
// unmittelbar vor der Bestellung).
//
// Dieselben drei Aussagen stehen in der Bestellbestätigung des Shops
// (docs/shop-snippets/onefam-vorbestellung.php, onefam_vb_mailtexte) und in den AGB
// des Shops, Ziffer 4. Wer hier den Sinn ändert, ändert ihn dort mit — sonst
// verspricht die Seite etwas anderes als der Vertrag (CLAUDE.md, Arbeitsregel 7).
//
// Bewusst ohne Zähler und ohne ablaufende Uhr: Die Seite nennt Tage, sie drängt nicht.
//
// GRUPPEN (seit 06.12.2026 abends): Hergestellt wird je Gruppe ab ihrer Mindestmenge —
// der Hoodie für sich, Shirt und Sweater zusammen (lib/shop/vorbestellung.ts). Auf der
// Produktseite steht deshalb EIN Satz, im Warenkorb je Gruppe einer. Eine Gruppe, die
// die Seite nicht kennt, bekommt den allgemeinen Satz.

/** Der Satz zur Mindestmenge je Gruppe (messages, shop_seiten). */
const SATZ = { hoodie: 'vb_ablauf_hoodie', shirt_sweater: 'vb_ablauf_shirt_sweater' } as const;

export default function VorbestellHinweis({ vb, className = '' }: { vb: Vorbestellung; className?: string }) {
  const t = useTranslations('shop_seiten');
  const locale = useLocale();
  const ende = datumText(vb.ende, locale);
  const liefertermin = datumText(vb.liefertermin, locale);

  return (
    <div className={className}>
      <p className="font-body text-sm text-primary">{t('vb_titel', { ende })}</p>
      <p className="mt-2 font-body text-sm leading-[1.6] text-secondary">
        {vb.gruppen.map((g) => (
          <span key={g.id}>{t(SATZ[g.id as keyof typeof SATZ] ?? 'vb_ablauf', { schwelle: g.schwelle })} </span>
        ))}
        <span className="text-primary">{t('vb_lieferung', { liefertermin })}</span>
      </p>
      <p className="mt-2 font-body text-sm leading-[1.6] text-secondary">
        {t('vb_erstattung', { ende })}
      </p>
    </div>
  );
}
