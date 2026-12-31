import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import createIntlMiddleware from 'next-intl/middleware';
import { DEFAULT_LOCALE, LOCALES, istOhneSprache, routing } from '@/i18n/routing';
import { COUNTRY_HEADER, LOCALE_COOKIE, detectLocale } from '@/i18n/geo';
import { IP_COOKIE, istSchweizerLand } from '@/lib/shop/waehrung';

// Zwei Aufgaben in einer Middleware, Reihenfolge ist wichtig:
//
// 1) next-intl bestimmt die Sprache aus der Adresse und schreibt sie intern um:
//    /agb wird zu /en/agb, /de/agb bleibt /de/agb. Nach aussen aendert sich
//    nichts. Die Antwort dieser Middleware traegt die Sprache bereits in sich —
//    deshalb wird sie unten als Grundlage weitergereicht und nicht verworfen.
//
// 2) Die Supabase-Sitzung wird aufgefrischt, damit Server Components eine
//    gueltige Sitzung sehen. Das darf die Seite nie zum Absturz bringen: eine
//    fehlende Umgebungsvariable oder ein Auth-Schluckauf fuehrt zu "nicht
//    aufgefrischt", nicht zu einem 500er.
//
// Die Falle beim Anfassen: Wer hier eine eigene NextResponse.next() baut und
// zurueckgibt, wirft die Sprach-Umschreibung von next-intl weg — die Seite
// erscheint dann in der Standardsprache, ohne Fehlermeldung. Deshalb werden die
// Cookies von Supabase auf die intl-Antwort GESETZT, statt eine neue zu bauen.
const intlMiddleware = createIntlMiddleware(routing);

// Welche Bereiche ausserhalb von app/[locale]/ liegen, steht seit dem
// 08.09.2026 in i18n/routing.ts — dort, weil die Kopfzeile dieselbe Liste
// braucht, um auf diesen Seiten den Sprachumschalter auszublenden.
//
// Sie duerfen nicht umgeschrieben werden: ohne diese Liste macht next-intl aus
// /admin ein /en/admin, und das gibt es nicht — die Seite antwortet mit 404.
// Sie muessen die Middleware trotzdem durchlaufen, weil /admin und
// /auth/callback die aufgefrischte Supabase-Sitzung brauchen. Deshalb werden
// sie hier nicht aus dem Matcher genommen, sondern nur an next-intl
// vorbeigefuehrt.

/** Traegt der Pfad bereits ein Sprachpraefix? '/de', '/fr/agb' → ja. */
function hatSprachPraefix(pfad: string) {
  const erstes = pfad.split('/')[1];
  return (LOCALES as readonly string[]).includes(erstes);
}

// Spracherkennung aus zwei Signalen — Browsersprache und Herkunftsland.
// Regeln und Land-Sprache-Tabelle: i18n/geo.ts. next-intl macht das NICHT mehr
// selbst (localeDetection: false in i18n/routing.ts), sonst wuerden sich zwei
// Umleitungen gegenseitig ins Gehege kommen.
//
// Umgeleitet wird nur, wenn ALLE vier Bedingungen zutreffen:
//   - der Pfad gehoert zum uebersetzten Bereich (nicht /join, /admin, …),
//   - er traegt noch KEIN Sprachpraefix (sonst Endlosschleife),
//   - die erkannte Sprache ist nicht die Standardsprache,
//   - es ist eine GET-Anfrage (ein POST darf man nicht umleiten, der Rumpf
//     ginge verloren — trifft hier vor allem Server Actions).
function spracheUmleiten(request: NextRequest): NextResponse | null {
  const { pathname } = request.nextUrl;

  if (request.method !== 'GET') return null;
  if (istOhneSprache(pathname)) return null;
  if (hatSprachPraefix(pathname)) return null;

  const { locale, quelle } = detectLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get('accept-language'),
    country: request.headers.get(COUNTRY_HEADER),
  });

  if (locale === DEFAULT_LOCALE) return null;

  const ziel = request.nextUrl.clone();
  ziel.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;

  const antwort = NextResponse.redirect(ziel, 307);
  // Beim Nachmessen unbezahlbar: In den Entwicklerwerkzeugen steht dann im
  // Antwort-Header, WELCHES Signal entschieden hat. Ohne das raet man.
  antwort.headers.set('x-onefam-locale-quelle', quelle);
  return antwort;
}

// Das IP-Land als Signal für die Währung (lib/shop/waehrung.ts), seit 05.12.2026.
//
// Die Shop-Seiten sind für alle gleich und werden zwischengespeichert; welche
// Währung gilt, entscheidet erst der Browser. Sein IP-Land kennt er aber nicht —
// das weiss nur diese Stelle, aus der Länderkopfzeile von Vercel. Deshalb legt
// sie es als Cookie of_ip ab: 'ch' für Schweiz und Liechtenstein, sonst 'x'.
// Ohne dieses Cookie entschied allein die Zeitzone, und ein Schweizer Telefon,
// das im Ausland die Zone des Aufenthaltsorts meldet, sah auch im Swisscom-Netz
// EUR.
//
// Gesetzt wird nur, wenn sich der Wert ändert (neue Leitung, VPN an oder aus) —
// sonst trüge jede Antwort ein Set-Cookie. Fehlt die Kopfzeile (lokal), wird
// nichts behauptet. Das Cookie wird AUF die übergebene Antwort gesetzt; eine
// neue Antwort zu bauen wäre die Falle, die oben beschrieben ist.
function ipSignalSetzen(request: NextRequest, antwort: NextResponse) {
  const land = request.headers.get(COUNTRY_HEADER);
  if (!land) return;
  const wert = istSchweizerLand(land) ? 'ch' : 'x';
  if (request.cookies.get(IP_COOKIE)?.value === wert) return;
  // Nicht httpOnly: Der Browser muss es lesen (components/shop/useWaehrung.ts).
  antwort.cookies.set(IP_COOKIE, wert, { path: '/', sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 });
}

// Pfade der Reichweitenmessung (Vercel Web Analytics, seit 12.12.2026,
// components/Reichweite.tsx). Skript und Annahmestelle liegen auf onefam.ch
// selbst: /_vercel/insights/... oder, wenn Vercel beim Bau einen zufaelligen
// Pfad vergibt, unter NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH. Liefe so ein
// Aufruf durch next-intl, bekaeme er ein Sprachpraefix (/de/_vercel/...) und
// antwortete mit 404 — gemessen wird dann still nichts. Darum hier vorbei, ohne
// Sprache, ohne Supabase, ohne Waehrungs-Cookie.
const MESSPFAD = process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;

function istMesspfad(pfad: string): boolean {
  if (pfad.startsWith('/_vercel/')) return true;
  return !!MESSPFAD && MESSPFAD !== '/' && pfad.startsWith(`${MESSPFAD.replace(/\/$/, '')}/`);
}

export async function middleware(request: NextRequest) {
  if (istMesspfad(request.nextUrl.pathname)) return NextResponse.next();

  const umleitung = spracheUmleiten(request);
  if (umleitung) return umleitung;

  // Seiten ausserhalb der Sprachstruktur (OHNE_SPRACHE) laufen an next-intl vorbei.
  //
  // Bis 31.12.2026 bekam die Anfrage hier eine Kopfzeile mit, an der app/layout.tsx
  // die Sprache ablas (deutsch). Das Wurzel-Layout liest seither keine Kopfzeilen
  // mehr, weil das jede Seite der Website bei jedem Aufruf neu rechnen liess; die
  // deutschen Seiten bringen ihre Sprache jetzt im eigenen Layout mit
  // (app/geruest.tsx, app/login/layout.tsx und die drei anderen).
  //
  // Im intl-Zweig darf die Antwort nicht ersetzt werden: Ein frisches
  // NextResponse.next() wirft die Sprach-Umschreibung von next-intl weg, und die
  // ganze Seite faellt ohne Fehlermeldung auf Englisch zurueck (siehe oben).
  const response = istOhneSprache(request.nextUrl.pathname) ? NextResponse.next() : intlMiddleware(request);

  ipSignalSetzen(request, response);

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Without Supabase credentials there is no session to refresh — skip quietly
  // instead of letting createServerClient throw on every request.
  if (!supabaseUrl || !supabaseAnonKey) {
    return response;
  }

  // Ohne Anmelde-Cookie gibt es keine Sitzung zu erneuern (seit 31.12.2026). Vorher baute
  // die Middleware fuer JEDEN Besucher einen Supabase-Client und fragte nach dem Nutzer,
  // obwohl oeffentlich niemand angemeldet ist: Rechenzeit bei jedem Seitenaufruf, fuer
  // nichts. Alle Cookies von Supabase beginnen mit `sb-`, auch der Pruefwert, den die
  // Anmeldung per Link vor dem Klick ablegt.
  if (!request.cookies.getAll().some((c) => c.name.startsWith('sb-'))) {
    return response;
  }

  try {
    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          });
        },
      },
    });

    await supabase.auth.getUser();
  } catch {
    // Never let an auth hiccup take down the whole site.
  }

  return response;
}

export const config = {
  matcher: [
    // Alles ausser Next-Interna und statischen Dateien.
    //
    // Die Endungsliste ist kein Schoenheitsfehler, sondern der Unterschied
    // zwischen ausgeliefert und 404: Was hier fehlt, laeuft durch next-intl
    // und bekommt ein Sprachpraefix verpasst. 02.09.2026 fehlte `webm` —
    // /hero.webm wurde zu /de/hero.webm umgeschrieben und antwortete mit 404,
    // obwohl die Datei in public/ liegt. Der Browser fiel still auf hero.mp4
    // zurueck (18,75 MB statt 10,6 MB), sichtbar nur als 404 in der Konsole.
    // Wer hier ein neues Dateiformat nach public/ legt, traegt es hier ein.
    // `_vercel/` seit 12.12.2026: Skript und Annahmestelle der Reichweitenmessung
    // (siehe istMesspfad oben, das auch den zufaelligen Pfad abdeckt).
    '/((?!_next/static|_next/image|_vercel/|favicon.ico|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm|ico)$).*)',
  ],
};
