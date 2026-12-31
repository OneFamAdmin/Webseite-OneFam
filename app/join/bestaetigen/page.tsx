import Link from 'next/link';
import { redirect } from 'next/navigation';
import { after } from 'next/server';
import { Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { sendWelcomeEmail } from '@/lib/email/send';
import { promotePendingBuyer } from '@/lib/woo/promote';
import { pageMetadata } from '@/lib/seo';
import { AUSWAHL_FREIGEGEBEN } from '@/lib/auswahl';
import { DEFAULT_LOCALE, joinPath } from '@/i18n/routing';
import Lockup from '@/components/Lockup';

// noindex: Diese Seite wird nur über den Bestätigungslink aus der E-Mail erreicht
// und hat für Suchende keinen Wert.
export const metadata = pageMetadata({
  title: 'Du bist dabei | OneFam',
  description: 'Deine Eintragung in die OneFam-Warteliste ist bestätigt.',
  path: '/join/bestaetigen',
  noindex: true,
});

function clampGroup(n: number) {
  return Math.max(1, Math.min(5, Math.floor(Number.isFinite(n) ? n : 1)));
}

export default async function BestaetigenPage({
  searchParams,
}: {
  searchParams: Promise<{ g?: string; n?: string }>;
}) {
  // GEPARKT SEIT 31.12.2026: Solange die Auswahl nicht freigegeben ist, führt diese Adresse auf die
  // Warteliste (Schalter und Begründung in lib/auswahl.ts). Die Umleitung steht mit Absicht VOR allem
  // anderen: keine Anmeldung, kein Eintrag in `entries`, keine Willkommensmail. Vorher wurde jeder
  // Angemeldete, der die Adresse aufrief, eingetragen und bekam „deine Teilnahme ist bestätigt“.
  // Ziel ist /join ohne Sprachpräfix: Die Middleware schickt jeden von dort in seine Sprache.
  // Alles darunter bleibt stehen, es ist der Weg zurück. lib/auswahl.test.ts wacht über die Reihenfolge.
  if (!AUSWAHL_FREIGEGEBEN) redirect(joinPath(DEFAULT_LOCALE));

  const { g, n } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // not logged in → send back to the join page
  if (!user) redirect('/login');

  // Backstop for the WooCommerce buyer-promotion: if this user bought in the shop
  // before signing up (e-mail parked in pending_buyers), grant buyer status now.
  // The callback already does this on fresh logins; this also covers an existing
  // session landing here. Cheap + idempotent (returns at once when nothing pends).
  await promotePendingBuyer(user.id, user.email);

  const year = new Date().getFullYear();
  const wantedGroup = clampGroup(Number(g ?? '1'));

  // already entered this year?
  const { data: existing } = await supabase
    .from('entries')
    .select('group_size')
    .eq('user_id', user.id)
    .eq('year', year)
    .maybeSingle();

  let groupSize = existing?.group_size ?? wantedGroup;
  let firstTime = !existing;

  if (!existing) {
    const { error } = await supabase
      .from('entries')
      .insert({ user_id: user.id, year, group_size: wantedGroup });
    if (error) {
      // unique violation (parallel insert) → already in; re-read the size
      firstTime = false;
      const { data: again } = await supabase
        .from('entries')
        .select('group_size')
        .eq('user_id', user.id)
        .eq('year', year)
        .maybeSingle();
      groupSize = again?.group_size ?? wantedGroup;
    }
  }

  // optional: save / update the public display name for this user
  const displayName = (n ?? '').trim().slice(0, 30);
  if (displayName) {
    await supabase
      .from('profiles')
      .upsert({ user_id: user.id, display_name: displayName, updated_at: new Date().toISOString() });
  }

  // welcome e-mail on first entry — runs after the response, never blocks/breaks signup
  if (firstTime && user.email) {
    after(async () => {
      try {
        await sendWelcomeEmail({ to: user.email!, name: displayName || null, groupSize, year });
      } catch (e) {
        console.error('[email] welcome failed', e);
      }
    });
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" aria-label="OneFam Home" className="flex items-center">
            <Lockup />
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[560px] flex-1 flex-col items-center justify-center px-6 py-16 text-center md:py-24">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40">
          <Check size={30} strokeWidth={2} className="text-gold" />
        </div>
        <h1 className="mt-6 font-serif text-[clamp(2.08rem,5.2vw,3.12rem)] font-normal text-primary">
          {firstTime ? 'Du bist dabei!' : 'Du bist schon dabei.'}
        </h1>
        <p className="mt-4 font-body text-lg leading-[1.7] text-secondary">
          {firstTime
            ? `Deine Teilnahme für ${year} ist bestätigt.`
            : `Deine Teilnahme für ${year} war bereits registriert.`}{' '}
          {groupSize > 1
            ? `Gebucht für dich und ${groupSize - 1} weitere (${groupSize} Personen).`
            : 'Gebucht für dich (Solo).'}
        </p>
        {displayName && (
          <p className="mt-4 font-body text-sm text-secondary">
            Dein Name in der Ziehung: <span className="font-medium text-gold">{displayName}</span>
          </p>
        )}
        <p className="mt-3 font-body text-sm text-faint">
          Eingeloggt als {user.email}. Die Ziehung läuft fair und öffentlich nachprüfbar.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center justify-center rounded-[4px] bg-gold px-7 py-3.5 font-body font-medium text-bg transition-colors duration-[180ms] hover:bg-gold-hover"
        >
          Zur Startseite
        </Link>
      </main>
    </div>
  );
}
