'use client';

// Reichweitenmessung mit Vercel Web Analytics — seit 12.12.2026.
//
// Warum überhaupt: Labi wollte wissen, ob sich Versand über EU, Schweiz und
// Liechtenstein hinaus lohnt. Die Warteliste gab darauf keine Antwort (2 alte
// Einträge in /join, 0 bestätigte in der Länder-Warteliste), und ohne Messung
// wusste niemand, aus welchen Ländern onefam.ch besucht wird.
//
// Was das Skript tut (am 12.12.2026 am ausgelieferten Skript nachgelesen):
// Es setzt KEIN Cookie und schreibt nichts auf das Gerät. Es liest bei jedem
// Aufruf den Eintrag `__va_attribution` im localStorage — der bleibt leer,
// solange niemand `identify()` aufruft. **Nie `identify()` oder Kennungen
// einbauen:** dann schriebe das Skript eine Nutzerkennung auf das Gerät, und
// Ziffer 5 der Datenschutzerklärung wäre falsch.
//
// Was hier zusätzlich weggeschnitten wird, bevor etwas das Gerät verlässt:
// 1. Jeder Adresszusatz (`?…` und `#…`). Darin stehen Bestätigungs- und
//    Anmeldeschlüssel (/join/bestaetigen?token=…, /auth/callback?code=…) und
//    Bestellnummern (/danke). Vercel filtert Zusätze nur teilweise.
// 2. Ganze Bereiche, die nur Labi oder angemeldete Mitglieder sehen — dort
//    gibt es nichts über Besucher zu lernen.
// 3. Alles, wenn der Browser „Global Privacy Control“ oder „Do Not Track“
//    sendet. Das ist der Widerspruch, den Ziffer 5 der Datenschutzerklärung
//    zusagt — ohne Cookie, denn ein Ausschluss-Cookie wäre selbst etwas, das
//    wir auf das Gerät schreiben müssten.
//
// Wer hier etwas ändert, das mehr erhebt (Ereignisse, Kennungen, Zusätze),
// zieht Ziffer 5, 12 und 13 der Datenschutzerklärung nach, in allen vier
// Sprachen, und das Verarbeitungsverzeichnis in docs/privat/vertraege/.

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';

const NICHT_MESSEN = ['/admin', '/mein-bereich', '/auth', '/login', '/join/bestaetigen'];

function widersprochen(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === '1';
}

function ohneSchluessel(ereignis: BeforeSendEvent): BeforeSendEvent | null {
  if (widersprochen()) return null;
  let adresse: URL;
  try {
    adresse = new URL(ereignis.url);
  } catch {
    return null;
  }
  const pfad = adresse.pathname;
  if (NICHT_MESSEN.some((p) => pfad === p || pfad.startsWith(`${p}/`))) return null;
  return { ...ereignis, url: `${adresse.origin}${pfad}` };
}

export default function Reichweite() {
  return <Analytics beforeSend={ohneSchluessel} />;
}
