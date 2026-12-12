#!/usr/bin/env node
// Tägliche Sicherung der Supabase-Datenbank von onefam.ch — seit 12.12.2026.
//
// Warum es das braucht: Das Supabase-Projekt läuft im kostenlosen Plan, und der
// macht KEINE Sicherungen (Dashboard am 12.12.2026: „Last backup: No backups“).
// Am selben Abend antwortete Supabase eine halbe Stunde lang auf jede Abfrage mit
// 526. Ab dem 04.01.2027 laufen Bestellungen ins Pool-Buch — ginge die Datenbank
// dann verloren, wäre auch die Abrechnung des Pools weg.
//
// Was gesichert wird:
//   - jede Tabelle und Sicht, die die Schnittstelle (PostgREST) kennt — die Liste
//     kommt bei jedem Lauf frisch aus der Schnittstelle, eine neue Tabelle aus
//     einer neuen Migration ist also ohne Änderung hier dabei;
//   - alle Konten aus der Anmeldung (auth.users, über die Admin-Schnittstelle).
// Was NICHT gesichert wird: der Aufbau der Datenbank (Tabellen, Trigger, RLS,
// Funktionen). Der steht vollständig in supabase/migrations/ im Repo.
// Speicher (Storage) hatte am 12.12.2026 keinen einzigen Bucket.
//
// Wohin: docs/privat/sicherungen/ (von Git ausgeschlossen, das Repo ist
// öffentlich), eine gzip-Datei je Lauf, nur für den Besitzer lesbar. Behalten
// werden 30 Tage — so steht es in Ziffer 13 der Datenschutzerklärung; wer die
// Frist ändert, ändert sie dort mit, in allen vier Sprachen. Gelöscht wird erst
// NACH einer gelungenen und gegengeprüften neuen Sicherung, und nie die neueste.
//
// Wann: täglich über launchd (~/Library/LaunchAgents/ch.onefam.datenbank-sicherung.plist).
// Schläft der Mac zur Startzeit, holt launchd den Lauf beim Aufwachen nach.
// Schlägt ein Lauf fehl, meldet macOS das mit einer Mitteilung, und die Zeile im
// Protokoll (docs/privat/sicherungen/protokoll.log) beginnt mit FEHLER.
//
// Aufruf von Hand:
//   node tools/datenbank-sichern.mjs            sichert jetzt
//   node tools/datenbank-sichern.mjs --pruefen <datei.json.gz>
//                                               liest eine Sicherung und zählt die Zeilen
//
// Zurückspielen steht in docs/stand.md unter „Datenbank-Sicherung“.
//
// Datenschutz: Die Dateien enthalten Personendaten (Warteliste, Konten). Sie
// bleiben auf Labis Mac (FileVault an, geprüft 12.12.2026). Wer sie woanders
// hinkopiert (Cloud, fremde Platte), zieht Ziffer 12 und 13 der
// Datenschutzerklärung und das Verarbeitungsverzeichnis nach.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, unlinkSync, appendFileSync, chmodSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), '..');
const ZIEL = join(WURZEL, 'docs', 'privat', 'sicherungen');
const PROTOKOLL = join(ZIEL, 'protokoll.log');
const BEHALTEN_TAGE = 30;
const SEITE = 1000;
const VERSUCHE = 4;
const WARTEN_MS = 30_000;

function umgebung() {
  const werte = {};
  for (const zeile of readFileSync(join(WURZEL, '.env.local'), 'utf8').split('\n')) {
    const z = zeile.trim();
    if (!z || z.startsWith('#') || !z.includes('=')) continue;
    const i = z.indexOf('=');
    werte[z.slice(0, i)] = z.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  const basis = werte.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
  const schluessel = werte.SUPABASE_SERVICE_ROLE_KEY;
  if (!basis || !schluessel) throw new Error('NEXT_PUBLIC_SUPABASE_URL oder SUPABASE_SERVICE_ROLE_KEY fehlt in .env.local');
  return { basis, schluessel };
}

const warte = (ms) => new Promise((r) => setTimeout(r, ms));

// Supabase antwortete am 12.12.2026 zeitweise mit 526 — darum mehrere Versuche
// mit Pause, bevor der Lauf als gescheitert gilt.
async function holen(url, kopf) {
  let letzter;
  for (let versuch = 1; versuch <= VERSUCHE; versuch++) {
    try {
      const antwort = await fetch(url, { headers: kopf });
      if (antwort.ok) return antwort;
      letzter = new Error(`${antwort.status} bei ${new URL(url).pathname}`);
    } catch (fehler) {
      letzter = fehler;
    }
    if (versuch < VERSUCHE) await warte(WARTEN_MS);
  }
  throw letzter;
}

async function sichern() {
  const { basis, schluessel } = umgebung();
  const kopf = { apikey: schluessel, Authorization: `Bearer ${schluessel}` };

  const spec = await (await holen(`${basis}/rest/v1/`, kopf)).json();
  const tabellen = Object.keys(spec.paths ?? {})
    .filter((p) => p !== '/' && !p.startsWith('/rpc/'))
    .map((p) => p.slice(1))
    .sort();
  if (tabellen.length === 0) throw new Error('Die Schnittstelle meldet keine einzige Tabelle');

  const daten = {};
  for (const t of tabellen) {
    const zeilen = [];
    for (let ab = 0; ; ab += SEITE) {
      const teil = await (
        await holen(`${basis}/rest/v1/${t}?select=*`, { ...kopf, Range: `${ab}-${ab + SEITE - 1}`, 'Range-Unit': 'items' })
      ).json();
      zeilen.push(...teil);
      if (teil.length < SEITE) break;
    }
    daten[t] = zeilen;
  }

  const konten = [];
  for (let seite = 1; ; seite++) {
    const antwort = await (await holen(`${basis}/auth/v1/admin/users?page=${seite}&per_page=${SEITE}`, kopf)).json();
    const teil = antwort.users ?? [];
    konten.push(...teil);
    if (teil.length < SEITE) break;
  }

  const jetzt = new Date();
  const zaehlung = Object.fromEntries(Object.entries(daten).map(([t, z]) => [t, z.length]));
  const inhalt = {
    art: 'onefam-datenbank-sicherung',
    version: 1,
    erstellt: jetzt.toISOString(),
    projekt: new URL(basis).hostname.split('.')[0],
    zaehlung: { ...zaehlung, 'auth.users': konten.length },
    tabellen: daten,
    auth_users: konten,
  };

  mkdirSync(ZIEL, { recursive: true, mode: 0o700 });
  // Dateiname in Schweizer Zeit, damit er zur Uhr auf dem Mac passt.
  const teile = Object.fromEntries(
    new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(jetzt)
      .map((x) => [x.type, x.value]),
  );
  const stempel = `${teile.year}-${teile.month}-${teile.day}_${teile.hour}${teile.minute}`;
  const datei = join(ZIEL, `datenbank-${stempel}.json.gz`);
  writeFileSync(datei, gzipSync(JSON.stringify(inhalt)), { mode: 0o600 });
  chmodSync(datei, 0o600);

  // Gegenprobe: die eben geschriebene Datei wieder lesen. Eine Sicherung, die
  // sich nicht öffnen lässt, ist keine.
  const zurueck = JSON.parse(gunzipSync(readFileSync(datei)).toString('utf8'));
  for (const [t, n] of Object.entries(zaehlung)) {
    if ((zurueck.tabellen[t] ?? []).length !== n) throw new Error(`Gegenprobe: ${t} hat ${zurueck.tabellen[t]?.length} statt ${n} Zeilen`);
  }

  const geloescht = aufraeumen();
  const zeilenGesamt = Object.values(zaehlung).reduce((a, b) => a + b, 0);
  const groesse = statSync(datei).size;
  protokoll(
    `OK ${datei.split('/').pop()} · ${tabellen.length} Tabellen, ${zeilenGesamt} Zeilen, ${konten.length} Konten · ${(groesse / 1024).toFixed(1)} KB` +
      (geloescht ? ` · ${geloescht} alte gelöscht` : ''),
  );
}

function aufraeumen() {
  const dateien = readdirSync(ZIEL)
    .filter((n) => /^datenbank-.*\.json\.gz$/.test(n))
    .map((n) => ({ n, t: statSync(join(ZIEL, n)).mtimeMs }))
    .sort((a, b) => b.t - a.t);
  const grenze = Date.now() - BEHALTEN_TAGE * 24 * 3600 * 1000;
  let geloescht = 0;
  dateien.slice(1).forEach(({ n, t }) => {
    if (t < grenze) {
      unlinkSync(join(ZIEL, n));
      geloescht++;
    }
  });
  return geloescht;
}

function protokoll(text) {
  mkdirSync(ZIEL, { recursive: true, mode: 0o700 });
  const zeile = `${new Date().toISOString()} ${text}\n`;
  appendFileSync(PROTOKOLL, zeile, { mode: 0o600 });
  process.stdout.write(zeile);
}

function melden(text) {
  try {
    execFileSync('osascript', ['-e', `display notification ${JSON.stringify(text)} with title "OneFam-Sicherung fehlgeschlagen"`]);
  } catch {
    // Ohne Bildschirmsitzung gibt es keine Mitteilung — das Protokoll reicht dann.
  }
}

function pruefen(datei) {
  const inhalt = JSON.parse(gunzipSync(readFileSync(datei)).toString('utf8'));
  if (inhalt.art !== 'onefam-datenbank-sicherung') throw new Error('Keine OneFam-Sicherung');
  console.log(`erstellt ${inhalt.erstellt} · Projekt ${inhalt.projekt}`);
  for (const [t, n] of Object.entries(inhalt.zaehlung)) console.log(`  ${t.padEnd(24)} ${n}`);
}

const arg = process.argv.slice(2);
if (arg[0] === '--pruefen') {
  pruefen(arg[1]);
} else {
  sichern().catch((fehler) => {
    const text = fehler instanceof Error ? fehler.message : String(fehler);
    protokoll(`FEHLER ${text}`);
    melden(text);
    process.exit(1);
  });
}
