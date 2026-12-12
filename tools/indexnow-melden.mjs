// Meldet Adressen von onefam.ch über IndexNow an Bing (und damit an Yandex, Seznam,
// Naver und Yep). Google nimmt nicht teil — dort zählt die Sitemap in der Search Console.
// Eingerichtet am 12.12.2026, Hintergrund in lib/indexnow.ts.
//
// Aufruf (Node ist nicht im PATH: export PATH="$HOME/.local/node/bin:$PATH"):
//   node tools/indexnow-melden.mjs --alle              alle Adressen aus der Live-Sitemap
//   node tools/indexnow-melden.mjs <adresse> [...]     nur diese Adressen (absolut, https://onefam.ch/…)
//   --probe                                            alles prüfen, aber nichts senden
//
// Wann: nach einem Push, der Seiten neu anlegt oder ihren Inhalt ändert — dann die
// betroffenen Adressen melden, nicht jedes Mal --alle. Bing nimmt die Meldung als
// Hinweis, nicht als Befehl; wer dieselben Adressen ohne Änderung immer wieder meldet,
// wird eher langsamer gelesen.
//
// Vor dem Senden prüft das Skript, dass der Schlüssel LIVE unter https://onefam.ch/<schluessel>.txt
// steht und genau stimmt. Ohne das antwortet IndexNow mit 403, und man sucht den Fehler
// an der falschen Stelle.

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HOST = 'onefam.ch';
const BASIS = `https://${HOST}`;
const ENDPUNKT = 'https://api.indexnow.org/indexnow';
// IndexNow nimmt höchstens 10 000 Adressen je Meldung.
const JE_MELDUNG = 10000;

const wurzel = join(dirname(fileURLToPath(import.meta.url)), '..');

function abbruch(text) {
  console.error(`ABBRUCH: ${text}`);
  process.exit(1);
}

// Der Schlüssel steht an einer Stelle (lib/indexnow.ts); die Datei in public/ muss dazu passen.
const quelle = readFileSync(join(wurzel, 'lib/indexnow.ts'), 'utf8');
const treffer = quelle.match(/INDEXNOW_SCHLUESSEL = '([0-9a-f]{8,128})'/);
if (!treffer) abbruch('kein Schlüssel in lib/indexnow.ts gefunden');
const schluessel = treffer[1];
const datei = join(wurzel, 'public', `${schluessel}.txt`);
if (!existsSync(datei)) abbruch(`public/${schluessel}.txt fehlt`);
if (readFileSync(datei, 'utf8') !== schluessel) abbruch(`public/${schluessel}.txt enthält nicht genau den Schlüssel`);
const schluesselAdresse = `${BASIS}/${schluessel}.txt`;

const argumente = process.argv.slice(2);
const probe = argumente.includes('--probe');
const alle = argumente.includes('--alle');
const einzeln = argumente.filter((a) => !a.startsWith('--'));
if (!alle && einzeln.length === 0) abbruch('Adressen angeben oder --alle');

// 1. Steht der Schlüssel live?
const live = await fetch(schluesselAdresse, { redirect: 'manual' });
const liveText = live.status === 200 ? (await live.text()).trim() : '';
console.log(`Schlüsseldatei ${schluesselAdresse}: ${live.status}${liveText === schluessel ? ', stimmt' : ', STIMMT NICHT'}`);
if (liveText !== schluessel) abbruch('Schlüssel ist nicht live — erst pushen und den Bau abwarten');

// 2. Welche Adressen?
let adressen = einzeln;
if (alle) {
  const karte = await (await fetch(`${BASIS}/sitemap.xml`)).text();
  adressen = [...karte.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
}
adressen = [...new Set(adressen)];
const fremd = adressen.filter((a) => !a.startsWith(`${BASIS}/`) && a !== BASIS);
if (fremd.length > 0) abbruch(`Adressen ausserhalb von ${BASIS}: ${fremd.slice(0, 3).join(', ')}`);
console.log(`Adressen: ${adressen.length}${alle ? ' (aus der Live-Sitemap)' : ''}`);

if (probe) {
  console.log('--probe: nichts gesendet.');
  process.exit(0);
}

// 3. Melden. Bedeutung der Antworten laut indexnow.org/documentation.
const BEDEUTUNG = {
  200: 'angenommen',
  202: 'angenommen, Schlüssel wird noch geprüft',
  400: 'ungültige Anfrage',
  403: 'Schlüssel ungültig (Datei nicht gefunden oder falscher Inhalt)',
  422: 'Adressen passen nicht zum Host oder zum Schlüssel',
  429: 'zu viele Meldungen — später noch einmal',
};
let fehler = false;
for (let i = 0; i < adressen.length; i += JE_MELDUNG) {
  const teil = adressen.slice(i, i + JE_MELDUNG);
  const antwort = await fetch(ENDPUNKT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: schluessel, keyLocation: schluesselAdresse, urlList: teil }),
  });
  const text = (await antwort.text()).slice(0, 300);
  console.log(`Meldung ${i / JE_MELDUNG + 1}: ${teil.length} Adressen → ${antwort.status} ${BEDEUTUNG[antwort.status] ?? ''}${text ? ` · ${text}` : ''}`);
  if (antwort.status !== 200 && antwort.status !== 202) fehler = true;
}
process.exit(fehler ? 1 : 0);
