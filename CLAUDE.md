# onefam — Arbeitsanweisungen

Antworte auf **Deutsch**, in klaren kurzen Sätzen. Keine Anglizismen, wo es ein
deutsches Wort gibt.

Kurz halten: hier steht nur, was in **jeder** Sitzung gilt. Alles Ausführliche
liegt in `docs/` und wird von hier verlinkt.

---

## Die zwei Systeme

| | |
|---|---|
| **Brand-Site** | `onefam.ch` — Next.js 15, Repo `OneFamAdmin/Webseite-OneFam`, Branch `main`. **Jeder Push nach `main` deployt sofort auf Vercel.** Das ist dieses Verzeichnis. |
| **Shop** | `shop.onefam.ch` — WordPress, Divi, WooCommerce, Plugin Code Snippets. Die Produkte kamen über **PodOS** (Print-on-Demand, Shirt-King); **PodOS ist seit 06.12.2026 getrennt** (Webhook gelöscht, drei Schlüssel widerrufen; im PodOS-Konto Modul deinstalliert, Karte gelöscht, Aufladen aus; Auszahlung von 29,72 € und Schliessung bei Shirt-King angefragt, Antwort offen) — Bestellungen gehen seither an niemanden von selbst. Liegt **nicht** in diesem Repo. |

Sprachen sind **Deutsch, Englisch, Französisch, Spanisch** — *kein Italienisch*
(geprüft am 02.09.2026: `messages/{de,en,fr,es}.json`, `/it` ist keine Route).

Auf der Brand-Site sind aber **nur** Startseite, `/join` und die drei Rechtstexte
übersetzt; alles andere ist bewusst deutsch. Wo übersetzt wird, gilt: eine
Textänderung ist erst fertig, wenn alle vier Sprachen nachgezogen sind — ein
Commit je Sprache.

---

## Was Labi selbst macht — nie ohne ihn

* **Passwörter und Anmeldungen.** Nie tippen, nie vorschlagen, nie in eine Datei schreiben.
* **`git push`** und alles, was einen Deploy auslöst. **Vorher fragen, immer.**
* **Zugangsdaten in Vercel** (Umgebungsvariablen, Secrets) ändern oder löschen.
* **Bestellungen, Zahlungen, Testkäufe.**

Sonst gilt: so viel wie möglich selbst erledigen und nur melden, was Labi zwingend
selbst tun muss.

---

## Preise — nur eine gültige Quelle

| | Hoodie | Sweater | Shirt |
|---|---|---|---|
| **CHF** | 75 | 65 | 40 |
| **EUR** (Festpreis) | 69,99 | 59,99 | 34,95 |

Gilt für **alle** Produkte, Länder wie Logo-Linien, ohne Ausnahme.

**⛔ 82,50 / 71,50 / 44,00 ist kein Preis, sondern ein Fehlerbild.** So sieht es aus,
wenn der EUR-Festpreis auf einer Variation fehlt und hochgerechnet wird.

**Die WooCommerce-Store-API taugt zum Preismessen nicht** — sie zeigt immer den
umgerechneten Wert, auch für gesunde Produkte. Belastbar ist nur die
`wc/v3`-Schnittstelle **im eingeloggten wp-admin** (Nonce aus `wpApiSettings`) oder
die gerenderte Produktseite. Von aussen mit dem REST-Schlüssel gemessen liefert
`regular_price` ebenfalls den umgerechneten Wert — auch das ist eine Fehlmessung.

Zwei Dinge, die dabei immer mitzudenken sind:

- **Ein PodOS-Sync legt Variationen neu an und verliert die CURCY-Meta** (seit 06.12.2026 gibt es
  keinen Sync mehr, PodOS ist getrennt; gilt wieder, falls je neu verbunden wird). Dagegen
  hängt seit 18.08.2026 Snippet 89 „OneFam EUR-Festpreis-Waechter". Nach einem Sync
  trotzdem nachmessen.
- **Snippet 11 trägt die EUR-Preise als feste Zeichenketten** — im `feat`-Objekt der
  Startseite und in den Kacheln der Länderseiten, 18× je Wert. Ändern sich die
  EUR-Preise, müssen sie dort **von Hand** nachgezogen werden.

Vollständig: `docs/REGEL-preise.md`.

**Währung folgt dem Gerät, nicht dem Standort:** Zeitzone → IP-Land → Browsersprache.
**Eines der drei Signale genügt für CHF** (Schweiz oder Liechtenstein), sonst EUR.
Ein Schweizer in Deutschland soll CHF sehen — **Absicht, kein Fehler.** Die
Umschalter sind bewusst abgeschaltet. Mechanik und Testhinweise:
`docs/shop-und-pool-details.md`.

Die Regel steht zweimal: im Shop (Snippet 25) und auf onefam.ch (`lib/shop/waehrung.ts`).
**Wer eine davon prüft, hält sie gegen die andere — nicht gegen sich selbst.** Am 05.12.2026
liess onefam.ch nur die Zeitzone gelten; eine Prüfung der Funktion gegen ihre eigene
Beschreibung meldete das als richtig, Labis iPhone im Swisscom-Netz zeigte EUR.

---

## Arbeitsregeln

1. **Vor dem Bauen nachsehen, ob es das schon gibt.** Der Shop hat 70 Snippets
   (62 aktiv, 8 inaktiv; Stand 06.12.2026: Snippet 119 „Vorbestellung“ neu, 102 „Lieferzeit“ aus) **und
   13 aktive Plugins** (gezählt am 08.11.2026, Liste in `docs/stand.md`). Für Währung, Preis-Festwerte, Kollektionspreise und HTTPS gibt es
   fertige Mechanismen. Doppelt gebaute Lösungen arbeiten gegeneinander. Am
   02.09.2026 wurde eine HTTPS-Umleitung von Hand in die `.htaccess` geschrieben —
   während „Easy HTTPS & SSL" installiert war und nur ein Speichern brauchte.
   **Und: ein gesetzter Haken in einem Plugin heisst nicht, dass es wirkt.**
   → `docs/shop-https.md`
2. **Messen, nicht raten.** Ausgeloggt messen, ohne Cache-Umgehung, ohne
   Query-Parameter — sonst misst man nicht das, was Besucher sehen.
   **Zeiten aus dem Mess-Browser (Chrome ohne Fenster über Playwright) sind keine Besucherzeiten:** Er rechnet hier
   um ein Vielfaches langsamer als ein echter Browser und kommt unter Last allein auf zweistellige Sekunden
   (gemessen 25.12.2026, `docs/stand.md`). Zwei Stände damit vergleichen: ja, mit gleich langem Messfenster.
   Aussagen über die Seite: im echten Chrome nachmessen.
   **Jede Messung gegen onefam.ch zählt auf das Kontingent von Vercel** (Tarif Hobby, gezählt gleitend über 30 Tage;
   wer darüber kommt, dem kann Vercel die Seite anhalten — Besucher sehen dann „503“ —, und sie läuft nicht von selbst
   wieder an). **Knapp ist die Rechenzeit: am 26.12.2026 standen 3 h 16 min von 4 h**, seit 05.12. kostet ein Tag im
   Mittel 7,6 Minuten bei 8,0 erlaubten; Abrufe (258 000 von 1 000 000) und Daten sind es nicht. Am 26.12. kamen rund
   94 000 von 97 000 Abrufen eines Tages aus den Messungen. Lange Reihen, Schwälle und `html-zaehlen` (1169
   Seitenaufrufe) lokal fahren (Produktionsbau), live nur das Nötigste; vorher den Verbrauch ansehen (vercel.com → Team
   → „Usage“ → „Fluid Active CPU“). Zahlen und Rechnung: `docs/stand.md`, Abschnitt vom 26.12.2026, 14:50.
3. **Bei „alle" auch alle prüfen**, nicht drei Stichproben. Und nie zweimal dieselbe.
4. **Ein Suchmuster ist erst ein Befund, wenn geprüft ist, dass es das Richtige trifft.**
5. **Bei einem Fehler, den ich nicht sehe, zuerst fragen: gibt es eine Seite, auf der
   es richtig aussieht?** Das löst mehr als jede weitere Messrunde.
6. **Bevor ein Fehler dem Zulieferer zugeschrieben wird, die Quelle messen.**
7. **Nichts auf der öffentlichen Seite darf etwas versprechen, das die AGB verneinen.**
8. **Snippets im Shop: die REST-Schnittstelle gibt es doch — sie braucht nur den
   richtigen Nonce.** Korrigiert am 06.09.2026. Die ältere Anweisung, es gebe keine
   (`/wp-json/code-snippets/v1/snippets` „antwortet nicht"), war eine Fehlmessung:
   ohne Nonce antwortet die Route mit 403 `rest_cookie_invalid_nonce` und wirkt tot.
   Der Nonce steht im eingeloggten wp-admin auf **jeder Snippet-Bearbeitungsseite**
   in `CODE_SNIPPETS.restAPI.nonce` (nicht in `wpApiSettings`) — mitgeben als Kopfzeile
   `X-WP-Nonce`. Lesen: `GET .../snippets/<id>`. Schreiben: `POST` auf dieselbe Adresse
   mit dem **vollständigen** Objekt (`name`, `desc`, `code`, `scope`, `active`,
   `priority`, `tags`) — fehlt `active: true`, ist das Snippet danach aus.
   Am 06.09.2026 an Snippet 4 geprüft: geschrieben, nachgemessen, zurückgesetzt.
   **Der Editorweg bleibt der Notnagel:** der Formularknopf verwirft programmatisch
   gesetzten Code stillschweigend (`CodeMirror.setValue`, `textarea.value`, `cm.save()`
   — dreimal geprüft am 02.09.2026). Dann hilft nur echter Mausklick in den Editor,
   `cm.setSelection()`, echter Tastendruck.
   **Zwei Dinge gelten weiter:** Bei 2,4 MB (Snippet 11) antwortet der Server mit
   leerem Rumpf, auch über REST — die Meldung sagt **nichts** darüber aus, ob
   gespeichert wurde; und `GET` auf Snippet 11 liefert ebenfalls leer. Den Code
   dieses einen Snippets holt man stattdessen aus `CODE_SNIPPETS_EDIT.snippet.code`
   auf `admin.php?page=edit-snippet&id=11`. Nach jedem Schreiben: Zeichenlänge nach
   dem Neuladen nachprüfen **und** die Live-Seite messen.
9. **Kein JavaScript direkt in ein Code-Snippet.** Das Plugin schaltet den Snippet
   dann selbsttätig ab. CSS-only oder eigener Hook.
10. **Wer einen Produkt-Slug ändert, muss im Router-Snippet die fest verdrahteten
    Adressen nachziehen.** Die Preis-Zuordnung läuft über den Slug; eine 301 rettet
    den Besucher, aber nicht die Zuordnung. Belegt in `docs/shop-preisanzeige.md`.
11. **Bei Steuer- und Zollfragen zuerst in die Projektunterlagen sehen, nicht ins
    Gesetz.** Es liegen schriftliche Auskünfte von ESTV, BAZG und deutscher
    Zollverwaltung vor; sie beantworten mehr als man vermutet und widersprechen teils
    der eigenen Herleitung. → `docs/behoerden-mwst-zoll.md`
12. **Bei rechtlich heiklen Punkten** (Widerruf, AGB, Auswahl-Mechanik) nicht selbst
    entscheiden, sondern markieren und nachfragen.
13. Neue Methoden aus AI-Workflow-Videos werden gegen die bestehende Pipeline
    getestet, nicht auf Zuruf übernommen.
14. **Claude Code kommt nicht überall hin.** `~/Documents` und `~/Desktop` sind durch
    TCC gesperrt — `ls` antwortet mit „Operation not permitted". Lesbar sind
    `~/Downloads` und `~/Projekte`. **Die externe Platte `/Volumes/Labi Extern` war am
    24.11.2026 voll lesbar**, wenn Labi sie anschliesst. Seit dem Aufräumen am 26.11.2026
    liegen die Ländergesichter dort nur noch als `OneFam/Gesichter nach Land/` — derselbe
    Satz wie auf dem Mac, jede Datei per md5 geprüft. Die Designer-Ordner (`NFTs `,
    `Gesichter SVG Files`) sind endgültig gelöscht; Nachweis in
    `OneFam/AUFRAEUMEN-PROTOKOLL.md` auf der Platte.
    Die EPS-Druckdaten liegen seit dem Aufräumen am 11.10.2026 in
    `~/Projekte/onefam-material/designs/onefam-eps` (253 Dateien, 215 MB) —
    **nicht mehr** in `~/Downloads/onefam-eps` (geprüft 17.10.2026).
    **Nach Land benannt** (EPS, EPS mit Flagge, SVG, alle PNG-Sätze, geprüft 24.11.2026):
    `~/Projekte/onefam-material/designs/gesichter-nach-land/`, Zuordnung in `UEBERSICHT.csv`.
    Mail.app ist dagegen per `osascript` erreichbar — nie über `~/Library/Mail`.

---

## Sprachregeln (rechtlich relevant — nicht abweichen)

Verwendete Begriffe: „Auswahl", „Jahreszyklus", „Entry", „Ausgewählt werden".

**Nie** Gewinnspiel-, Lotterie- oder Verlosungssprache. Kein „gewinnen",
„Verlosung", „Gewinnchance", „Teilnahme am Gewinnspiel", keine Glücks-Metaphern.
Der gesamte Launch-Text muss vor dem Livegang gegengelesen werden.

Wenn dir eine Formulierung einfällt, die in diese Richtung geht: nicht schreiben,
sondern nachfragen.

**Keine Gedankenstriche in Texten, die Besucher lesen** (Labi, 31.12.2026: „diese langen Bindestriche, das ist
typisch KI-like“). Weder der lange Strich noch der halblange mit Leerzeichen davor und danach; die Schrift Satoshi
zeichnet beide gleich breit. Stattdessen Punkt, Komma, Doppelpunkt oder Klammer; in Seitentiteln ` | `. Bereiche
wie „85–99a“ bleiben. Seit 31.12.2026 sind `messages/`, `messages/legal/`, `content/laendertexte/` und die fest
eingebauten Texte frei davon (je Sprache nachgezählt: 0). Im Shop ist seit 31.12.2026 alles frei davon, was Besucher sehen
oder als Mail bekommen: Versandklappe (Snippet 69), Stoffangabe und alle Erzähltexte (68), Kollektionstexte (70), die
Rechtstexte (11, 42, 117), die Warteliste (18), Seitentitel und Beschreibung der Rechtsseiten (38, mit ` | `), der
Betreff der Widerrufsbestätigung (116); die Bestätigung (119) und die Kundenmails von WooCommerce hatten keinen.
**Wer im Shop einen Text schreibt, schreibt ihn ohne Gedankenstrich. Wer in Snippet 11 einen englischen Satz der
Rechtstexte ändert, ändert im Wörterbuch `recht` von Snippet 42 den Schlüssel und alle vier Sprachen mit** (und in
117, wenn der Satz zur Widerrufsbelehrung gehört), sonst bleibt der Satz für Besucher englisch.
**Die sieben Zeilen des Muster-Widerrufsformulars beginnen seit 31.12.2026 mit einem Punkt („• “) statt mit dem Strich**
(Labis Entscheid; Snippet 11, 42 und 117, wortgleich, denn die englische Zeile ist der Schlüssel im Wörterbuch).
**Mit Absicht geblieben:** die abgeschalteten alten Seiten in Snippet 11 und
ihre Wörterbuch-Einträge, Snippet 44 und 101, der Adminbereich. Die Bildbeschreibungen der Mediathek tragen den Strich
weiter („… – Frau“); `lib/shop/katalog.ts` macht beim Lesen ein Komma daraus.

---

## Befehle

**Node ist nicht im PATH.** Jedem node/npm-Befehl voranstellen:

```bash
export PATH="$HOME/.local/node/bin:$PATH"
```

| Aufgabe | Befehl |
|---|---|
| Dev-Server | Browser-Pane (`preview_start` mit `{name: "onefam-dev"}`), **nicht** Bash |
| Produktionsbau | `npm run build` |
| Lint · Typen | `npm run lint` · `npx tsc --noEmit` (beide sind sauber zu halten) |
| Ziehungs-Tests | `node lib/draw/engine.test.mjs` |
| Pool-Tests | `node --experimental-strip-types lib/pool/accounting.test.ts` |
| Abrechnungs-Tests | `node --experimental-strip-types lib/pool/abrechnung.test.ts` |
| Motiv → EPS-Datei finden | `python3 tools/motiv-finden.py --seite <PDF-Seite>` |
| Motive gegen Druckgrenzen messen | `python3 tools/sieb-messen.py --ziel <csv>` |
| Auf Lieferantenantwort warten | `bash tools/postfach-waechter.sh` |
| Shop vor und nach einem Eingriff vergleichen | `python3 tools/shop-vergleich-messen.py <datei.json>` |
| Neue oder geänderte Seiten an Bing melden (IndexNow, nach dem Push) | `node tools/indexnow-melden.mjs <adresse> …` oder `--alle`; `--probe` sendet nichts |
| Datenbank sichern (läuft täglich von selbst über launchd; Protokoll `docs/privat/sicherungen/protokoll.log`) | `node tools/datenbank-sichern.mjs`; prüfen mit `--pruefen <datei>` |
| Währungs- und Lieferland-Tests | `node --experimental-strip-types lib/shop/waehrung.test.ts` |
| Vorbestell-Tests (Runde, Kaufsperre) | `node --experimental-strip-types lib/shop/vorbestellung.test.ts` |
| Auswahl-Test (geparkte Auswahl trägt niemanden ein: `/join/bestaetigen` leitet als Erstes auf die Warteliste um) | `node --experimental-strip-types lib/auswahl.test.ts` |
| Wartelisten-Test (Ziel 25 Einträge seit 31.12.2026, dieselbe Zahl wie die Mindestmenge einer Runde; welcher Satz bei welchem Stand) | `node --experimental-strip-types lib/shop/warteliste.test.ts` |
| Bild-Tests (freistehende Bilder: Namen des Shops, Liste gegen Dateien; Galerie je Farbe) | `node --experimental-strip-types lib/shop/schwebebilder.test.ts` · `… lib/shop/farbbilder.test.ts` |
| Grössentabellen-Test (Tabelle des Shops wird hochkant gedreht) | `node --experimental-strip-types lib/shop/masstabelle.test.ts` |
| Bildwache-Test (Skript, Stilblatt und Baustein tragen dieselben Merkmale; Bild erst sichtbar, wenn geladen; ohne JavaScript Hintergrund statt Bild; kein Bild am Baustein vorbei; ausgeblendete Kachel der Länderwand ohne Bild) | `node --experimental-strip-types lib/shop/bildwache.test.ts` |
| Vorbestell-Runde und Fusszeile mit vorgestellter Uhr prüfen (lokaler Bau, bestellt nichts) | `PW_ORT=~/.local/webshot node tools/uhr-probe.mjs http://localhost:3111` |
| Währungsanzeige mit nachgestelltem Gerät prüfen (bestellt nichts) | `node tools/waehrung-probe.mjs --zeitzone Europe/Berlin --browsersprache de-DE --seite de --land DE` — das IP-Land lässt sich nur lokal vorspielen: `--basis http://localhost:3001 --ip-land CH` |

`*.test.ts` ist aus `tsconfig.json` ausgeschlossen, weil es mit expliziter
`.ts`-Endung importiert — das versteht nur node.

**Migrationen laufen über kein Skript.** Nummerierte Dateien in
`supabase/migrations/` werden im Supabase-SQL-Editor eingefügt oder über den
Supabase-MCP angewendet. Alle bisherigen sind additiv; **nie eine schon angewendete
ändern** — immer eine neue Nummer.

---

## Architektur

Next.js 15 App Router · React 19 · TypeScript strict · Tailwind v4 · Supabase ·
Vercel (`main` → Auto-Deploy). Pfad-Alias `@/*` → Repo-Wurzel.

### Middleware macht zwei Dinge, und die Reihenfolge zählt

`middleware.ts` erledigt Sprach-Routing **und** Supabase-Session in einem Durchlauf.
Zwei Fallen:

1. **Nie ein frisches `NextResponse.next()` bauen und zurückgeben** — das verwirft
   still die Sprach-Umschreibung von next-intl, und die ganze Seite fällt ohne
   Fehlermeldung auf Englisch zurück. Supabase-Cookies werden *auf* die
   intl-Antwort gesetzt.
2. **`OHNE_SPRACHE`** listet die Pfade ausserhalb von `app/[locale]/` (`/admin`,
   `/api`, `/auth`, `/login`, `/mein-bereich`, `/archiv`, `/join/bestaetigen`,
   `/dev`, `/design`) plus `DATEIEN_OHNE_SPRACHE` (`/sitemap.xml`, `/robots.txt`).
   Sie laufen weiter *durch* die Middleware (sie brauchen die Session), umgehen aber
   next-intl. Eine Seite übersetzen = unter `app/[locale]/` verschieben, Texte
   ergänzen **und** aus dieser Liste nehmen — sonst 404 oder unübersetzt (und ihr
   eigenes `layout.tsx` löschen, siehe nächster Abschnitt).

### Seiten sind vorgebaut — das Wurzel-Layout liest die Anfrage nicht (seit 31.12.2026)

`app/layout.tsx` **reicht nur durch.** `<html>`, Schriften, Bildwache und Texte stehen in `app/geruest.tsx`; die
Sprache bekommt das Gerüst gesagt: von `app/[locale]/layout.tsx` (aus der Adresse) und von den Layouts der
deutschen Seiten ohne Sprachpräfix (`/login`, `/mein-bereich`, `/join/bestaetigen`, `/admin`). **Wer in
`app/layout.tsx` oder `app/geruest.tsx` `headers()`, `cookies()` oder `getLocale()` aufruft, lässt wieder jede
Seite bei jedem Aufruf neu rechnen** — so war es bis 31.12.2026: Die Bauausgabe zeigte „●“, vorgebaut war nichts
(`.next/prerender-manifest.json`: 8 Dateien; jede Antwort `no-store`; bei Vercel 210 000 Funktionsaufrufe auf
290 000 Abrufe in 30 Tagen). `bildwache.test.ts` wacht darüber. Daraus folgt:

- **Eine neue Seite ausserhalb von `app/[locale]/` braucht ein eigenes `layout.tsx` mit dem Gerüst**, sonst hat
  sie kein `<html>`.
- **Länder- und Produktseiten werden beim ersten Aufruf gebaut** und fünf Minuten gespeichert
  (`generateStaticParams` gibt mit Schalter eine leere Liste zurück). Alle beim Bauen vorzubauen überlastet den
  Shop: Am 31.12.2026 antwortete er dabei mit 503, der Bau brach ab.
- **Lesende Abrufe beim Shop laufen über `lib/shop/abruf.ts`** (höchstens vier gleichzeitig, Zeitgrenze,
  Wiederholung), nie über blosses `fetch`.
- **Eine gespeicherte Seite kann älter sein als der Tag.** Was vom Datum abhängt, entscheidet der Browser:
  die Vorbestell-Runde (`kaufstandMitWechseln` in `lib/shop/vorbestellung.ts`; die Regel „ab wann offen“ steht
  dort ein zweites Mal neben Snippet 119) und das Jahr der Fusszeile (`components/Jahr.tsx`).
- **Es gibt zwei 404-Seiten** (`app/[locale]/not-found.tsx` in der Sprache der Adresse, `app/not-found.tsx`
  deutsch für den Rest) **und zwei Fehlerseiten** (`app/[locale]/error.tsx`, `app/global-error.tsx`); die Texte
  stehen in `lib/fehlertexte.ts`.
- **Die Rechtstexte gehen nicht an den Browser** (`app/geruest.tsx` gibt nur `legal.layout` weiter). Wer in einer
  `'use client'`-Datei einen anderen Teil von `legal` braucht, nimmt ihn dort dazu.
- **Die 404-Seite der Wurzel reist mit jeder Seite mit** (Next.js legt sie als Rückfall bei). Deshalb bekommt sie das
  Gerüst mit `ohneTexte`: Mit dem vollen deutschen Textsatz trug jede englische, französische und spanische Seite
  26 536 Zeichen deutsche Texte zusätzlich im HTML (gemessen 31.12.2026 an `/fr/kosovo`). Was in `app/not-found.tsx`
  steht, darf im Browser keinen Text aus `messages/` brauchen. `bildwache.test.ts` wacht darüber.

Nachmessen nach einem Eingriff: `npm run build`, dann muss `.next/prerender-manifest.json` rund 50 Seiten nennen,
und `curl -sI` auf eine Länderseite des gebauten Stands zeigt `s-maxage=300` statt `no-store`.

### i18n

`next-intl`, Sprachen `en` (Standard, **ohne Präfix**) · `de` · `fr` · `es`. Die
Konfiguration steht vollständig in `i18n/routing.ts` — auch die Helfer `homePath`,
`joinPath`, `legalPath`, `shopUrl`; die benutzen statt Adressen zu tippen.
Für Links auf „den Shop“ gilt seit 21.11.2026 `shopEinstieg(locale)`: Er führt auf
shop.onefam.ch, solange `NEXT_PUBLIC_SHOP_AUF_ONEFAM` nicht `1` ist, sonst auf die
Übersicht `/shop-by-country` auf onefam.ch (Shop-Aufbau: `docs/plan-zusammenfuehrung-onefam.md`).
**Seit 22.11.2026 steht der Schalter in Vercel auf `1`: der Shop läuft auf onefam.ch** (Übersicht, Länder,
Produkte, Warenkorb, Kasse). Der alte Shop auf shop.onefam.ch liefert im Hintergrund weiter Katalog, Preise, Kasse (Store API), zahls.ch, Warteliste und Bilder (PodOS seit 06.12.2026 getrennt). **Seine Kundenseiten sind seit 24.11.2026 abgeschaltet** (Snippet 118, leitet auf onefam.ch/shop-by-country; ausgenommen Rechtstexte (ohne Datenschutz: der leitet seit 06.12.2026 auf onefam.ch/datenschutz), Warteliste-Links, wc-api, order-received/-pay, robots.txt; Admins sehen die alte Seite mit `?of_alt=1`). Rückgängig: Snippet 118 deaktivieren, WP Super Cache leeren.
**Derselbe Schalter sperrt die Shop-Seiten selbst:** Ohne ihn antworten Länderseiten, Produktseiten,
Warenkorb, Kasse und `/api/shop/*` mit 404; nur `/widerruf` ist immer erreichbar. Vor einem Push den
Bau ohne Schalter prüfen (`NEXT_PUBLIC_SHOP_AUF_ONEFAM=0 npm run build`, dann `/de/irgendwas` → 404):
Am 21.11.2026 machte eine leere Liste in `generateStaticParams` aus jeder unbekannten Adresse einen 500
(Ursache war das Wurzel-Layout, das die Anfrage las; seit 31.12.2026 nicht mehr, ohne Schalter bleibt trotzdem der Platzhalter).

Es gibt **kein `app/page.tsx`**. Die präfixlose englische Seite kommt aus
`app/[locale]/page.tsx` über die interne Umschreibung `/` → `/en`.

Die Spracherkennung ist bewusst von Hand gebaut (`i18n/geo.ts`: Cookie →
nicht-englisches `Accept-Language` → Vercel-Länderkopf → Englisch), **nicht** die von
next-intl — daher `localeDetection: false`. Wieder einschalten hiesse zwei
konkurrierende Weiterleitungen.

Texte: `messages/<locale>.json`, in `i18n/request.ts` verschmolzen mit
`messages/legal/<locale>.json` unter dem Namensraum `legal`.

### Ländertexte und Suchmaschinen (seit 06.12.2026)

**„Was dieses Land ausmacht“ steht im Repo, nicht mehr im Shop:** `content/laendertexte/<sprache>.json`,
250 Länder × vier Sprachen, je sieben Felder (`fuer`, `motiv`, `sagt`, `detail`, `zeichen`, `fuer_wen`,
`schluss`). Gelesen wird nur serverseitig über `lib/shop/laendertexte.ts` — **nie in `messages/` legen**, das
ginge mit jeder Seite an den Browser. Snippet 68 und 70 im Shop sind nur noch Rückfall (Logo-Linien, fehlende
Sprache). Wer einen Ländertext ändert, ändert ihn hier, in allen vier Sprachen. Jede Tatsache darin ist geprüft
(Arbeitsordner mit Befunden und Skripten nur lokal: `docs/privat/laendertexte/`); neue Angaben erst belegen.
Für die Texte gelten die Sprachregeln unten — auch „Preis“ als Auszeichnung und Redensarten wie „um die Wette“
bleiben draussen. **`motiv` und `zeichen` beschreiben das Bild, nicht die amtliche Flagge:** Syrien, Kirgisistan,
Afghanistan und Nordirland zeigen ältere oder inoffizielle Flaggen und bleiben so (Labi, 06.12.2026).

**Eine Länderadresse hat zwei Gestalten** (`app/[locale]/[kategorie]/page.tsx`): mit Produkten die Kollektion,
ohne Produkte, aber mit Text die Seite „noch nicht bestellbar“ mit Warteliste (`components/shop/WunschLand.tsx`).
Antwortet der Katalog nicht, wirft die Seite für Länder mit Produkten einen Fehler, statt die falsche Gestalt
zu zeigen — Absicht.

**Shop-Seiten dürfen in den Index:** Titel und Beschreibung kommen aus `lib/shop/seoTexte.ts` und
`messages/<sprache>.json` → `shop_seo` (Muster „Land + Kleidungsstück“, mit den Wörtern, die getippt werden:
Pullover, Sweatshirt, sweat à capuche, sudadera). Produktdaten (`lib/schema.ts`) melden **nie `InStock`** — nur
`PreOrder` in einer offenen Runde, sonst `OutOfStock`. Kein Preis in der Beschreibung, kein „kaufen“, keine
Wörter wie Trikot, Nationalmannschaft, Fanartikel (falsche Suchabsicht, Begriffe der Verbände).
**Die Beschreibung trägt beide Sätze der Kollektion** (`motiv` und `fuer`), höchstens 158 Zeichen: Passen sie neben
den langen Pflichtteil nicht, nimmt `seoTexte.ts` den kurzen (`shop_seo.*_beschreibung_kurz`, seit 25.12.2026 —
vorher fehlte der zweite Satz auf 53 von 128 Seiten). Wer einen der Sätze oder einen Pflichtteil ändert, misst
alle Seiten nach, in allen vier Sprachen.

**Jedes Bild der öffentlichen Seiten läuft über `components/shop/ShopBild.tsx`, nicht über `next/image` oder `<img>`
direkt** (Shop seit 25.12.2026, Startseite, `/join` und Rechtstexte seit dem Umbau vom 25.12.2026 nachts): Der Baustein
wiederholt einen gescheiterten Abruf, und ein Bild ist **unsichtbar, bis es geladen ist** („Bildwache“) — so zeichnet
der Browser nie ein Fehlbild, auch nicht für einen Augenblick (Labi: „das darf nicht sein“). Die Bildwache hat drei
Teile, die nur zusammen wirken: das Skript aus `lib/shop/bildwache.ts` (steht in `app/geruest.tsx` als Erstes im
`<body>`), die Regeln in `app/globals.css` und das Merkmal `data-shopbild` am Bild. Für ein schlichtes `<img>` gibt es
`ShopBildSchlicht`. **Ohne JavaScript zeichnet das Bild sich nicht selbst:** Es bekommt einen leeren Inhalt, und die
Datei liegt als Hintergrund darunter (Adresse in `--bild`, gerechnet in `lib/shop/ersatzbild.ts`); scheitert der Abruf,
ist dort nichts. Daraus folgen fünf Regeln, über die `bildwache.test.ts` wacht:
**(1)** Kein `<img>`, `<picture>` oder `next/image` ausserhalb von `ShopBild.tsx` (ausgenommen die geparkte
`VotingDesignMap.tsx`). **(2)** Am Bild stehen nur `object-contain`, `object-cover`, `object-top`; eine andere
`object-`Klasse braucht ihre Regel in `globals.css`. **(3)** Ein Bild mit `w-auto` oder `h-auto` trägt `width` und
`height`; die Wortmarke dazu ihr genaues Seitenverhältnis (`aspect-[1312/273]`), weil ihre Angaben es nur fast treffen. **(4)** Ein Bild trägt keinen eigenen Hintergrund (`bg-…`): Mit JavaScript wäre er vor dem Laden mit
versteckt, ohne JavaScript gehört der Hintergrund der Datei (das Vorschaubild im Fenster der Länderwand liegt deshalb
auf dem Feld um das Bild). **(5)** Was ausgeblendet ist, trägt kein Bild im HTML (Länderwand, seit 26.12.2026): Ohne
JavaScript gilt `loading="lazy"` nicht, der Browser holt jedes `<img>` sofort. Die Länderübersicht holte so 259 Bilder
auf einmal (12,3 MB), und die Verbindung zu Vercel riss dabei in 6 von 23 Aufrufen mitten im Laden ab; ohne JavaScript
holt niemand ein Bild neu. **Keine Seite soll deutlich mehr als 40 Bilder auf einmal holen** (heute höchstens 37).
Dazu gehören zwei Dinge der Startseite, die ohne JavaScript sonst leer oder falsch
dastünden: Abschnitte aus `Reveal.tsx` tragen `data-reveal` (sonst blieben sie durchsichtig), und der Film steht in
einem Feld mit `data-film` (ohne JavaScript zeigt es das Standbild, weil der Browser sonst eine Bedienleiste über den
Film zeichnet). Wer daran etwas ändert, misst mit den Skripten nach, die der Kopfkommentar von `ShopBild.tsx` nennt.
**Die Grössentabelle dreht onefam.ch um** (`lib/shop/masstabelle.ts`: eine Zeile je Grösse); der Shop liefert sie
weiter quer (Snippet 61).

### Supabase und die Auth-Grenze

Drei Clients, und der falsche ist ein Sicherheitsfehler:

- `lib/supabase/client.ts` — Browser
- `lib/supabase/server.ts` — Server-Komponenten/Actions, **nutzergebunden**. Bewusst
  fürs Voting benutzt, damit RLS die Prüfung übernimmt: Käuferstatus, offene Runde,
  Frist — alles in SQL, nicht in TypeScript.
- `lib/supabase/admin.ts` — Service-Rolle, **umgeht RLS, nur serverseitig**. Nie aus
  einer `'use client'`-Datei importieren.

Der Admin-Zugang ist eine `user.email === process.env.ADMIN_EMAIL`-Prüfung **in jeder
Datei einzeln** — es gibt kein Middleware-Gate. Jede neue Datei unter `app/admin/`
muss selbst prüfen.

### Fachmodule

- **Ziehung** (`lib/draw/`) — `engine.mjs` ist rein und ohne Abhängigkeiten (`.mjs` +
  `.d.mts`, damit der Test unter blossem node läuft). Ziehungen sind aus
  `(entries, pool, refCost, randomness)` reproduzierbar und ohne E-Mails prüfbar.
- **Pool** (`lib/pool/`) — `accounting.ts` ist rein:
  `Marge = Brutto − COGS − Versand − Gebühren`, `Gutschrift = max(0, Marge) × Anteil`.
  Ein Verlustgeschäft belastet den Pool **nie**. `service.ts` schreibt
  `pool_ledger`-Zeilen, ein DB-Trigger bewegt `pool_state.amount_chf`.
  **Anteil: 10 % der Marge** (Migration `0013`) — bewusst ein Startwert, er steht in
  `cost_config.pool_share_pct` und nirgends im Code.
- **Monatsabrechnung** (`lib/pool/abrechnung.ts`, `/admin/pool/abrechnung`,
  Migration `0014`) — **`overhead_costs` schreibt nie ins `pool_ledger`.** Lohn,
  Hosting und Werbung sind Kosten des Unternehmens, nicht eines Verkaufs; zöge man
  sie ab, wäre die Zusage „ein Anteil am Gewinn geht in den Pool" eine andere als die
  gemachte. Ist ein Monat rot, behält der Pool alles. Test 3 in `abrechnung.test.ts`
  scheitert, wenn das jemand aufhebt.
- **WooCommerce** (`app/api/woo/webhook/route.ts` + `lib/woo/`) — HMAC-SHA256 base64
  über den **Rohtext** gegen `X-WC-Webhook-Signature`. Drei Abweichungen von Shopify,
  alle im Code begründet:
  1. **Kein `orders/paid`** — nur `order.created`/`order.updated`; bezahlt bzw.
     rückabgewickelt steht im Feld `status`.
  2. **Der Idempotenzschlüssel enthält den Status** (`order:<id>:<status>`). Ohne ihn
     würde eine spätere Retoure stillschweigend verschluckt.
  3. **Der Einrichtungs-Ping** trägt weder Signatur noch Thema und muss mit 200
     beantwortet werden — sonst wird der Webhook nie aktiv.
- **PodOS** (`lib/podos/client.ts`) — nur lesender COGS-Abgleich. Seit 06.12.2026 ohne Gegenstück: PodOS ist
  vom Shop getrennt, der Baustein ist ohne Schlüssel wirkungslos.

> **⚠️ Vorbehalt über der ganzen Kalkulation** (02.09.2026, aktualisiert 13.11.2026):
> **Die Registrierungspflicht in Deutschland ist bestätigt.** Finanzamt Konstanz,
> 10.11.2026 (unverbindlich): Verkäufe an deutsche Kunden sind in DE steuerpflichtig,
> keine Kleinunternehmerregelung, Empfangsbevollmächtigter in DE ist Pflicht, EU über
> OSS. Registriert ist OneFam **noch nicht**. Danach reicht es nicht, `supplier_vat_pct`
> umzustellen: Der **Umsatz** muss für DE/EU netto gerechnet werden, und heute bekommt
> `creditPoolForOrder` die Bruttosumme als Ertrag. Für einen Hoodie nach DE:
> Marge 44.09 → 36.62, Pool 4.41 → 3.66. Diese Rechnung zieht die 19 % von Shirt-King
> als Vorsteuer ab — **zu Recht**: Konstanz hat am 13.11.2026 telefonisch bestätigt, dass
> ein Drucker, der das Textil stellt, eine Lieferung mit USt erbringt.
> **Bei Vorbestellungen** entsteht die Steuer mit dem Zahlungseingang (Kz. 81 im Monat der
> Zahlung, bei Erstattung im Monat der Rückzahlung als Minus) — von Konstanz am 13.11.
> bestätigt. Deshalb muss die Registrierung vor dem Start stehen.
> **Ware direkt nach Basel** gehört nur dann nicht in die deutsche Voranmeldung, wenn der
> **Lieferant** Ausführer und Zollanmelder ist. → `docs/behoerden-mwst-zoll.md`

### Design und Marke

- `lib/brand.ts` hält den Marken-Verlauf — einzige Quelle für Gesichtsmarke,
  Pool-Zahl und jeden „Join the Fam"-Knopf. Die Stufen nicht einbetten.
  **Eine Ausnahme seit 31.12.2026 (Labi):** Oben auf der Startseite ist der erste Knopf Gold und führt zum Shop;
  „Join the Fam“ steht dort daneben nur mit Rahmen (`components/Hero.tsx`). Den Verlauf tragen weiter der Knopf der
  Kopfzeile und der Abschluss der Seite.
- `app/globals.css` definiert Palette und Schriften als CSS-Variablen, für Tailwind
  über `@theme inline` (`bg-bg`, `text-secondary`, `text-gold`, `font-display`,
  `font-body`, `font-serif`). **Tokens benutzen, keine rohen Hex-Werte.**
- Hintergrund `#0A0A0A`, Gold `#C9A84C`. Schriften lokal als woff2 über
  `next/font/local`: **EB Garamond** (`font-serif`, Gewicht 400) für Überschriften und
  Zitate aller öffentlichen Seiten — seit 18.10.2026, von Labi in der Vorschau gewählt,
  Begründung in `docs/REFERENZ-brandsite.md` — seit 19.10.2026 auch Handymenü, Zitatzeichen,
  Fusszeilen-Claim und die Erzählung bei „Warum“; Satoshi (`font-body`) für allen
  sachlichen Fliesstext (Zeilenabstand 1,75, Laufweite 0.012em). **Zwei Schriften, nicht
  drei:** Cabinet Grotesk (`font-display`) steckt nur noch in den geparkten
  Voting-Bausteinen und im Adminbereich und wird seit 31.12.2026 nicht mehr vorgeladen (`app/schriften.ts`); die Wortmarke ist ein Bild, keine Schrift. Textspalten
  höchstens 31rem (≈ 50–55 Zeichen). Mobile-first.
- **Nicht erwünscht:** Countdown-Timer, dekorative Verläufe, Glow, Orbs, Stockfotos.
  Der eine Marken-Verlauf ist die Ausnahme — Hintergrund in
  `docs/shop-und-pool-details.md`.
- Wortmarke **nach Höhe skalieren**, nie nach Breite. Seitenverhältnis 4,81:1,
  Strichstärke 17,5 Einheiten. Im Verbund sitzt sie auf **45 %** der Höhe der
  Gesichtsmarke.
- **SVG-Data-URIs ohne `width`/`height` versagen in iOS Safari** — echte Bilddatei
  nehmen.
- Die Wortmarke gibt es auch **im Markenverlauf**: `public/assets/onefam-wortmarke-verlauf.svg`. Nur für **grosse, stehende**
  Flächen wie Video-Abbinder — **nie im Nav, in der Fusszeile oder im Lockup**. Dort ist
  sie 16–24 px hoch, das sind 2,1–3,1 px Strich; der Verlauf zerfällt in bunte Buchstaben
  und der Kontrast fällt am violetten Ende von 16,03:1 auf 3,56:1. Begründung in der Datei.
- Bausteine: `MaxWidth` (1680 px), `Nav` (`ueberHero` nur auf der Startseite),
  `SectionBg`, `Reveal`, `Zweispalter` (seit 31.12.2026: ab 1024 px Etikett und Überschrift links, Inhalt rechts;
  zwei gleiche Spalten mit 40 px Abstand, dieselbe Mitte wie die zwei Fotos der Stücke; darunter einspaltig).
  Ein neuer Text-Abschnitt der Startseite nimmt ihn, statt am linken Rand zu stehen.

### SEO

`SITE_URL` in `lib/seo.ts` ist absichtlich fest auf `https://onefam.ch` — aus der
Umgebung abgeleitet würde jede Vercel-Vorschau sich selbst als kanonisch ausgeben.
`next.config.ts` setzt `X-Robots-Tag: noindex` für jeden `*.vercel.app`-Host.

---

## Bildproduktion (Modellbilder, Mockups)

Läuft über Higgsfield. **Vollständiges Vorgehen für ein Land: `docs/RUNBOOK-laenderlauf.md`**
(Bildsatz, Sollfarben, Druckmasse, Dateinamen, Produkt verdrahten, Länderseite,
Aufräumen). Diese Regeln gelten immer und werden nicht neu verhandelt:

* **Keine Standbein-Posen.** Gewicht gleichmässig auf beiden Füssen, Hüfte gerade.
* **Keine Oberkörperdrehungen.** Brustkorb frontal zur Kamera, sonst sitzt der flach
  gestempelte Druck nicht.
* **Motive immer auf hellem und auf dunklem Stoff ansehen.** Auf Weiss verschwinden
  weisse Flaggenteile und damit die halbe Information.
* Druckdateien vor dem ersten Bild gegen den Illustrator-Master prüfen, **nie** gegen
  die SVG-Vorschau im Browser — die zeigt denselben Rotationsfehler und bestätigt ihn.
* Ländermodelle: Supermodel-Niveau, Ethnizität passend zum Land, Mann und Frau eines
  Paares dürfen **nicht wie Geschwister aussehen**.
* **Kein ByteDance-4K-Upscale** — schärft Gesichter, erfindet aber eine Rippenstruktur
  im Stoff.
* **Gesichter sind nicht austauschbar.** „Hohe Wangenknochen, gerade Nase, kantiger
  Kiefer, dunkles Haar" ist keine Ethnizität, sondern die Standard-Modellschablone.
  Vor dem Schreiben die Beschreibung des zuletzt gemachten Landes danebenlegen —
  decken sich mehr als zwei Merkmale, ist sie nicht fertig.
  → `docs/REGEL-gesichter.md`

---

## Aktueller Stand — vor Arbeit am Trichter lesen

Die Seite steht **trust-first**: die kostenlose Auswahl und das Käufer-Voting sind
gebaut und getestet, aber **bis zur rechtlichen Freigabe geparkt**. `/join` ist eine
schlichte Warteliste (`app/actions/join.ts` → `waitlist`, Migration `0008`),
**`/join/bestaetigen` leitet seit 31.12.2026 auf die Warteliste um** (Labi; Schalter `AUSWAHL_FREIGEGEBEN` in
`lib/auswahl.ts`; vorher trug die Adresse jeden Angemeldeten für das Jahr ein und verschickte „deine Teilnahme ist
bestätigt“; die Seite bleibt als Weg zurück stehen, `lib/auswahl.test.ts` wacht darüber),
`/reiseziel` ist **gelöscht**, während mehrere Verweise noch dorthin zeigen.
`HowItWorks`, `DestinationVote`, `JoinForm`, `CountUp`, `ReisezielVoting` liegen
absichtlich unbenutzt in `components/`. **Nicht als toten Code aufräumen** — das ist
der Weg zurück, beschrieben in `docs/handover-shop-pool.md`.

`/dev` und `/design` **sind am 08.09.2026 entfernt worden** (in Git bis Commit
`8e37e8e` enthalten). Wer sie zurückholt, trägt sie wieder in `OHNE_SPRACHE`
in `middleware.ts` ein — sonst antworten sie mit 404.

---

## Konventionen

- Kommentare auf Deutsch, lang, und sie erklären **warum** — oft mit dem Datum der
  Änderung und dem, was das alte Verhalten kaputt gemacht hat. Wer eine solche
  Entscheidung ändert, **aktualisiert den Kommentar, statt ihn zu löschen**.
- Commit-Nachrichten auf Deutsch, reines ASCII (`ue`/`ae`/`oe`), beschreiben die
  Wirkung: `Kopfzeile: Verlauf statt Balken mit Kante`.
- Rechts- und Firmenangaben (Adresse, Telefon) stehen in `lib/schema.ts`, bewusst
  **nicht** in den Übersetzungen — sie dürfen nicht je Sprache abweichen.
- Geheimnisse gehören in `.env.local` und die Vercel-Variablen. `NEXT_PUBLIC_*`
  werden beim Bauen eingebacken — ändern heisst neu deployen.

---

## Offene Baustellen

- **Finanzamt Konstanz** — hat am **10.11.2026** per Mail geantwortet (Frau Günzler,
  SG 5/5, nach einem Telefonat) und dabei die Vordrucke zur Registrierung geschickt.
  Die Rückfrage zum neuen Modell (10.11.2026) hat sie **am 13.11.2026 telefonisch**
  beantwortet, schriftlich kommt nichts (Abschrift nur lokal in `docs/privat/`).
  Offen: Ausführer/Zollanmelder für die Ware nach Basel mit dem Lieferanten klären,
  Steuerberater für Soll/Ist. Danach Fragebogen,
  Empfangsvollmacht, OSS, **LUCID** — alles vor dem Start der Vorbestellung.
  → `docs/behoerden-mwst-zoll.md`
- **Ausführer-Vereinbarung mit Shirt-King** — **am 21.09.2026 um 20:18 gefragt**,
  eigener Betreff, Antwort steht aus. Vorher war sie im PodOS-Chat schon einmal
  gestellt worden und **untergegangen**, weil sie neben einem anderen Thema
  stand. → `docs/entwuerfe/anfrage-ausfuehrer-heldenwerbung.md`
- **⚠️ Vorbestellung in Runden — seit 06.12.2026 im Shop, erste Runde ab 04.01.2027.** Hinter einer Bestellung steht
  kein Hersteller mehr von selbst (PodOS getrennt). **Labi am 06.12.2026:** nur noch bezahlte Vorbestellung; Runde
  längstens 8 Wochen; **Mindestmenge 25 Stück je Gruppe — Hoodie für sich (Siebdruck), Shirt und Sweater zusammen**;
  darunter Erstattung dieser Teile; Lieferung spätestens 8 Wochen nach Rundenende; zuerst nur Albanien, alles andere
  gesperrt mit Warteliste. **Die Runde steht an einer Stelle — im Shop** (Snippet 119 „OneFam Vorbestellung“, Quelle
  `docs/shop-snippets/onefam-vorbestellung.php`); onefam.ch liest sie nur (`lib/shop/vorbestellung.ts`). **Ohne
  Antwort des Shops ist nichts bestellbar — Absicht.** **Die Runde öffnet am 04.01.2027 von selbst;** soll sie das
  nicht (Konstanz, Muster von Druckstoff): im Snippet `start` leeren. Die Bedingungen stehen sinngleich an **vier**
  Stellen: `VorbestellHinweis.tsx` (Produktseite, Warenkorb, Kasse), Bestellbestätigung (Snippet 119), AGB Ziffer 4
  und Rückgaberichtlinie Ziffer 2 des Shops — wer eine ändert, ändert alle. Die Rechtstexte des Shops entstehen aus
  `docs/privat/shop-snippets/paket_agb_bauen-06122026.py` (vier Sprachen; Snippet 11 englische Quelle, Snippet 42
  Übersetzungen) und werden per Prüfsumme eingespielt.
- **Versand seit 06.12.2026:** EU aus Deutschland, Schweiz und Liechtenstein aus der Schweiz — **für Kunden kein
  Zoll**. Pauschale je Bestellung: **Deutschland 7,00 €, übrige EU 15,00 €, Schweiz und Liechtenstein CHF 9.00.**
  Im Shop stehen dafür **CHF 6.36 und 13.64** (krumm mit Absicht: CURCY rechnet Versand mit Kurs 1,10 um und kennt
  keinen Versand-Festbetrag) und CHF 9. Die Beträge stehen auch als Text in Snippet 69 (Produktklappe), in der
  Versandrichtlinie (Snippet 11) und seit 12.12.2026 in den Produktdaten für Google (`lib/schema.ts`, `VERSAND`) —
  **wer eine Versandzone ändert, zieht alle drei nach.** Noch nie an der Kasse gesehen,
  weil bis zum Start nichts in den Warenkorb geht. Herleitung und Paketpreise: `docs/stand.md`, oberster Abschnitt.
- **Datenschutzerklärung für Website und Shop** — am 06.12.2026 neu geschrieben (DSG und DSGVO, 17 Ziffern,
  vier Sprachen), auf Labis Wunsch **ohne Anwalt**; AGB Ziffer 1 und 7 und Impressum berichtigt, die Kasse
  verlinkt `onefam.ch/datenschutz`, die alte Datenschutzseite im Shop leitet dorthin (Snippet 118).
  **Hersteller im Text: nur Druckstoff** — PodOS/Shirt-King ist seit 06.12.2026 vom Shop getrennt. Wer am
  Shop etwas ändert, das Daten betrifft (neuer Dienstleister, neues Cookie, anderer Versand), zieht Ziffer 5,
  6, 12 und 13 nach — in allen vier Sprachen. Die Fristen aus Ziffer 13 stehen auch im Shop (WooCommerce →
  Konten & Datenschutz: 30 Tage / 132 Monate). **Vertreterin in der EU (Art. 27 DSGVO) steht seit 06.12.2026 in
  Ziffer 1:** Angaben in `lib/schema.ts` (`EU_VERTRETUNG`), Block `vertreter`; endet die Vertretung, Block und
  die zwei Absätze darum in allen vier Sprachen herausnehmen. Offen: Labi und sie unterschreiben die
  schriftliche Bestellung von Hand, und sie bekommt das Verarbeitungsverzeichnis (beides nur lokal in
  `docs/privat/vertraege/`; **das Verzeichnis bei jeder Änderung der Datenverarbeitung nachführen**). Der
  Vertrag mit zahls.ch ist seit 06.12.2026 unterschrieben, der mit Infomaniak gilt ohne Unterschrift.
  → `docs/stand.md`
- **Neue Produktbilder für die vier Länder (Stick für Shirt und Sweater seit 20.12.2026 live, Hoodies seit
  23.12.2026):** 328 Bilder (200 Stick, 128 Hoodie), je Farbe Modell, Modell, Nahbild, freihängend; 246 davon
  schweben (`public/shop/schwebend/`, `lib/shop/schwebebilder.ts`), die 82 Nahbilder bleiben rechteckig. Alle zwölf
  Produkte sind im Shop umgehängt und in jeder Farbe geprüft.
  **Für neue Bilder gilt die Reihenfolge: erst die Seite live, dann im Shop umhängen** — sonst stehen neue Bilder
  im hellen Kasten. Das Variantenbild bleibt das freihängende Teil (Farbwahl, Warenkorb), die Galerie folgt der
  Reihenfolge im Shop (`lib/shop/farbbilder.ts`). **Bei den Hoodies steht das Druckverfahren nirgends** (Siebdruck
  oder DTF ist nicht entschieden) — auch nicht im Alt-Text. Die alten Bilder liegen weiter in der Mediathek, nur
  nicht mehr in den Galerien. Hochgeladen wird über die REST-Schnittstelle, eine Datei nach der anderen: die Seite
  „Medien hochladen“ lehnte am 23.12.2026 die grossen Bilder ab. Messwerte, Sicherung des Vorher-Stands und was am
  Material aufgefallen ist: `docs/stand.md`, oberster Abschnitt (Hoodies) und Abschnitt vom 20.12. (Stick).
- **Logo-Linie seit 24.12.2026 mit neuen Bildern — der Shop folgt den Bildern (Labi, „Weg A“):** Die sechs Produkte
  (Logo Black, OneFam Logo) zeigen 34 Farben, je Farbe Modell, Modell, Nahbild, freihängend. **178 Varianten von 21
  Farben ohne neues Bild sind abgeschaltet, nicht gelöscht** (privat, Preise behalten), 80 Varianten für 9 neue
  Farben sind angelegt; die alten Bilder liegen weiter in der Mediathek. **Logo White und Logo Pink sind seit
  25.12.2026 öffentlich** (Labis Ja; sechs Produkte, Kategorien `logo-white` und `logo-pink`, 33 Farben) — **nicht
  bestellbar**, wie alles ausser Albanien: Die Seite zeigt die Warteliste. **Anthracite ist bei Logo Pink Sweater
  und Shirt seit 25.12.2026 abgeschaltet** (Labi; Pink auf Grau war mit 2,4 : 1 zu schwach, 18 Varianten privat,
  am Hoodie bleibt die Farbe); das Shirt beginnt seither mit Glazed Green. Eine neue Linie braucht drei Dinge, in
  dieser Reihenfolge: **erst die Seite** (`messages/<sprache>.json` → `shop_kategorien.<slug>` mit `name`, `motiv`,
  `fuer`; `LINIEN_WARTELISTE` in `lib/shop/laender.ts`), **dann die Texte im Shop** (Snippet 68: Zuordnung in
  `onefam_motiv_key` und Erzähltext; Snippet 70: Zuordnung in `onefam_kat_key` und Kollektionstext; je vier
  Sprachen), **erst dann veröffentlichen** — sonst fehlen der Seite Name und Erzähltext. Die Texte von Logo White
  hängen an `logo_white`, **nicht** an `logo_weiss`: Der alte Schlüssel gehörte den drei alten privaten Produkten
  „OneFam White Logo“ (69, 365, 466); sie liegen seit 25.12.2026 im Papierkorb des Shops (Labi), ihre Bilder
  bleiben in der Mediathek. **Logo Silver ist gestrichen** (Labi, 25.12.2026: „lassen wir komplett weg“) — nicht
  anlegen; die Bilder sind aus dem Repo entfernt, die Vorlagen liegen im Material-Ordner. **Seit 29.12.2026 sind 87
  Bilder getauscht** (26 neue Köpfe, 61 ohne Wandreste; gleiche Namen, im Shop mit `-1`). **Logo Gold ist seit
  29.12.2026 öffentlich** (Labi; drei Produkte 9401, 9452, 9503, Kategorie `logo-gold`, je fünf Farben, **ohne Rot** —
  Gold auf Rot war zu schwach), nur mit Warteliste. Texte im Shop unter `logo_gold` (Snippet 68 und 70). **Seit
  30.12.2026 zeigen alle Gold-Bilder Gold (Mitte #C79C3C) statt Gelb**, auch auf Anthracite (Labi). **Seit 31.12.2026 ist das Logo auf
  den 53 Frauen-Bildern (Sweater und Shirt) rund ein Sechstel kleiner**, im Shop unter 9820 bis 9872; die alten Fassungen nicht wieder einhängen. **Keinen Metallglanz
  versprechen:** Garnnummer und Druckfarbe sind mit Druckstoff offen.
  **Verfahren der Logo-Linie (Labi, 29.12.2026): Sweater und Shirt sind Stick, nur der Hoodie ist Siebdruck;** beim OneFam
  Logo (Verlauf) ist es für Sweater und Shirt offen. **Die Bilder von Logo Black, White, Pink und
  Gold zeigen das seit 29.12.2026 richtig** (Nahbilder mit Alt-Text „Stick Nahaufnahme“; im Shop mit `-1`, `-2` oder `-3`).
  **Der Pflegesatz hat seither zwei Fassungen** (Snippet 62): „Nicht über die Stickerei bügeln“ bei jedem Sweater und
  Shirt (Länder und Logo), „Nicht über den Druck bügeln“ bei Hoodies und beim OneFam Logo. Die Zuordnung läuft über den
  Produktnamen: Wer ein Produkt mit „OneFam“ oder „Hoodie“ im Namen anlegt, bekommt den Satz für Druck.
  → `docs/stand.md`, oberster Abschnitt.
- Footer-Branding-Zeile untergräbt die Premium-Wirkung
- ~~Tote Links~~ — der einzige öffentlich erreichbare (`/mein-bereich` → `/reiseziel`,
  nur im Zustand `buyer` sichtbar) ist am 08.09.2026 behoben. → `docs/stand.md`
- ~~Pauschaler Ausschluss des Widerrufsrechts~~ — **seit 21.11.2026 gilt für Lieferungen in EU und
  EWR das 14-tägige Widerrufsrecht** (Schweiz weiter ausgenommen); Widerrufsbelehrung, Formular und
  die Funktion „Vertrag widerrufen“ (`onefam.ch/widerruf`) sind live. Die Texte kommen aus einer
  Quelle und stehen an drei Stellen im Shop — vor jeder Änderung `docs/stand.md` lesen.
  **Seit 06.12.2026 nennt die Belehrung zwei Rücksendeadressen:** Basel und die Adresse in Rheinfelden
  (Baden) — aus der EU dorthin (kein Zoll), aus Liechtenstein nach Basel. Der Satz steht wortgleich in
  Snippet 11, 42 und 117; die Datenschutzerklärung nennt die Adresse in Ziffer 6 und 12.
  Frist, Rücksendekosten und Rücksendeland stehen seit 12.12.2026 auch in den Produktdaten (`lib/schema.ts`).
- **Rohware seit 06.12.2026: Stanley/Stella über Druckstoff** — Hoodie Cruiser 2.0 (STSU177), Sweater
  Changer 2.0 (STSU178), **Shirt Sparker 2.0 (STTU171, 215 g/m², nur XXS–3XL)** statt Creator 2.0.
  Stoff, Passform, Masse und Verarbeitung stehen in Snippet 61, 62 und 68 und kommen aus den
  Produktblättern des Herstellers (`~/Projekte/onefam-material/produkte/stanley-stella/`) — nie aus dem
  Gedächtnis ändern. **Das Shirt gibt es nur bis 3XL und nur in Farben des Sparker** (Labi, 06.12.2026):
  Bei allen sechs Shirts sind 4XL, 5XL und sieben Farben (Aqua Blue, Cool Heather Grey, Cotton Pink, Mid
  Heather Grey, Mindful Blue, Red, Spectra Yellow) **abgeschaltet, nicht gelöscht** — 254 Varianten stehen
  auf „privat“ und behalten ihre Preise; die Bilder dieser Farben sind aus den Galerien genommen. Der
  Katalog liefert nur aktive Varianten, deshalb zeigt onefam.ch sie nicht mehr. **Wer eine Farbe oder
  Grösse wieder einschaltet, nimmt auch ihre Bilder wieder in die Galerie** — sonst fehlt der Farbe das
  Bild; wer eine Farbe abschaltet, nimmt ihre Bilder heraus — sonst hängen sie an jeder anderen Farbe
  (`lib/shop/katalog.ts`, „ohneFarbe“). Welche Varianten und Bilder es waren: nur lokal in
  `docs/privat/shop-snippets/shirts-plan-06122026.json`. Die Ländertexte (Snippet 70) und die
  Meta-Beschreibung (Snippet 65) nennen das Shirt bis 3XL. → `docs/stand.md`

---

## Beim Komprimieren

Immer erhalten: die vollständige Liste geänderter Dateien, offene Punkte mit Frist,
und **alle Messwerte, die in dieser Sitzung erhoben wurden**. Zusammenfassungen von
Messungen sind wertlos — die Zahlen selbst zählen.

## Stand und Übergaben

**Wer einen neuen Chat beginnt, liest zuerst
`docs/UEBERGABE-neuer-chat-21092026.md`** — sie fasst beide Straenge zusammen
(Stickerei und Motive; Shop, Brand-Site und Lieferant) und nennt die naechsten
Schritte. Danach gilt: **der laufende Arbeitsstand steht in `docs/stand.md`** — offene Punkte, was zuletzt
gemacht wurde, und die Fallen, die schon einmal Zeit gekostet haben. Vor grösseren
Aufgaben dort hineinsehen. Vor `/clear` oder `/compact` den Stand dorthin
fortschreiben.

| Datei | Inhalt |
|---|---|
| `docs/UEBERGABE-neuer-chat-21092026.md` | **Beim Start eines neuen Chats zuerst.** Stick-Entscheidung, alle 252 Motive, Shop- und Lieferantenstand, naechste Schritte |
| `docs/stand.md` | Offene Punkte, letzter Stand, bekannte Fallen |
| `docs/privat/GESAMT-alle-chats.md` | **Nur lokal, nicht im Repo.** Alle 26 Chats bis 18.10.2026 vollständig ausgewertet (Nachlauf von ad6c4563 als „Teil 2“ nachgetragen); Teil A = was in keinem anderen Dokument steht |
| `docs/shop-und-pool-details.md` | WooCommerce-Bestand, Währungsmechanik, Kostenmodell, Versandstaffel |
| `docs/behoerden-mwst-zoll.md` | ESTV, BAZG, deutscher Zoll — was beantwortet ist, was fehlt |
| `docs/shop-preisanzeige.md` | Preis-Skript der Startseite, Slug-Falle, Speicher-Falle |
| `docs/shop-fusslinks.md` | Fusslinks ohne Sprachpraefix, doppelte Rechtsseiten |
| `docs/shop-https.md` | HTTPS erzwingen, Proxy-Falle, Web-FTP-Editor-Fehler |
| `docs/stick-und-druck-je-land.md` | An den EPS nachgemessen: was ohne Weglassen stickbar ist, Hoodie gegen Shirt |
| `docs/stickdateien-bestand-22092026.md` | **Vor jeder Stick-Arbeit:** was an Dateien da ist, was fehlt, und die Entscheidung Original gegen vereinfachte Fassung |
| `docs/podos-chat-vollstaendig-21092026.md` | Alle 41 Chat-Antworten von Shirt-King ausgewertet — mehrere „offene" Punkte waren laengst beantwortet |
| `docs/siebdruck-statt-stick.md` | **Am Original nachgemessen (alle 252):** was der Siebdruck bei welcher Motivbreite traegt, Farbzahl als eigentlicher Engpass |
| `docs/druck-und-lieferant.md` | DTG/DTF/Siebdruck, Shirt-King, PodOS-Zahlungsfehler, **Printful als Alternative** |
| `docs/handover-shop-pool.md` | Übergabe Shop/Pool (teilweise überholt) |
| `docs/deploy-vercel.md` | Vercel-Projekt, Umgebungsvariablen |
| `docs/plan-zusammenfuehrung-onefam.md` | **Shop auf onefam.ch** (seit 20.11.2026): was gebaut ist, Messwerte, was offen ist |
| `docs/testkauf-kasse-onefam.md` | Protokoll für Labis Testkauf über die Kasse von onefam.ch |
| `docs/REGEL-preise.md` | Preise, Fehlerbild 82,50, richtige Messmethode |
| `docs/RUNBOOK-laenderlauf.md` | Ein Land komplett — Bild bis Länderseite |
| `docs/REGEL-gesichter.md` | Warum jedes Land eigene Gesichter braucht |
| `docs/REGEL-instagram.md` | Bio in vier Sprachen, was ins Raster gehört und was nicht |
| `docs/REFERENZ-shopdesign.md` | Gemessene Sollwerte aus fünf Referenzshops (Hero, Typo, Bildformat) |
| `docs/REFERENZ-brandsite.md` | „Edel/exklusiv" gemessen: fünf Referenzen gegen onefam.ch (Skript `tools/referenz-messen.js`) |

---

## Was hier nicht hergehört

Dieses Verzeichnis ist **nur** die OneFam-Brand-Site. Nicht hierher gehören:
Erfolgskurse (`~/Projekte/erfolgskurse`), Sofia (`~/Projekte/sofia`),
Bewerbungen (`~/Dossiers/bewerbungen`) und die Rechtsfälle (`~/Dossiers/…`).
Das Nicht-Code-Material zu OneFam liegt daneben in `~/Projekte/onefam-material`.

Wechselt das Gespräch das Thema: hier **nicht** weitermachen, sondern den
passenden Ordner nennen — sonst landen Verlauf und Memories wieder im falschen
Projekt. *(ergänzt beim Aufräumen am 11.10.2026)*
