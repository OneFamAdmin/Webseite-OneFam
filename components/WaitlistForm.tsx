'use client';

import React from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Mail, Check, Loader2, User } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Button from './Button';
import { joinWaitlist, type WaitlistState } from '@/app/actions/join';

const INITIAL: WaitlistState = { status: 'idle', message: '' };

function SubmitButton() {
  const { pending } = useFormStatus();
  const t = useTranslations('waitlist');
  return (
    <Button
      type="submit"
      variant="primary"
      disabled={pending}
      className="w-full disabled:cursor-default disabled:opacity-60 disabled:hover:scale-100"
    >
      {pending ? (
        <>
          <Loader2 size={18} className="animate-spin" /> {t('sendet')}
        </>
      ) : (
        t('senden')
      )}
    </Button>
  );
}

/** Warteliste — bewusst ein reines E-Mail-Signup: kein Konto, keine Teilnahme,
 *  kein Gewinnversprechen. Der Draw-Funnel (JoinForm) ist bis zur rechtlichen
 *  Prüfung geparkt, siehe docs/handover-shop-pool.md §3.
 *
 *  Seit 18.10.2026 mit doppelter Bestätigung: Nach dem Absenden ist man noch
 *  NICHT auf der Liste, sondern bekommt eine Mail mit Link. Die Erfolgsmeldung
 *  sagt deshalb "schau in dein Postfach", nicht "du bist drin". Die Sprache geht
 *  als verstecktes Feld mit, damit die Mail in derselben Sprache kommt. */
export default function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [state, formAction] = useActionState(joinWaitlist, INITIAL);
  const t = useTranslations('waitlist');
  const locale = useLocale();

  if (state.status === 'ok') {
    return (
      <div className="rounded-[10px] border border-line bg-surface p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40">
          <Check size={24} strokeWidth={2} className="text-gold" />
        </div>
        <p className="mt-4 font-serif text-2xl font-normal text-primary">{t('ok_titel')}</p>
        <p className="mt-2 font-body text-sm leading-relaxed text-secondary">
          {t('ok_vor')} <span className="text-primary">{state.message}</span>
          {t('ok_nach')}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-4">
      <input type="hidden" name="sprache" value={locale} />
      {/* Köder für Formular-Roboter (seit 31.12.2026). Ein Mensch sieht dieses Feld nicht und kommt
          mit der Tastatur nicht hinein; ein Roboter, der alle Felder ausfüllt, füllt auch dieses.
          Dann tut app/actions/join.ts so, als sei alles gut, verschickt aber nichts. Ohne den Köder
          konnte ein Roboter über dieses Formular Bestätigungsmails an beliebige fremde Adressen
          auslösen, in OneFams Namen. Der Name des Feldes ist mit Absicht nichtssagend: Auf
          „website“ oder „url“ springt das automatische Ausfüllen mancher Browser an. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Bitte leer lassen
          <input type="text" name="of_feld" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      {!compact && (
        <div>
          <label htmlFor="wl-name" className="mb-2 block font-body text-sm text-secondary">
            {t('name_label')} <span className="text-faint">{t('name_optional')}</span>
          </label>
          <div className="relative">
            <User
              size={18}
              strokeWidth={1.6}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint"
            />
            <input
              id="wl-name"
              name="name"
              type="text"
              maxLength={40}
              placeholder={t('name_platzhalter')}
              className="w-full rounded-[4px] border border-line bg-surface py-3.5 pl-11 pr-4 font-body text-base text-primary outline-none transition-colors duration-[180ms] placeholder:text-faint focus:border-gold/60"
            />
          </div>
        </div>
      )}

      <div className="space-y-3">
        <label htmlFor="wl-email" className="sr-only">
          {t('email_label')}
        </label>
        <div className="relative">
          <Mail
            size={18}
            strokeWidth={1.6}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint"
          />
          <input
            id="wl-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder={t('email_platzhalter')}
            className="w-full rounded-[4px] border border-line bg-surface py-3.5 pl-11 pr-4 font-body text-base text-primary outline-none transition-colors duration-[180ms] placeholder:text-faint focus:border-gold/60"
          />
        </div>
        {state.status === 'error' && <p className="font-body text-sm text-red-400">{state.message}</p>}
        <SubmitButton />
        {/* Nur in der kurzen Fassung (Startseite, "Unsere Vision"): Auf /join steht
            dasselbe direkt darunter in der Liste. Vorher las man dort "Kein Kauf
            nötig" zweimal untereinander — das wirkt misstrauisch statt beruhigend. */}
        {compact && <p className="text-center font-body text-xs text-faint">{t('hinweis')}</p>}
      </div>
    </form>
  );
}
