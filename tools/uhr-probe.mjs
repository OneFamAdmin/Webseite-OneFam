// Prueft Seiten mit vorgestellter Uhr: Jahr der Fusszeile, Kaufstand der Produktseite, Meldungen der Konsole.
// Die Uhr wird VOR jedem Skript der Seite gestellt (addInitScript); die Uhr von Playwright (clock.install,
// setFixedTime) griff am 31.12.2026 erst nach dem Aufbau der Seite und taugt dafuer nicht.
// Aufruf: PW_ORT=~/.local/webshot node tools/uhr-probe.mjs http://localhost:3111   (lokaler Produktionsbau, bestellt nichts)
import { join } from 'node:path';
const { chromium } = await import(join(process.env.PW_ORT, 'node_modules/playwright-core/index.mjs'));
const B = process.argv[2];
const br = await chromium.launch({ channel: 'chrome' });
const FAELLE = [
  [null, '/de'], [null, '/de/produkt/albania-hoodie'],
  ['2027-01-02T10:00:00+01:00', '/de'], ['2027-01-02T10:00:00+01:00', '/'], ['2027-01-02T10:00:00+01:00', '/fr'], ['2027-01-02T10:00:00+01:00', '/es'],
  ['2027-01-02T10:00:00+01:00', '/de/agb'], ['2027-01-02T10:00:00+01:00', '/de/produkt/albania-hoodie'],
  ['2027-01-03T23:59:00+01:00', '/de/produkt/albania-hoodie'],
  ['2027-01-04T00:01:00+01:00', '/de/produkt/albania-hoodie'], ['2027-01-04T00:01:00+01:00', '/fr/produkt/albania-shirt'], ['2027-01-04T00:01:00+01:00', '/produkt/albania-sweater'],
  ['2027-01-04T00:01:00+01:00', '/de/produkt/argentina-hoodie'], ['2027-01-04T00:01:00+01:00', '/de/produkt/logo-gold-hoodie'],
  ['2027-02-28T23:00:00+01:00', '/de/produkt/albania-hoodie'], ['2027-03-01T00:01:00+01:00', '/de/produkt/albania-hoodie'],
];
for (const [zeit, pfad] of FAELLE) {
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, locale: 'de-CH', timezoneId: 'Europe/Zurich' });
  const p = await c.newPage(); const konsole = [];
  if (zeit) await p.addInitScript((ms) => { const D = Date; const versatz = ms - D.now(); class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + versatz); } static now() { return D.now() + versatz; } } window.Date = F; }, new Date(zeit).getTime());
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.text().slice(0, 160)); });
  p.on('pageerror', (e) => konsole.push('pageerror: ' + String(e).slice(0, 200)));
  const antwort = await p.goto(B + pfad, { waitUntil: 'load' });
  // Warten, bis React die Seite uebernommen hat (der Mess-Browser ist langsam), dann noch einen Augenblick.
  await p.waitForFunction(() => [...document.querySelectorAll('footer a, footer button, button')].some((el) => Object.keys(el).some((k) => k.startsWith('__reactFiber'))), null, { timeout: 30000 }).catch(() => konsole.push('NICHT UEBERNOMMEN'));
  // Bis zu 25 s warten, bis die Fusszeile das Jahr der gestellten Uhr zeigt (heisst: die ganze Seite lebt).
  const sollJahr = String(new Date(zeit || Date.now()).getFullYear());
  const t0 = Date.now();
  await p.waitForFunction((j) => (document.body.innerText.match(/©\s*(\d{4})/) || [])[1] === j, sollJahr, { timeout: 25000 }).catch(() => konsole.push('JAHR BLEIBT'));
  konsole.push(`nach ${Date.now() - t0} ms`);
  await p.waitForTimeout(700);
  const e = await p.evaluate(() => {
    const t = document.body.innerText;
    const fuss = (t.match(/©[^\n]*/g) || []).join(' / ');
    const knopf = [...document.querySelectorAll('button')].map((b) => b.textContent.trim()).filter((x) => /Warenkorb|panier|cart|Bescheid|prévenir|Notify|Vorbestell/i.test(x)).slice(0, 2);
    const satz = (t.match(/(Zurzeit nicht bestellbar\n[^\n]*|Vorbestellung[^\n]{0,150}|Précommande[^\n]{0,150}|Pre-order[^\n]{0,150}|Pas disponible[^\n]*\n[^\n]*)/) || [''])[0].replace(/\n/g, ' | ').slice(0, 200);
    return { fuss, knopf, satz };
  });
  console.log(`${(zeit || 'heute').slice(0, 16).padEnd(16)} ${String(antwort.status())} ${pfad.padEnd(30)} ${e.fuss.padEnd(15)} | ${JSON.stringify(e.knopf)} | ${e.satz} | Konsole: ${JSON.stringify(konsole.filter((k) => !/insights|_vercel/.test(k)))}`);
  await c.close();
}
await br.close();
