#!/usr/bin/env node
// Probe der Währungsanzeige von onefam.ch — angelegt am 05.12.2026.
//
// WOZU: Die Währung folgt dem Gerät (lib/shop/waehrung.ts): CHF, sobald Zeitzone, IP-Land oder
// Browsersprache auf die Schweiz oder Liechtenstein zeigt, sonst EUR. Am Schweizer Mac sieht man
// deshalb immer CHF. Dieses Skript startet ein eigenes, unsichtbares Chrome mit vorgegebener
// Zeitzone und Browsersprache (ein "Gerät") und liest, was auf Übersicht, Länderseite,
// Produktseiten, Warenkorb und Kasse wirklich steht — samt dem vorgewählten Lieferland.
//
// ES BESTELLT NICHTS. Anders als tools/kasse-probe.mjs füllt es an der Kasse kein Feld aus und
// drückt keinen Bestellknopf — im Shop entsteht keine Bestellung. Für den Warenkorb legt es einen
// Hoodie hinein und nimmt ihn am Ende wieder heraus.
//
// Aufruf (ein Gerät je Aufruf, Ausgabe: eine JSON-Zeile):
//   node tools/waehrung-probe.mjs --name "Deutschland" --zeitzone Europe/Berlin \
//        --browsersprache de-DE --seite de --land DE [--produkte alle] [--ohne-korb]
//
//   --basis           Vorgabe https://onefam.ch
//   --zeitzone        Zeitzone des Geräts
//   --browsersprache  z. B. de-CH, de-DE, fr-FR, en-US
//   --seite           Sprache der Seite: de | en | fr | es (en hat kein Präfix)
//   --land            Lieferland, das im Warenkorb gesetzt wird (Kürzel)
//   --ip-land         IP-Land, das dem Server vorgespielt wird (Kopfzeile x-vercel-ip-country).
//                     Wirkt NUR gegen einen lokalen Server (--basis http://localhost:3001):
//                     Auf onefam.ch setzt Vercel diese Kopfzeile selbst und überschreibt sie.
//   --produkte        Kommaliste von Slugs oder "alle"; Vorgabe: die drei Albanien-Produkte
//   --ohne-korb       Warenkorb und Kasse auslassen
//
// WAS ES NICHT KANN: auf onefam.ch das Land der Leitung ändern. Dort gilt das IP-Land der Leitung,
// von der aus gemessen wird (Cookie of_ip in der Ausgabe). Das IP-Land als Signal lässt sich nur
// lokal nachstellen, siehe --ip-land. Zeitzone und Browsersprache wirken überall.
//
// Braucht nichts ausser Node 22 und Google Chrome.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const arg = (name, vorgabe) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : vorgabe;
};
const hat = (name) => process.argv.includes(`--${name}`);
const BASIS = arg('basis', 'https://onefam.ch').replace(/\/$/, '');
const NAME = arg('name', '');
const ZEITZONE = arg('zeitzone', 'Europe/Zurich');
const BROWSERSPRACHE = arg('browsersprache', 'de-CH');
const SEITE = arg('seite', 'de');
const LAND = arg('land', null);
const IP_LAND = arg('ip-land', null);
const OHNE_KORB = hat('ohne-korb');
let PRODUKTE = arg('produkte', 'albania-hoodie,albania-sweater,albania-shirt');
const PFAD = SEITE === 'en' ? '' : `/${SEITE}`;
const PORT = 9300 + Math.floor(Math.random() * 600);
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

const profil = mkdtempSync(join(tmpdir(), 'waehrung-probe-'));
const chrome = spawn(
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`, '--window-size=1440,1000',
    '--no-first-run', '--no-default-browser-check', 'about:blank'],
  { stdio: 'ignore' },
);

let ws;
let nummer = 0;
const offen = new Map();
const sende = (methode, parameter = {}) =>
  new Promise((ja, nein) => {
    const id = ++nummer;
    offen.set(id, { ja, nein });
    ws.send(JSON.stringify({ id, method: methode, params: parameter }));
  });
const rechne = async (ausdruck) => {
  const a = await sende('Runtime.evaluate', { expression: `(async()=>{${ausdruck}})()`, awaitPromise: true, returnByValue: true });
  if (a.exceptionDetails) throw new Error(a.exceptionDetails.exception?.description || a.exceptionDetails.text);
  return a.result.value;
};
const gehe = async (adresse, pause = 1500) => {
  await sende('Page.navigate', { url: adresse });
  await warte(pause);
};
const bisWahr = async (ausdruck, hoechstens = 20000) => {
  const ende = Date.now() + hoechstens;
  while (Date.now() < ende) {
    try {
      if (await rechne(`return !!(${ausdruck});`)) return true;
    } catch {
      /* Seite lädt gerade */
    }
    await warte(300);
  }
  return false;
};
// Alle Geldbeträge im Hauptteil der Seite, so wie sie dastehen.
const PREISE = `(() => { const t=(document.querySelector('main')||document.body).innerText.replace(/\\u00a0|\\u202f/g,' ');
  return [...new Set(t.match(/(?:CHF|EUR|€) ?\\d{1,4}[.,]\\d{2}|\\d{1,4}[.,]\\d{2} ?(?:CHF|EUR|€)/g)||[])]; })()`;
const HAT_PREIS = `/(CHF|€|EUR) ?\\d|\\d ?(CHF|€|EUR)/.test((document.querySelector('main')||document.body).innerText.replace(/\\u00a0|\\u202f/g,' '))`;

const ergebnis = { name: NAME, basis: BASIS, zeitzone: ZEITZONE, browsersprache: BROWSERSPRACHE, ipLand: IP_LAND, seite: SEITE };
try {
  let ziel;
  for (let i = 0; i < 60 && !ziel; i++) {
    await warte(200);
    try {
      const liste = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      ziel = liste.find((z) => z.type === 'page');
    } catch {
      /* noch nicht bereit */
    }
  }
  if (!ziel) throw new Error('Chrome antwortet nicht');
  ws = new WebSocket(ziel.webSocketDebuggerUrl);
  await new Promise((ja, nein) => {
    ws.onopen = ja;
    ws.onerror = nein;
  });
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && offen.has(m.id)) {
      const { ja, nein } = offen.get(m.id);
      offen.delete(m.id);
      if (m.error) nein(new Error(m.error.message));
      else ja(m.result);
    }
  };
  await sende('Page.enable');
  await sende('Runtime.enable');
  await sende('Emulation.setTimezoneOverride', { timezoneId: ZEITZONE });
  await sende('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  const ua = (await sende('Browser.getVersion')).userAgent.replace('HeadlessChrome', 'Chrome');
  const kurz = BROWSERSPRACHE.split('-')[0];
  // Ohne q-Werte: Chrome macht aus dieser Liste auch navigator.languages, und "de;q=0.9" wäre dort
  // keine Sprache (so stand es am 05.12.2026 in der Ausgabe).
  await sende('Emulation.setUserAgentOverride', { userAgent: ua, acceptLanguage: `${BROWSERSPRACHE},${kurz}` });

  // Die Sprache fest wählen, so wie es der Sprachumschalter tut (Cookie NEXT_LOCALE, i18n/geo.ts).
  // Ohne das leitet onefam.ch nach dem Land der Leitung um: Von einer Leitung aus DE, AT, CH oder LI
  // landet ein englisches Gerät auf /de/ — gemessen am 05.12.2026, die englische Seite blieb so
  // zunächst ungeprüft.
  await sende('Network.enable');
  await sende('Network.setCookie', { name: 'NEXT_LOCALE', value: SEITE, url: BASIS, path: '/' });
  if (IP_LAND) await sende('Network.setExtraHTTPHeaders', { headers: { 'x-vercel-ip-country': IP_LAND } });

  // 1. Übersicht
  await gehe(`${BASIS}${PFAD}/shop-by-country`);
  await bisWahr(HAT_PREIS, 15000);
  await warte(600);
  ergebnis.geraet = await rechne(`return { zeitzoneImBrowser: Intl.DateTimeFormat().resolvedOptions().timeZone,
    spracheImBrowser: navigator.language, sprachenImBrowser: [...navigator.languages],
    cookie: (document.cookie.match(/of_geo=\\w+/)||['(kein of_geo)'])[0], ipCookie: (document.cookie.match(/of_ip=\\w+/)||['(kein of_ip)'])[0], adresse: location.pathname };`);
  ergebnis.uebersicht = await rechne(`return ${PREISE};`);

  // 2. Länderseite
  await gehe(`${BASIS}${PFAD}/albania`);
  await bisWahr(HAT_PREIS, 15000);
  await warte(600);
  ergebnis.laenderseite = await rechne(`return ${PREISE};`);

  // 3. Produktseiten
  if (PRODUKTE === 'alle') {
    const katalog = await (await fetch('https://shop.onefam.ch/wp-json/onefam/v1/katalog')).json();
    PRODUKTE = katalog.produkte.map((p) => p.slug).join(',');
  }
  ergebnis.produkte = {};
  for (const slug of PRODUKTE.split(',').filter(Boolean)) {
    await gehe(`${BASIS}${PFAD}/produkt/${slug}`);
    await bisWahr(HAT_PREIS, 15000);
    await warte(500);
    ergebnis.produkte[slug] = await rechne(`
      const zeile=[...document.querySelectorAll('main [aria-live]')].map(e=>e.innerText.replace(/\\s+/g,' ').trim()).filter(Boolean)[0]||null;
      return { titel: document.querySelector('h1')?.innerText||null, preisZeile: zeile, alle: ${PREISE} };`);
  }

  // 4. Warenkorb und Kasse — nur ansehen, nichts ausfüllen, nichts bestellen
  if (!OHNE_KORB) {
    await gehe(`${BASIS}${PFAD}/produkt/albania-hoodie`);
    await bisWahr(`[...document.querySelectorAll('main button')].some(b=>b.innerText.trim()==='M')`);
    await warte(1000);
    await rechne(`
      const kn=[...document.querySelectorAll('main button')];
      kn.find(b=>b.innerText.trim()==='M').click();
      await new Promise(r=>setTimeout(r,400));
      // Der Kaufknopf trägt den Markenverlauf als Stil — unabhängig von der Sprache.
      const kauf=kn.filter(b=>b.offsetParent && /gradient/.test(b.getAttribute('style')||''))[0];
      kauf.click();
      await new Promise(r=>setTimeout(r,4500));`);
    await gehe(`${BASIS}${PFAD}/warenkorb`, 2500);
    await bisWahr(`document.querySelector('main dl div') && ${HAT_PREIS}`, 20000);
    await warte(800);
    const lesen = `
      const dl=[...document.querySelectorAll('main dl div')].map(d=>d.innerText.replace(/\\s+/g,' ').trim());
      const pos=document.querySelector('main ul li')?.innerText.replace(/\\s+/g,' ').replace(/ 1 2 3 4 5 6 7 8 9 10/,'').slice(0,110);
      // Das Länderfeld ist das Auswahlfeld mit Länderkürzeln — nicht das Mengenfeld (1 bis 10).
      const sel=[...document.querySelectorAll('main select')].find(s=>[...s.options].some(o=>/^[A-Z]{2}$/.test(o.value)));`;
    ergebnis.warenkorb = await rechne(`${lesen} return { position: pos, summen: dl, land: sel?sel.value:null, laenderZurWahl: sel?[...sel.options].map(o=>o.value).filter(Boolean):[], alle: ${PREISE} };`);
    if (LAND) {
      ergebnis.warenkorbMitLand = await rechne(`${lesen}
        if(!sel||![...sel.options].some(o=>o.value==='${LAND}')) return { fehler: 'Land ${LAND} steht nicht zur Wahl' };
        Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(sel,'${LAND}');
        sel.dispatchEvent(new Event('change',{bubbles:true}));
        await new Promise(r=>setTimeout(r,5000));
        return { land: sel.value, summen: [...document.querySelectorAll('main dl div')].map(d=>d.innerText.replace(/\\s+/g,' ').trim()), alle: ${PREISE} };`);
    }
    // Was der Server über die Währung des Warenkorbs sagt (dieselbe Route, die die Seite benutzt)
    ergebnis.warenkorbServer = await rechne(`const a=await fetch('/api/shop/warenkorb',{headers:{'x-onefam-sprache':'${SEITE}'}}); const k=await a.json();
      return { status: a.status, waehrung: k.waehrung, anzahl: k.anzahl, land: k.land, schluessel: (k.positionen||[]).map(p=>p.key) };`);

    await gehe(`${BASIS}${PFAD}/kasse`, 2500);
    await bisWahr(`document.querySelector('main aside dl div') && ${HAT_PREIS}`, 20000);
    await warte(1200);
    ergebnis.kasse = await rechne(`const a=document.querySelector('main aside');
      return { summen: a?[...a.querySelectorAll('dl div')].map(d=>d.innerText.replace(/\\s+/g,' ').trim()):null, alle: ${PREISE},
               land: document.querySelector('main select[autocomplete="shipping country"]')?.value||null };`);

    // Aufräumen: den Hoodie wieder aus dem Warenkorb nehmen
    ergebnis.aufgeraeumt = await rechne(`let n=0; for(const key of ${JSON.stringify(ergebnis.warenkorbServer.schluessel || [])}){
        const a=await fetch('/api/shop/warenkorb',{method:'POST',headers:{'Content-Type':'application/json','x-onefam-sprache':'${SEITE}'},body:JSON.stringify({aktion:'entfernen',key})}); if(a.ok) n++; }
      const e=await (await fetch('/api/shop/warenkorb',{headers:{'x-onefam-sprache':'${SEITE}'}})).json(); return { entfernt:n, restAnzahl:e.anzahl };`);
  }
} catch (fehler) {
  ergebnis.fehler = String(fehler.message || fehler);
} finally {
  try {
    ws?.close();
  } catch {
    /* egal */
  }
  chrome.kill();
  await warte(400);
  try {
    rmSync(profil, { recursive: true, force: true });
  } catch {
    /* egal */
  }
}
console.log(JSON.stringify(ergebnis));
