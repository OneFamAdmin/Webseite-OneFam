# Stand — 31.12.2026

## ✍️ 31.12.2026 (Abend): Texte der Startseite neu, in vier Sprachen — lokal, NICHT gepusht

**Auftrag (Labi):** die Texte der Startseite „an sich und ihre Wirkung“ ansehen, zuerst nur Deutsch. Im Gespräch hat er erklärt, worum es bei
OneFam geht: der Mensch vor der Herkunft („wir interessieren uns, woher du kommst, aber viel mehr für deine Persönlichkeit“), ehrlicher Umgang,
Türen öffnen ohne etwas zu erwarten, so viele Menschen wie möglich, echte Treffen. „Keine Screenshots“ fand er „mega sektenmässig“.

**Der Gedanke, der alles verbindet:** Woher du kommst, ist der Anfang des Gesprächs, wer du bist, der Rest. Das Komma oben bleibt der Einstieg,
der Charakter ist das Herz, der Name löst es auf: „Viele Länder. Eine Familie.“

**Geändert (23 Textstellen je Sprache, Schlüssel unverändert):**

- **Was ist OneFam?** Absatz neu („Woher du kommst, wollen wir wissen. Wer du bist, interessiert uns mehr …“), nennt ehrlich den Stand:
  „Heute erkennt man sich an einem Zeichen. Das Ziel sind echte Treffen.“
- **Warum:** „handverlesen“ und „die richtigen Leute“ weg, „Verschiedenste Herkunft, dieselbe Haltung“ dazu (von Labi für die Abende
  bestätigt). Pointe „Viele Länder. Eine Familie.“ statt „Nicht lauter. Echter.“
- **Die Stücke:** das Wort des Shops, „ein Lachen auf der Brust“; Länder-Linie mit dem Komma („der Teil deiner Antwort, der nach dem Komma
  kommt“), „Den Anfang macht Albanien. Welches Land folgt, entscheidest du mit.“ Die Aufzählung von vier Ländern ist weg.
- **Philosophie:** Labis Motto in neuer Fassung („Geh mit denen, die dich grösser sehen, als du dich selbst siehst …“), auf seinen Wunsch
  wie ein alter Lehrsatz statt „standard motivationsmässig“.
- **Family Code:** Etikett „Unser Kodex“ (en „What we live by“, fr „Notre code“, es „Nuestro código“); Einleitung ohne „der ist hier
  falsch“; Regel 3 heisst „Wir öffnen einander Türen“ (+ „Ohne etwas dafür zu erwarten“); Regel 4 „Was man dir anvertraut, bleibt bei dir“
  statt „Wir schützen den Raum“; lange Fassung in drei Absätzen nachgezogen (Schluss von Regel 4: „In einer Familie versteht sich das von selbst.“).
- **Vision (rechtlich heikel, nur das Bild getauscht):** „an einem Tisch sitzen statt vor Bildschirmen“, dazu der Satz mit der eigenen Stadt.
  Alle Einschränkungen wortgleich.
- **Sonst:** Knopf oben „Stücke ansehen“ statt „Zum Shop“; Beschreibung für Suchmaschinen endet auf „Viele Länder, eine Familie.“ statt
  „Nicht für alle, und genau das ist der Punkt.“ (auch fest in `lib/seo.ts`, `DEFAULT_DESCRIPTION`); „Du erfährst es zuerst“ statt „als Erste:r“.

**Bewusst nicht gemacht (Labi):** kein Name bei „Wer steht hinter OneFam?“; keine Fragen zum Kaufen auf der Startseite (gehört in den Shop).

**Gemessen (deutsch, offen sichtbare Texte der Startseite):** vorher 514 Wörter mit 19 Verneinungen (3,7 je 100), nachher 566 mit 14 (2,5 je
100). Lange Fassung: 295 Wörter/20 → 260/17. „Raum“ 4 → 1, „Komma“ 1 → 2, „Familie“ 1 → 3, „Lachen“ 0 → 2. Gedankenstriche in allen vier
Sprachen 0. Schlüsselstruktur der vier Dateien gleich. Lint, `tsc`, Bau sauber; 51 vorgebaute Seiten. Am lokalen Bau (Port 3111) alle vier
Sprachen aufgenommen, am Computer (1440 px) und am Handy (390 px): 43 Abschnitte eingeblendet, 10 Bilder geladen, kein Überlauf. Live nichts gemessen.

**Vorschau für Labi (nur lokal):** `docs/privat/vorschau/` — deutsch Computer und Handy (`…-fassung3-…`), en/fr/es je am Computer, jeweils mit
geöffneter langer Fassung.

**Fallen:**
- **Der Mess-Browser mit `locale: 'de-CH'` bekommt auf `/` die deutsche Seite** (die Spracherkennung leitet um, richtig so). Englisch misst man
  mit englischer Browsersprache.
- **Eine ganze Seite als ein Bild über 16 384 Gerätepixel Höhe zeichnet Chrome nicht verlässlich.** In Stücken von 2400 px aufnehmen (`clip`
  mit `fullPage`) und zusammensetzen.
- **Das Wort „screenshot“ steht weiter einmal im HTML:** `shop_widerruf.eingegangen_ohne_mail` („bitte Anzeige aufheben“). Das ist die
  Widerrufsmeldung, nicht der Kodex.

**Offen:** Push (Labi fragen, gebündelt). Danach `llms.txt` und `llms-full.txt` folgen von selbst (lesen aus `messages/`). Die Titelbilder für
geteilte Links sind unberührt (sie tragen nur den Claim).

## 🔎 31.12.2026 (Tag): Gesamtprüfung vor dem Start der Werbung — Texte ohne Gedankenstriche, Seiten vorgebaut; gepusht 14:30, Nachträge vom Nachmittag lokal

**Auftrag (Labi, 31.12.2026):** vor dem Start der Werbung die ganze Website prüfen: Texte „menschlicher“ („diese langen Bindestriche, das ist
typisch KI-like“), Gestaltung, Technik im Hintergrund, Grösse und Ladezeit. Alles lokal am Produktionsbau gemessen (Port 3111), live nur ein
einziger Abruf (404-Probe). **Seit 31.12.2026, 14:30 gepusht und live** (elf Commits `51f4b7c` bis `6a15a7a`, dazu drei ältere zum Stand).

### Gepusht und live nachgemessen (31.12.2026, 14:30)

- **Push mit Labis Ja:** 14 Commits (`a84b856..6a15a7a`), Bau bei Vercel 73 s, Zustand READY, auf `onefam.ch`. Laufzeitfehler in der Stunde danach: keine.
- **Acht Abrufe live:** `/de`, `/de/agb`, `/de/shop-by-country` → `x-vercel-cache: PRERENDER`; `/de/albania` und `/de/produkt/albania-hoodie` → erster
  Abruf `MISS`, zweiter nach 2 s `HIT`; `/de/gibt-es-nicht-pruefung` → 404, `noindex`, keine kanonische Adresse. Kein `X-Powered-By`.
- **Gedankenstriche live:** Startseite, AGB, Länderübersicht 0. Albanien 1, Produktseite 2, alle drei aus dem Shop: „… info@onefam.ch — du bekommst
  Ersatz …“ (Versandklappe, Snippet 69) und „… Bangladesch — GOTS-zertifiziert“ (Snippet 68).
- **Im echten Chrome** (`/de/produkt/albania-hoodie`): erste Antwort nach 168 ms, fertig geladen nach 2171 ms, 17 Bilder, kein Fehlbild, Seite reagiert,
  „Zurzeit nicht bestellbar“ mit „Bescheid geben“ (richtig bis 03.01.), Konsole ohne Meldung der Seite.
- **Aufgefallen:** Die Funktionen laufen in der Region `iad1` (Washington). Shop und Besucher sitzen in Europa. Nicht geändert (Einstellung bei Vercel).

### Im Shop eingespielt: Versandklappe und Stoffangabe ohne Gedankenstrich (31.12.2026, 14:40, mit Labis Ja und Anmeldung)

- **Auftrag (Labi):** die drei Striche, die onefam.ch aus dem Shop zeigt, in allen vier Sprachen ersetzen. Nur das Satzzeichen: Punkt statt Strich,
  danach gross. Paket und Abzüge nur lokal: `docs/privat/shop-snippets/striche-31122026/` (`paket_bauen.py`, `einspielen.json`, Stand vorher und nachher).
- **Snippet 69** (Klappe „Versand und Rückgabe“), 4 Stellen: „… mit Foto an info@onefam.ch. Du bekommst Ersatz …“ (en „… with a photo. You get …“,
  fr „… avec une photo. Tu reçois …“, es „… con una foto. Recibes …“). SHA-256 `de4d66f6b347` → `84476153c3e8`, 12 051 → 12 047 Zeichen.
- **Snippet 68** („Wie es sich trägt“), 12 Stellen (3 Teile × 4 Sprachen): „… konfektioniert in Bangladesch. GOTS-zertifiziert, Mitglied …“. Derselbe
  Wortlaut stand in Snippet 62 schon mit Punkt. `da1eb03858c4` → `b9e0316ad265`, 81 278 → 81 266 Zeichen, lange Striche im Code 152 → 140.
- **Geschrieben über die REST-Schnittstelle** (volles Objekt). Vor dem Schreiben stimmte der Ausgangsstand mit dem Abzug, danach die Prüfsumme mit dem
  Paket; beide aktiv, Geltungsbereich („front-end“, „global“) und Priorität 10 unverändert, `code_error` leer. Katalog, Kasse und Runde antworten mit 200.
- **Falle:** Der Abzug von Snippet 69 vom 06.12. war nicht mehr der Stand im Shop (12 062 gegen 12 051 Zeichen: „falsch bedruckt“ heisst dort inzwischen
  „fehlerhaft“). Vor jedem Einspielen den Stand frisch holen. Snippet 68 stimmte mit `logo-gold-29122026/snippet-68-neu.php`.
- **Falle:** Chrome war geschlossen gewesen, die Anmeldung im wp-admin war danach weg (zweimal frisch geprüft, Anmeldeformular). Labi hat sich neu angemeldet.
- **Gemessen, Katalog des Shops, 27 Produkte × 4 Sprachen = 108 Texte** (`messen.py`; nachher nach Ablauf des Zwischenspeichers von 10 Minuten):
  Striche in der Stoffangabe 108 → 0, in der Versandklappe 108 → 0 (vorher je Sprache 54, nachher 0). Unverändert: Erzähltext 216, Alt-Texte der Bilder 2624
  („Afghanistan Hoodie Worker Blue – Frau“). Stichprobe der neuen Sätze: 3 Produkte × 4 Sprachen, alle vorhanden.
- **Kategorien** (9 × 4 Sprachen, `messen2.py`): Versandklappe nachher 0. Übrig im Erzähltext je Sprache: Logo Black 1, Logo Gold 1, Logo Pink 2, Logo White 1,
  OneFam Logo 3 (auf onefam.ch sichtbar); Afghanistan 3, Albanien 3, Andorra 2, Argentinien 2 (nicht sichtbar, die Seite nimmt die Texte aus dem Repo).
  Kollektionstext (Snippet 70): Afghanistan 1, Logo Black 1 je Sprache. Kasse: 0.
- **onefam.ch live** (14:55, nach Ablauf der fünf Minuten): `/de/produkt/albania-hoodie` lange Striche 2 → 0, `/de/albania` 1 → 0, neue Sätze vorhanden.
  `/fr/produkt/logo-gold-hoodie`: 1 übrig („… bouche ouverte — pas un sourire, un rire“, Erzähltext der Logo-Linie).
- **Zweites Paket (14:58, Labis Ja): Erzähltexte der Logo-Linien und Kollektionstext Logo Black.** `paket_bauen_2.py`, `einspielen-2.json`.
  **Snippet 68:** 36 Stellen (9 je Sprache: OneFam Logo 3, Logo Pink 2, Logo White, Logo Gold, Logo Black und der alte Schlüssel `logo_weiss` je 1),
  `b9e0316ad265` → `1bcdb0f5dd3e`, 81 266 → 81 228 Zeichen, lange Striche 140 → 104. **Snippet 70:** 4 Stellen, `bdc982f82f1d` → `b557c5f9b85c`,
  24 430 → 24 426 Zeichen, lange Striche 8 → 4. Das Skript prüft, dass die Wortfolge gleich bleibt. Beide aktiv, Bereich und Priorität unverändert,
  `code_error` leer. Wortlaut: „Mund offen. Kein Lächeln, ein Lachen.“ · „Hier steht sie allein: dasselbe lachende Gesicht …“ · „keine Farbe, kein Land,
  nur die Linien.“ · „… aber die richtigen: Menschen aus ganz verschiedenen Herkünften …“ · „… wie auf allen Länderteilen, nur dahinter keine Flagge …“ ·
  „… gesessen haben oder ihn noch suchen.“ Französisch mit Leerzeichen vor dem Doppelpunkt, wie im übrigen Text.
- **Gemessen nach dem zweiten Paket** (15:09, nach Ablauf des Zwischenspeichers): Katalog, 108 Produkttexte: Striche im Text 216 → 120; je Linie über alle
  Sprachen und Teile: Logo Black 12 → 0, Logo Gold 12 → 0, Logo Pink 24 → 0, Logo White 12 → 0, OneFam Logo 36 → 0. Übrig: Afghanistan 36, Albanien 36,
  Andorra 24, Argentinien 24 (Erzähltexte der Länder, nur Rückfall). Kategorien: Logo-Linien 0 in Erzähltext und Kollektionstext; übrig Afghanistan 12 + 4,
  Albanien 12, Andorra 8, Argentinien 8. Alt-Texte der Bilder unverändert 2624.
- **onefam.ch live, elf Logo-Seiten** (15:13, je zweimal abgerufen, zweiter Abruf aus dem Speicher): `/de/logo-black`, `/logo-gold`, `/fr/logo-pink`,
  `/es/logo-white`, `/de/onefam-logo`, `/de/produkt/logo-black-hoodie`, `/produkt/logo-gold-sweater`, `/fr/produkt/logo-gold-hoodie`,
  `/es/produkt/logo-pink-shirt`, `/de/produkt/onefam-logo-hoodie`, `/fr/produkt/logo-white-sweater`: **überall 0 lange Striche**, neue Sätze vorhanden.
- **Falle:** Englische Adressen ohne Präfix antworten einem Abruf aus der Schweiz mit 307 (Spracherkennung). Zum Messen das Cookie `NEXT_LOCALE=en`
  mitgeben. Und der Katalog antwortet mit 409, wenn `?lang=` und das Cookie `ofl` nicht dieselbe Sprache nennen: Absicht des Endpunkts, kein Fehler.
- **Zunächst nicht angefasst, seit 15:33 erledigt (viertes Paket, nächster Abschnitt):** die Erzähltexte der Länder in Snippet 68 (104 Striche, elf Länder)
  und der Kollektionstext Afghanistan in Snippet 70 (4).

### Im Shop eingespielt: Rechtstexte, Warteliste, Titel und Länder-Rückfalltexte ohne Gedankenstrich (31.12.2026, 15:20 bis 15:35)

- **Auftrag (Labi):** „durchsuche überall wo es diese KI gedankenstriche hat und korrigiere das alles“. Vorher frischer Abzug aller 70 Snippets
  (`alle-31122026/`, Snippet 11 unverändert seit 06.12.: `674650269381`). Ersetzt wird nur das Satzzeichen; jedes Paket prüft, dass die Wortfolge gleich bleibt.
- **Drittes Paket** (`paket_bauen_3.py`, `einspielen-3.json`), sechs Snippets, eingespielt in der Reihenfolge 116, 38, 18, 117, 42, dann 11:

  | Snippet | Inhalt | Stellen | SHA-256 vorher → nachher | Zeichen |
  |---|---|---|---|---|
  | 11 | Rechtstexte, englische Quelle (AGB, Rückgabe, Versand) | 8 | `674650269381` → `6595861b7a68` | 2 561 846 → 2 561 834 |
  | 42 | Wörterbuch `recht`: Schlüssel und de, fr, es | 39 | `2f431446b51f` → `df828248cf52` | 239 075 → 239 026 |
  | 117 | Widerrufsbelehrung in der Bestellmail (praktischer Hinweis) | 1 | `fbc2eb1116bd` → `3cad9429c7d2` | 10 468 → 10 467 |
  | 18 | Warteliste: Bestätigungsmail, zwei Meldungen, Teilen-Text, Titel | 16 | `c2cd44fa4f59` → `f418bc54830e` | 29 929 → 29 910 |
  | 38 | Seitentitel und Beschreibung der Rechtsseiten | 13 | `3bbce54a2e0f` → `ccbea9b7a3ec` | 12 724 → 12 720 |
  | 116 | Betreff der Widerrufsbestätigung | 1 | `c3a6edc5a83b` → `8a75342d76e8` | 10 286 → 10 286 |

  Alle sechs danach: Prüfsumme gleich Paket, aktiv, Bereich und Priorität unverändert, `code_error` leer. **Snippet 11 antwortete beim Schreiben mit 200 und
  leerem Rumpf** (0 Zeichen, 4,0 s); nach dem Neuladen der Bearbeitungsseite 2 561 834 Codepunkte (2 562 334 UTF-16), Prüfsumme gleich Paket, aktiv, Priorität 1.
- **Wortlaut Rechtstexte** (je vier Sprachen, wo die Sprache einen Strich hatte): AGB 4 „… einer Kollektion, zum Beispiel für Hoodies …“ · Haftung „… ist die
  Haftung, soweit gesetzlich zulässig, auf den …“ · „Gerichtsstand ist, soweit zulässig, Basel“ · Rückgabe „… die Adresse in Deutschland. Das Paket bleibt …“
  (wortgleich in 11, 42 und 117) · „… an info@onefam.ch, mit Bestellnummer …“ · „… erhältst du, je nach Fall und nach unserer Wahl, kostenlosen …“ ·
  „… nicht zugestellt werden (etwa wegen … Einfuhrabgaben) und geht …“ · Versand „… Google Pay und (für die Schweiz) TWINT“.
- **Wortlaut Warteliste (Snippet 18):** Mail „Ohne diese Bestätigung tragen wir dich nicht ein und schreiben dir auch nicht.“ · „Danke. Du stehst jetzt auf der
  Liste …“ · „Erledigt. Du stehst nicht mehr …“ · „Trag dich auch ein. Je mehr wir sind …“ · Titel „… | OneFam“. **Snippet 38:** Titel „… | OneFam“ statt
  „… – OneFam“, Beschreibung „Versand. OneFam, der Shop für alle, die zu mehr als einem Ort gehören.“ Die Regel in Zeile 138, die den Namen aus dem Titel
  von Snippet 11 liest, bleibt (sie liest weiter „… – OneFam“).
- **Viertes Paket** (`paket_bauen_4.py`, `einspielen-4.json`, `laender-hand.json`): die Rückfalltexte der Länder. Das Satzzeichen kommt aus dem Text desselben
  Landes und derselben Sprache in `content/laendertexte/` (103 Stellen), fünf Stellen von Hand (Mexiko en und es, Kollektionstext Afghanistan en, fr, es),
  weil der Repo-Text dort anders lautet. **Snippet 68:** 104 Stellen, `1bcdb0f5dd3e` → `586228fe4636`, 81 228 → 81 133 Zeichen, lange Striche 104 → 0.
  **Snippet 70:** 4 Stellen, `b557c5f9b85c` → `b1e267a3c74f`, 24 426 → 24 422 Zeichen, lange Striche 4 → 0. Gesetzt: Komma 31, Doppelpunkt 41 (davon 9
  französisch mit Leerzeichen davor), Punkt 36. Beide aktiv, Bereich („global“, „front-end“) und Priorität 10 unverändert, `code_error` leer.
- **Gemessen, 16 Rechtsseiten des Shops, ausgeloggt** (`scratchpad/recht/messen.py`, vier Seiten × vier Sprachen, alle 200): lange Striche 68 → 28, halblange
  8 → 0. Die 28 sind die sieben Zeilen des Musterformulars × vier Sprachen. Titel 16 von 16 mit „ | OneFam“, Beschreibung 16 von 16 ohne Strich.
- **Im Browser ausgeloggt geprüft** (die Übersetzung geschieht im Browser; `uebersetzt.mjs`, zwölf Seiten): AGB, Rückgabe, Versand je en, de, fr, es: alle
  neuen Sätze vorhanden (31 von 31 über alle Seiten), englischer Rest der geänderten Absätze 0, sichtbare Striche: AGB 0, Versand 0, Rückgabe 7 (Musterformular).
- **Bestellmail-Vorschau** (`/wp-json/onefam/v1/widerruf-mailvorschau`, eingeloggt, vier Sprachen): 200, lange Striche 0, halblange 0, neuer Satz in de, en, fr
  (Spanisch hatte dort schon ein Semikolon). **WooCommerce:** 255 Einstellungsfelder in 28 Gruppen ohne Strich; zehn Kundenmails in der Vorschau
  (Bestellung in Bearbeitung, wartend, fertig, erstattet, Rechnung, Notiz, storniert, fehlgeschlagen, Passwort, Konto): 0 lange, 0 halblange.
- **Katalog des Shops** (15:38 und 15:45, nach Ablauf des Zwischenspeichers): 108 Produkttexte: lange Striche 120 → 0. 40 Kategorietexte: 44 → 0
  (Afghanistan 4 → 0, Albanien 3 → 0, Andorra 2 → 0, Argentinien 2 → 0 je Sprache). Halblange unverändert 2624 und 108: die Bildbeschreibungen der Mediathek.
- **onefam.ch live** (15:52, `/de/produkt/albania-hoodie`, zwei Abrufe): erster `STALE`, zweiter `HIT`. Sichtbarer Text 0 lange, 0 halblange; lange Striche im
  ganzen Quelltext 3 → 0 (es waren die Rückfalltexte im mitgelieferten Datenblock). Eine Bildbeschreibung von 17 trägt noch „ – Frau“, bis der Commit unten live ist.
- **Im Repo, lokal, nicht gepusht:** `9fed734` Bildbeschreibungen (`lib/shop/katalog.ts`: beim Lesen des Katalogs Komma statt Strich; kein anderer Code wertet
  `alt` aus, die Kacheln der Länderseiten nehmen die Beschreibung des Shops nicht) und `6f65b4f` Willkommensmail und geparkte Bausteine (`lib/email/send.ts`
  4 Stellen, `JoinForm.tsx` 1, `ReisezielVoting.tsx` 3; nur Satzzeichen). Alle neun Testdateien Exit 0, `tsc` sauber, Lint 3 bekannte Warnungen, Bau Exit 0.
  Lokal am Bau: `/de/produkt/albania-hoodie` 17 Bildbeschreibungen, 0 mit Strich („Albanien Hoodie Aloe, Frau“).
- **Mit Absicht nicht angefasst:**
  - **Muster-Widerrufsformular** (Snippet 11, 42, 117; sieben Zeilen je Sprache, die mit „— “ beginnen): Der Strich ist dort das Aufzählungszeichen des
    gesetzlichen Musters, kein Gedankenstrich im Satz. Rechtlich heikel, Entscheid bei Labi. In der Bestellmail-Vorschau erscheinen die Zeilen ohne Strich.
  - **Abgeschaltete Seiten des alten Shops** in Snippet 11 (rund 1690 Striche, Besucher werden von Snippet 118 nach onefam.ch geleitet), dazu im Wörterbuch
    von Snippet 42 zwei Einträge in `kern` und neun in `recht` (alte Datenschutzseite), Snippet 44 (altes Kontaktformular), Snippet 101 (Auswertung für Labi),
    Zeile 417 in Snippet 18 (Testausgabe für Admins).
  - **Im Repo:** Adminbereich (`app/admin/**`, `lib/pool/service.ts`), Konsolenmeldung im Webhook, Lizenz der Schrift, Kommentare.
  - **Mediathek:** rund 650 Bildbeschreibungen mit „ – Frau“ / „ – Mann“; onefam.ch ersetzt beim Lesen.
  - **Nicht geprüft:** die Vorlage der Anmeldemail bei Supabase (Anmeldelink für `/login`); sie liegt im Supabase-Konto, nicht im Repo.
- **Falle:** Die Erweiterung in Chrome sperrt jede Ausgabe, die nach Adresse mit Abfrage-Teil aussieht („BLOCKED: Cookie/query string data“). Nur Zahlen
  und kurze Wörter ausgeben. Die Vorschau der WooCommerce-Mails braucht den Nonce aus der Seite `wc-settings&tab=email` (im Seitenquelltext beim Vorschau-Link).

### Live seit 31.12.2026, nachts: Produktseite am Computer, kleine Bilder links, grosses Bild passt ins Fenster

**Labi (31.12.2026):** Vorschlag als Bilderpaare gesehen (`docs/privat/vorschlaege-produktbild-31122026/index.html`), Antwort „ja“.

- **Was vorher war** (gemessen am lokalen Bau, Albanien Hoodie, Seitenanfang): Das grosse Bild füllte die Spalte und war im Format 4:5
  höher als das Fenster; die kleinen Bilder standen darunter. Weil die Spalte haftet (`lg:sticky lg:top-24`), blieb das beim Rollen so.

  | Fenster | Bild vorher | davon unter dem Rand | kleine Bilder unter dem Rand | Bild jetzt | Abstand Bild zum Text jetzt |
  |---|---|---|---|---|---|
  | 1920 × 1080 | 822 × 1027 | 75 | 167 | 746 × 932 | 64 |
  | 1512 × 827 | 732 × 915 | 216 | 308 | 546 × 683 | 173 |
  | 1440 × 900 | 693 × 867 | 95 | 187 | 605 × 756 | 76 |
  | 1366 × 768 | 654 × 817 | 177 | 269 | 499 × 624 | 142 |
  | 1280 × 720 | 608 × 760 | 168 | 260 | 461 × 576 | 135 |
  | 1024 × 768 | 488 × 610 | 0 | 62 | 412 × 515 | 64 |

- **Eingebaut in `components/shop/ProduktAnsicht.tsx`** (nur ab 1024 px): Die Galerie ist ein Raster `4rem | Rest`, die kleinen Bilder
  stehen senkrecht in der ersten Spalte, das grosse Bild in der zweiten mit der Breite
  `min(100%, max(20rem, (100vh − 9rem) × 0,8))`. Die Breite und nicht eine Höchst-Höhe, sonst ginge das Format 4:5 verloren. Reihenfolge
  im HTML unverändert. Drei neue Prüfungen in `lib/shop/bildwache.test.ts`.
- **Geprüft am lokalen Bau, `galerie.mjs`** (Format 0,800, Bildchen 64 × 80 am linken Rand der Spalte, 12 px Abstand zum Bild, alles im
  Fenster am Seitenanfang und nach 500 px Rollen, Galerie haftet bei y = 96, jeder Klick zeigt ein anderes Bild, Seite nicht breiter als
  das Fenster, keine Seitenfehler):
  - Chrome, Albanien Hoodie, 9 Grössen: 1920 × 1080, 1512 × 827, 1440 × 900, 1366 × 768, 1280 × 720, 1024 × 768 (neu), 1023 × 768,
    768 × 1024, 390 × 844 (wie vorher: Bild in voller Breite, Bildchen waagrecht darunter, 12 px Abstand). **Kein Fehler.**
  - WebKit (Safari-Kern) 1440 × 900, 1280 × 720, 1024 × 768: kein Fehler, dieselben Masse wie Chrome.
  - Albanien Shirt, Albanien Sweater, Logo Black Hoodie, Logo Gold Shirt je 1512 × 827, 1024 × 768, 390 × 844: kein Fehler. Englische
    Seite 1512 × 827: gleich.
  - Goldene Rahmen nach dem Umbau ausgezählt: Chrome 1512 × 827 und WebKit als iPhone 14, Bildchen 1 bis 4 und Farbe 1, 2, 9 je alle
    vier Seiten 100 %. Am Handy unverändert (0 px links, 12 px unter dem Bild, Zeile 88 px).
  - Elf Testdateien Exit 0, `tsc` sauber, Lint 3 bekannte Warnungen, Bau Exit 0, 51 vorgebaute Routen.
- **Nebenbei gesehen, nicht geprüft:** Im WebKit-Testbrowser scheint beim Rollen der Text scharf durch die Kopfzeile (`bg-bg/85
  backdrop-blur-md`), in Chrome nicht. Vermutlich zeichnet der Testbrowser den Weichzeichner nicht; am echten Safari nicht nachgesehen.
- Skripte und Belegfotos nur lokal: `docs/privat/vorschlaege-produktbild-31122026/` (`entwurf.mjs`, `galerie.mjs`, `eingebaut/`).
- **Gepusht mit Labis Ja (drei Commits, `1fb70fd..933a152`).** Bau bei Vercel `dpl_86anNbpnTss63UaW8RRTKGzz8KdH`: READY, in der Stunde
  danach kein Laufzeitfehler. **Live nachgemessen (drei Seitenaufrufe, Albanien Hoodie, `galerie.mjs`):** Chrome 1512 × 827 Bild
  546 × 683 von y 128 bis 811, Bildchen senkrecht links bis y 472, gerollt y 96 bis 779; Chrome 390 × 844 Bild 358 × 448, Bildchen
  waagrecht darunter; WebKit 1440 × 900 Bild 605 × 756, gerollt y 96 bis 852. Überall vier Bildchen, vier Bilder, kein Fehler.
  Albanien-Seite und Startseite 200. **Dieser Nachtrag liegt nur lokal** und geht beim nächsten Push mit.

### Live seit 31.12.2026, spät: goldener Rahmen der kleinen Produktbilder ist ganz zu sehen

**Labi (31.12.2026):** Auf der Produktseite ergebe der goldene Rahmen um die kleinen Bilder „beim Durchklicken nie einen ganzen goldenen
Rahmen“ (oben offen, beim ersten links weg); bei den Farben sei er ganz. „ist das gewollt so?“ Nein, ein Fehler.

- **Ursache:** Der Rahmen (`ring-1`) liegt 1 px ausserhalb des Bildchens. Die Zeile der Bildchen ist rollbar (`overflow-x-auto`), und der
  Browser schneidet dann auch nach oben ab. Die Zeile hatte oben und links keinen Innenrand. Die Farbwahl ist nicht rollbar, dort war
  der Rahmen immer ganz.
- **Behoben in `components/shop/ProduktAnsicht.tsx`:** Zeile `-mx-1 mt-2 … overflow-x-auto p-1` statt `mt-3 … overflow-x-auto pb-1`
  (4 px Innenrand ringsum, Aussenränder ziehen ihn zurück). Wächter in `lib/shop/bildwache.test.ts`: jede rollbare Zeile der
  Shop-Bausteine, in der ein Rahmen steht, braucht genug Innenrand (Gegenprobe ohne Innenrand: 1 Prüfung scheitert).
- **Gemessen, vorher = live, nachher = lokaler Bau** (Albanien Hoodie; Anteil jeder Rahmenseite, der golden ist, aus dem Foto gezählt):

  | | Bildchen 1 | Bildchen 2 bis 4 | Farbe 1, 2, 9 |
  |---|---|---|---|
  | WebKit als iPhone 14, vorher | oben 0 %, links 0 %, unten und rechts 100 % | oben 0 %, sonst 100 % | alle vier Seiten 100 % |
  | WebKit als iPhone 14, nachher | alle vier Seiten 100 % | alle vier Seiten 100 % | alle vier Seiten 100 % |
  | Chrome 1512 × 827, vorher | nicht im Fenster (siehe unten) | oben 0 %, sonst 100 % | alle vier Seiten 100 % |
  | Chrome 1512 × 827, nachher | nicht im Fenster | alle vier Seiten 100 % | alle vier Seiten 100 % |

  **Die Bildchen stehen auf den Pixel, wo sie standen:** links zum grossen Bild 0 px, Abstand darunter 12 px, Grösse 64 × 80, Abstand
  zur Unterkante der Zeile 4 px (vorher und nachher gleich, beide Browser). Zeile 88 statt 84 px hoch, Seite nicht breiter als das
  Fenster, keine Seitenfehler. Elf Testdateien Exit 0, `tsc` sauber, Lint 3 bekannte Warnungen, Bau Exit 0.
- **Dabei gesehen, nicht angefasst (Gestaltung, erst Vorschlag):** Am Computer ist das grosse Produktbild höher als das Fenster, und die
  kleinen Bilder stehen unter dem Fensterrand, solange die Bildspalte beim Rollen haftet (`lg:sticky lg:top-24`). Gemessen am lokalen
  Bau: 1920 × 1080 Bild 822 × 1027, Bildchen 139 px unter dem Rand; 1512 × 827 Bild 732 × 915, 280 px darunter; 1440 × 900 Bild
  693 × 867, 159 px; 1366 × 768 Bild 654 × 817, 241 px; 1280 × 720 Bild 608 × 760, 232 px; 1024 × 768 Bild 488 × 610, 34 px. Ganz zu
  sehen sind die Bildchen erst auf den letzten rund 570 px der Seite (bei 1512 × 827 ab 800 px Rollweg von 1376).
- Belege und Skripte nur lokal: `docs/privat/rahmen-31122026/`.
- **Gepusht mit Labis Ja (drei Commits, `49a52e1..1fb70fd`).** Bau bei Vercel `dpl_HRYZmqw3JvCoZEoskJLKvEEzTAhu`: READY, in der Stunde
  danach kein Laufzeitfehler. **Live nachgemessen (zwei Seitenaufrufe, Albanien Hoodie):** WebKit als iPhone 14 und Chrome 1512 × 1400
  (höheres Fenster, damit auch das erste Bildchen im Fenster steht): Bildchen 1 bis 4 und Farbe 1, 2, 9 je alle vier Rahmenseiten
  100 %. Lage unverändert (0 px links, 12 px unter dem Bild, 64 × 80, Innenrand 4 px), keine Seitenfehler.
- Der Vorschlag zur Höhe des Produktbilds am Computer ist gezeigt, freigegeben und eingebaut (Abschnitt darüber).

### Live seit 31.12.2026, spät: `/join/bestaetigen` leitet auf die Warteliste um

**Labi (31.12.2026), nachdem ich erklärt hatte, was die Adresse tut:** „ja mach das“ (bis zur rechtlichen Freigabe auf die Warteliste umleiten).

- **Was vorher war:** Die Adresse ist der letzte Schritt der geparkten Auswahl. Wer angemeldet war und sie aufrief, bekam einen Eintrag in
  `entries` für das Jahr, las „Du bist dabei! Deine Teilnahme für … ist bestätigt … Die Ziehung läuft fair und öffentlich nachprüfbar“ und
  bekam die Willkommensmail. Kein Link der Seite führt dorthin; die Adresse steht in alten Bestätigungsmails und ist eintippbar.
- **Jetzt:** Schalter `AUSWAHL_FREIGEGEBEN = false` in `lib/auswahl.ts`. `app/join/bestaetigen/page.tsx` leitet als Erstes nach `/join` um,
  vor Anmeldung, Eintrag und Mail. Die Seite bleibt sonst unverändert (Weg zurück). Wächter: `lib/auswahl.test.ts` (Schalter aus, Umleitung
  steht vor `createClient()`, `entries` und `sendWelcomeEmail`, Ziel ist die Warteliste).
- **Gemessen am lokalen Bau:** `/join/bestaetigen` → 307 `location: /join`, mit `?g=3&n=Test` ebenso (nichts wird mitgegeben). Deutscher
  Browser: 200 nach 2 Umleitungen auf `/de/join`, im Text 0-mal „Teilnahme“, „Ziehung“, „Du bist dabei“. Englischer Browser: 200 nach 1
  Umleitung auf `/join`. `/login`, `/mein-bereich`, `/de/join`, `/de` → 200. Die Seite ist jetzt vorgebaut (51 statt 50 Routen im
  `prerender-manifest.json`), sie kostet also auch keine Rechenzeit mehr.
- **Nicht angefasst:** `app/auth/callback/route.ts` schickt bei einem Anmeldelink mit `g` weiter nach `/join/bestaetigen` (und von dort
  jetzt auf die Warteliste). Solche Links erzeugt nur das geparkte `JoinForm`. Die Käufer-Erkennung (`promotePendingBuyer`) läuft im
  Callback und geht nicht verloren.
- **Prüfungen:** elf Testdateien Exit 0 (neu `lib/auswahl.test.ts`), `tsc` sauber, Lint 3 bekannte Warnungen, Bau Exit 0.
- **Gepusht mit Labis Ja (vier Commits, `9754b3e..49a52e1`).** Bau bei Vercel `dpl_8pxHJsqBZcd8enDwgBT2r1Stax5o`: READY, in der Stunde
  danach kein Laufzeitfehler. **Live nachgemessen (8 Abrufe):** `/join/bestaetigen` → 307 `location: /join`, mit `?g=3&n=Test` ebenso;
  deutscher Browser 200 nach 2 Umleitungen auf `/de/join`, im Text 0-mal „Teilnahme“, „Ziehung“, „Du bist dabei“; englischer Browser aus
  der Schweiz ebenfalls `/de/join` (das Land entscheidet, wie überall auf der Seite); `/de`, `/de/join`, `/login` → 200.
- **Dieser Nachtrag liegt nur lokal** und geht beim nächsten Push mit.

### Im Shop eingespielt: Muster-Widerrufsformular mit Punkten statt Strichen (31.12.2026, spät)

**Labi (31.12.2026):** „wiederrufsreformular punkte statt striche“; dazu: Film der Startseite lassen, Vercel-Tarif vorerst lassen.

- **Geändert ist nur das Aufzählungszeichen** der sieben Formularzeilen („— An OneFam …“ → „• An OneFam …“), kein Wort. Drei Snippets, die
  zusammenpassen müssen, weil die englische Zeile der Schlüssel im Wörterbuch ist: 11 (englische Quelle, 7 Stellen), 42 (Wörterbuch `recht`,
  7 Schlüssel × 5 = 35 Stellen), 117 (Bestellmail, 7 Stellen). Paket: `docs/privat/shop-snippets/striche-31122026/paket_bauen_5.py`,
  `einspielen-5.json`, `snippet-<nr>-neu-5.php` (nur lokal).

  | Snippet | SHA-256 (12) vorher → nachher | Zeichen | lange Striche vorher → nachher |
  |---|---|---|---|
  | 42 | `df828248cf52` → `0b60e3691374` | 239 026 | 45 → 10 |
  | 117 | `3cad9429c7d2` → `92896b2b70b7` | 10 467 | 7 → 0 |
  | 11 | `6595861b7a68` → `5fe36ce0d0a8` | 2 561 834 (2 562 334 UTF-16) | 1061 → 1054 |

  Reihenfolge 42, 117, dann 11. Alle POST 200; Snippet 11 wieder mit leerem Rumpf (0 Zeichen, 4,1 s), nach dem Neuladen Prüfsumme = Paket.
  Alle drei aktiv, Bereich und Priorität unverändert, `code_error` leer.
- **Nachgemessen, ausgeloggt:** 16 Rechtsseiten des Shops (4 Seiten × 4 Sprachen), alle 200: lange Striche im sichtbaren Text **28 → 0**,
  halblange 0. Rückgaberichtlinie im Browser in vier Sprachen: 7 von 7 Formularzeilen mit Punkt, übersetzt, englischer Rest 0.
  Bestellmail-Vorschau (`/wp-json/onefam/v1/widerruf-mailvorschau`, eingeloggt, vier Sprachen): 200, 7 von 7 Zeilen mit Punkt, lange
  Striche 0, englischer Rest 0. Katalog und Zähler der Warteliste antworten mit 200, Albanien-Seite auf onefam.ch 200.
- **Damit trägt im Shop kein Text mehr einen Gedankenstrich, den ein Besucher sieht oder als Mail bekommt.** Die 10 Striche in Snippet 42
  und die 1054 in Snippet 11 gehören zu den abgeschalteten alten Seiten und zu Kommentaren.
- **Labis Entscheide vom 31.12.2026, spät:** Startfilm bleibt (4,4 MB am Handy), Vercel bleibt vorerst auf „Hobby“. Offen: `/join/bestaetigen`
  (erklärt, Antwort steht aus). **Nur lokal:** dieser Abschnitt und die Zeile in `CLAUDE.md`, geht beim nächsten Push mit.

### Live seit 31.12.2026 abends: Abschnitte zweispaltig, Hero-Knopf zum Shop, Warteliste ab 25, 404-Seite ohne Textsatz

**Labi (31.12.2026) zu den vier Vorschlägen:** „alles umsetzen bis auf Philosophie und Kollektion. Das bleibt so, wie es heute ist.“ Also
eingebaut: 01 (Abschnitte am Computer) und 04 (Knopf oben). **Nicht eingebaut und nicht wieder vorschlagen: 02 (Philosophie) und 03
(Länderübersicht).** Dazu Labi: bei der Warteliste „immer schreiben ab 25“ statt 100.

- **Abschnitte zweispaltig ab 1024 px** (`components/Zweispalter.tsx`; `WhatIsOneFam`, `ProductBridge`, `Values`, `Faq`): links Etikett und
  Überschrift, rechts der Text; zwei gleiche Spalten, 40 px Abstand. Bei Family Code und Fragen bleibt der Kopf beim Rollen stehen. Kein Wort
  geändert. Gemessen am lokalen Bau, Chrome, 7 Breiten × 4 Sprachen (28 Läufe): zweispaltig bei 1920, 1440, 1280, 1024; einspaltig bei 1023,
  768, 390; nirgends breiter als das Fenster; jede Überschrift passt in ihre Spalte; **die rechte Spalte beginnt auf derselben Linie wie das
  zweite Foto der Stücke** (980/980, 740/740, 660/660, 532/532 px). Höhe bei 1440 px (de): about 424 → 298, stuecke 1456 → 1331, werte
  1826 → 1536, faq 858 → 725. Haftprobe: Überschrift „The Family Code“ steht bei y = 144, während die dritte Regel bei y = 300 steht.
  Safari-Kern (WebKit über Playwright 1.66.1, 1440 px und iPhone 14): kein Fehler, Kopf haftet. Echter Chrome (1512 × 861): zweispaltig,
  rechte Spalte ab 769 px, Seite in 239 ms geladen.
- **Hero:** erster Knopf „Zum Shop“ in Gold, daneben „Join the Fam“ mit Rahmen (vorher umgekehrt, „Join the Fam“ im Verlauf). In allen 28
  Läufen: zuerst der Shop (`/…/shop-by-country`, rgb(201,168,76)), dann `/…/join` ohne Füllung, kein Verlauf. Die eine Ausnahme von der Regel
  „jeder Join-the-Fam-Knopf trägt den Verlauf“ steht jetzt in `CLAUDE.md`.
- **Warteliste: Ziel 25 statt 100** (`lib/shop/warteliste.ts`, eine Quelle für `LaenderWand` und `WunschLand`). Die 100 kam vom 17.10.2026
  („Siebdruck ab 100 Stück je Motiv“); seit 06.12.2026 gilt die Mindestmenge 25 je Gruppe einer Vorbestell-Runde. Neu ein dritter Satz ab
  erreichtem Ziel (`shop_laender.stand_erreicht`, vier Sprachen), sonst stünde dort „31 von 25“. Gemessen: Länderseite Kosovo in vier
  Sprachen „Ab 25 …“, 0-mal „100“; Fenster der Länderübersicht mit vorgespieltem Zähler, 7 Stände (0, 9, 10, 12, 24, 25, 31) × 4 Sprachen =
  28 Sätze richtig. **Der echte Zähler stand am 31.12.2026 bei 0 bestätigten Einträgen** (alle Länder zusammen). **Im Shop steht die 100
  nur noch in Snippet 11 (`WZIEL`), der abgeschalteten alten Länderübersicht: nicht geändert.** Snippet 18 kennt kein Ziel.
- **Fund beim Nachmessen, behoben: Jede nicht deutsche Seite trug den deutschen Textsatz zusätzlich mit.** Ursache: Next.js legt die 404-Seite
  der Wurzel jeder Seite als Rückfall bei, und seit dem Umbau vom Mittag gab sie den vollen deutschen Textsatz an den Browser. Jetzt bekommt sie
  das Gerüst mit `ohneTexte` (`app/geruest.tsx`, `app/not-found.tsx`; Wächter in `bildwache.test.ts`). HTML vorher → nachher, roh / gepackt:

  | Seite | vorher | nachher |
  |---|---|---|
  | `/` (en) | 145 041 / 33 790 | 119 190 / 25 442 |
  | `/fr` | 149 989 / 35 451 | 124 138 / 26 780 |
  | `/es` | 146 317 / 34 734 | 120 466 / 26 099 |
  | `/de` | 122 352 / 26 462 | 121 156 / 26 270 |
  | `/shop-by-country` (en) | 282 990 / 39 019 | 257 146 / 31 377 |
  | `/fr/shop-by-country` | 284 512 / 40 112 | 258 650 / 32 396 |
  | `/es/shop-by-country` | 281 964 / 39 508 | 256 113 / 31 596 |
  | `/de/shop-by-country` | 258 268 / 31 988 | 257 104 / 31 646 |
  | `/kosovo` (en) | 96 843 / 26 024 | 70 992 / 18 183 |
  | `/fr/kosovo` | 99 989 / 27 248 | 74 138 / 19 380 |
  | `/es/kosovo` | 97 825 / 26 794 | 71 974 / 18 826 |
  | `/de/kosovo` | 73 555 / 19 072 | 72 402 / 18 932 |
  | `/fr/agb` | 93 415 / 25 277 | 67 564 / 17 499 |
  | `/de/agb` | 66 529 / 17 069 | 65 376 / 16 820 |

- **404-Seiten nach der Änderung im Browser geprüft:** `/de/irgendwas` → 404, Titel „Seite nicht gefunden | OneFam“, deutsch;
  `/fr/nexistepas` → 404, „Page introuvable | OneFam“; `/archiv/gibtesnicht` → 404, deutscher Text, `noindex`, keine Fehlermeldung.
  **Bekannt und nicht angefasst:** Next.js liefert jede 404-Seite als leere Hülle (`<html id="__next_error__">`), der Text entsteht erst
  im Browser; das ist live seit mindestens 14:30 so. Und die 404-Seite der Wurzel (`/archiv/…`, `/admin/…`) trägt als Titel den
  englischen Rückfall „OneFam | For souls …“ statt „Seite nicht gefunden“.
- **Prüfungen:** zehn Testdateien Exit 0 (neu `lib/shop/warteliste.test.ts`), `tsc` sauber, Lint 3 bekannte Warnungen, Bau Exit 0 mit 50
  vorgebauten Routen, Länderseite `s-maxage=300`. Bau ohne Shop-Schalter: `/de/irgendwas`, `/irgendwas`, `/de/albania`,
  `/de/shop-by-country`, `/de/warenkorb` → 404; `/de`, `/de/agb`, `/de/widerruf` → 200.
- **Falle beim Messen (kostete eine Stunde):** Der Mess-Browser braucht rund 16 Sekunden, bis die Startseite bedienbar ist (dreimal gemessen,
  lokal 16,1 bis 16,3 s; der alte Live-Stand ebenso 16,2 bis 16,6 s). Wer in dieser Zeit an einem Abschnitt vorbeirollt, misst ihn als
  „unsichtbar“, weil seine Einblendung (`Reveal`) nie ausgelöst wurde. Im echten Chrome stand „Was ist OneFam?“ 973 ms nach dem Hinrollen.
  Vor dem Rollen warten, bis die Seite bedienbar ist, und vor dem Messen jeden Abschnitt ins Fenster holen.
- **Gepusht mit Labis Ja (ein Push, 16 Commits, `6a15a7a..9754b3e`).** Bau bei Vercel `dpl_CzUQmawtsACe6ejLZckjVdAcWsD2`: 72 Sekunden, READY,
  in der Stunde danach kein Laufzeitfehler. **Live nachgemessen (10 Abrufe):**
  Startseite roh / gepackt: `/de` 121 136 / 26 249, `/` 119 170 / 25 424, `/fr` 124 118 / 26 760, `/es` 120 446 / 26 080, alle `PRERENDER`,
  in jeder Sprache zuerst der Shop-Knopf, dann „Join the Fam“, kein Verlauf im Hero, 0 Gedankenstriche, kein deutscher Textsatz auf en/fr/es.
  Länderseite Kosovo: de 71 670 / 18 706, en 70 267 / 18 043, fr 73 406 / 19 194, überall „Ab 25 …“, 0-mal „100“. `/de/irgendwas` → 404.
  Echter Chrome (1512 × 827, `/de`): erste Antwort 141 ms, geladen nach 2152 ms, alle vier Abschnitte zweispaltig (rechte Spalte ab 769 px),
  Kopf des Family Code haftet bei y = 144, 0 Fehlbilder.
- **Dieser Nachtrag liegt nur lokal** und geht beim nächsten Push mit (kein eigener Push für eine Zeile im Stand).

### Vier Vorschläge zur Gestaltung liegen bei Labi, NICHT eingebaut (31.12.2026, 16:30)

- **Labi (31.12.2026):** vor dem nächsten Push erst die vier Gestaltungspunkte ansehen, „dann müssen wir später wirklich alles nur einmal pushen“; und:
  nichts umbauen, nur die Vorschläge geben. **Der Code ist unverändert.** Die Bilder (heute und Vorschlag, 1440 und 390 px) sind im Mess-Browser
  entstanden: Das Skript setzt die Änderung nur in die geladene Seite des lokalen Baus. Blatt, Bilder und Skript nur lokal:
  `docs/privat/vorschlaege-gestaltung-31122026/` (`index.html`, `entwurf.mjs`).
- **01 Abschnitte am Computer:** bei „Was ist OneFam?“, „Die Stücke“, „Family Code“, „Häufige Fragen“ ab Computerbreite zwei gleiche Spalten mit 40 px
  Abstand (dieselbe Mitte wie die zwei Fotos der Stücke): links Etikett und Überschrift, rechts der Text. Handy unverändert, kein Wort ändert sich.
- **02 Philosophie:** Zitat links, Büste rechts (sie schaut zum Zitat), der dunkle Schleier entfällt; am Handy Büste oben (250 px), Zitat darunter
  (Abschnitt 547 → 809 px hoch).
- **03 Länderübersicht:** Albanien an erster Stelle, über jedem Namen ein Wort („Vorbestellung“ Gold, „Warteliste“ Grau), ein Satz unter „Die
  Kollektionen“. Satz und Wort müssen die Runde aus dem Shop lesen und im Browser entscheiden (gespeicherte Seite, `kaufstandMitWechseln`); neue Texte
  in vier Sprachen.
- **04 Hero:** „Zum Shop“ zuerst und in Gold, „Join the Fam“ daneben mit Rahmen; oben rechts bleibt „Join the Fam“ im Verlauf. Kein neuer Text.
  Berührt die Regel „jeder Join-the-Fam-Knopf trägt den Verlauf“ (`lib/brand.ts`), Labi ist darauf hingewiesen.
- **Offen:** Labis Ja oder Nein je Punkt. Danach einbauen, an 1440 und 390 px prüfen, und alles in EINEM Push (sechs Commits liegen schon lokal).
- **Falle beim Fotografieren:** Ein Foto der ganzen Seite mit Ausschnitt erwischt die Einblendung (`Reveal`) mitten im Lauf, die Überschrift steht
  dann doppelt und halb durchsichtig da. An den Anfang des Abschnitts rollen, warten, das Fenster fotografieren.

### Der Hauptbefund: keine Seite war vorgebaut

- **Vorher (gemessen am Bau von `4a7f8ec`):** Die Bauausgabe zeigte die Seiten als „●“, aber `.next/prerender-manifest.json` enthielt nur 8 Dateien
  (Icons, `llms.txt`, Sitemap, robots), 0 HTML-Dateien, und `/de`, `/de/albania`, `/de/produkt/albania-hoodie`, `/de/shop-by-country`, `/de/agb`,
  `/de/join` antworteten alle mit `Cache-Control: private, no-cache, no-store`. Ursache: `app/layout.tsx` rief `headers()` und `getLocale()` auf.
  `revalidate = 300` und `generateStaticParams` der Seiten waren wirkungslos.
- **Bei Vercel sichtbar** (Usage, 01.12. 06:00 bis 31.12. 06:00, abgelesen am 31.12.2026): **210 000 Funktionsaufrufe auf 290 000 Abrufe**,
  Rechenzeit (Fluid Active CPU) **3 h 36 min von 4 h**, Fast Origin Transfer **3,75 GB von 10 GB**, Fast Data Transfer 10,99 GB von 100 GB,
  ISR Reads 34 600, ISR Writes 30 700, Fluid Provisioned Memory 16,5 GB-Std., Build CPU 4 h 8 min, Bild-Umrechnungen 90 (kein Engpass),
  Web-Analytics-Ereignisse 790.
- **Nachher (lokal):** 50 Seiten vorgebaut (Startseite, Join, Rechtstexte, Widerruf, Warenkorb, Danke je vier Sprachen ohne Ablauf; Länderübersicht
  und Kasse mit fünf Minuten). Länder- und Produktseiten: erster Aufruf `x-nextjs-cache: MISS`, danach `s-maxage=300, stale-while-revalidate`.
  Dynamisch bleiben mit Absicht `/mein-bereich`, `/admin`, `/join/bestaetigen`, `/de/join/bestaetigt`, `/de/join/abmelden`, die API-Routen und
  die Auffangseite `/[locale]/[...rest]`.
- **Umbau:** `app/layout.tsx` reicht nur durch; `<html>`, Schriften, Bildwache, Texte in `app/geruest.tsx`; Sprache aus der Adresse
  (`app/[locale]/layout.tsx`); eigene Layouts für `/login`, `/mein-bereich`, `/join/bestaetigen`, `/admin`. Regeln dazu in `CLAUDE.md`,
  Abschnitt „Seiten sind vorgebaut“.
- **Falle, gemessen:** Der erste Bau, der wirklich alle Shop-Seiten vorbaute (rund 580), schickte mehrere hundert Abrufe auf einmal an den Shop;
  der antwortete mit **503** („Kategorie andorra: 503“, „Kassendaten: 503“, „Kategorie logo-gold: 503“), der Bau brach nach 17 s ab. Darum:
  Länder- und Produktseiten werden beim ersten Aufruf gebaut (leere Liste in `generateStaticParams`), und lesende Abrufe laufen über
  `lib/shop/abruf.ts` (höchstens vier gleichzeitig, 10 s Zeitgrenze, zwei Wiederholungen bei 429/502/503/504). Bau danach: 21 bis 23 s, kein Fehler.
- **Falle, gemessen:** Eine gespeicherte Seite rechnet den Kaufstand nur neu, wenn jemand sie aufruft. Am 31.12.2026 meldete der Shop beide Gruppen
  als „geplant“ (Start 04.01.2027, Ende 28.02.2027, Liefertermin 25.04.2027); „offen“ meldet er erst ab dem Starttag. Die Produktseite trägt deshalb
  mit, was ab wann gilt (`kaufstandMitWechseln`), der Browser wählt. Mit vorgestellter Uhr geprüft (`tools/uhr-probe.mjs`): 02.01. und 03.01. 23:59
  gesperrt; 04.01. 00:01 „Jetzt vorbestellen“ auf Albanien Hoodie (de), Shirt (fr), Sweater; Argentinien und Logo Gold weiter gesperrt; 28.02. 23:00
  offen; 01.03. 00:01 gesperrt. Konsole ohne Fehler.
- **Falle, gemessen:** Die Uhr von Playwright (`clock.install`, `setFixedTime`) griff erst nach dem Aufbau der Seite: Die Seite zeigte weiter 2026.
  Die Uhr muss vor jedem Skript gestellt werden (`addInitScript`), und der Mess-Browser braucht 4 bis 8 s, bis die Seite auf Eingaben reagiert.
- **Jahr der Fusszeile:** läuft mit (`components/Jahr.tsx`); mit Uhr auf 02.01.2027 zeigen `/`, `/de`, `/fr`, `/es` „© 2027 OneFam“, `/de/agb`
  „© 2027 OneFam (Einzelfirma, Schweiz)“. Als Text übergeben, sonst schriebe Englisch „2,027“.

### Gewicht je Seite, vorher und nachher (übertragene KB, lokaler Bau, Chrome über Playwright; Computer 1440 px / Handy 390 px)

| Seite | erstes Laden vorher | nachher | nach Durchscrollen vorher | nachher |
|---|---|---|---|---|
| Startseite Computer | 602 | 550 | 773 | 813 |
| Startseite Handy | 582 | 530 | 5081 | 5121 |
| Länderübersicht Computer | 1631 | 1587 | 2690 | 2869 |
| Länderübersicht Handy | 1558 | 1513 | 2690 | 2869 |
| Albanien | 792 | 745 | 793 | 923 (Handy 907) |
| Produkt Albanien Hoodie | 648 | 600 | 649 | 739 |
| Logo Gold | 749 | 703 | 751 | 878 (Handy 863) |
| Wunschland Kosovo | 596 | 550 | 598 | 673 |
| Warenkorb | 416 | 370 | 417 | 478 |
| Kasse | 419 | 373 | 421 | 495 |
| Join | 413 | 367 | 414 | 485 |
| Widerruf | 415 | 369 | 416 | 478 |
| AGB | 418 | 370 | 418 | 404 |
| 404-Seite | 385 | 339 | 385 | 339 |

- **Erstes Laden rund 46 bis 52 KB leichter:** Cabinet Grotesk nicht mehr vorgeladen (Schriften 173 → 132 KB, 4 → 3 Dateien), die Rechtstexte reisen
  nicht mehr mit (Dokument der Startseite 43 → 26 KB; `messages/legal/de.json`: agb 6541, datenschutz 22 565, impressum 628 Zeichen).
- **Nach dem Durchscrollen 60 bis 180 KB mehr:** Next.js lädt jetzt die verlinkten Seiten im Voraus (Startseite Handy: „fetch“ 1 → 77 KB, Skripte
  172 → 194 KB). Das war vorher nicht möglich, weil nichts vorgebaut war; dafür öffnet ein Klick ohne Wartezeit.
- **Überbreite 0** auf allen 30 Ansichten, vorher und nachher. HTML (unkomprimiert / gzip) nachher: `/de` 121 331 / 26 292, `/de/join` 60 091 / 15 857
  (vorher 88 411), `/de/shop-by-country` 258 110 / 32 197, `/de/produkt/albania-hoodie` 126 663 / 26 329, `/de/agb` 66 425 / 17 095.
- **Der Film der Startseite ist das Schwerste:** `hero-mobil.mp4` 4,4 MB (960 × 540, **64 s**, 554 kbit/s), `hero.webm` 9,1 MB, `hero.mp4` 17 MB.
  Er läuft von selbst und in Schleife. Bei 100 GB Daten im Monat reichen 4,4 MB für rund 22 000 Aufrufe der Startseite. Nicht geändert, Entscheid bei Labi.
- **Die vier Karten der bestellbaren Länder** auf der Länderübersicht laden das grosse Zeichen (`/shop/zeichen/<land>.webp`, 800 × 1000, 172 bis
  198 KB); die kleine Fassung (400 × 500, im Mittel 44 KB) gibt es schon. Nicht geändert: `ShopBildSchlicht` kennt kein `srcSet` (Wiederholung und
  Hintergrund ohne JavaScript rechnen nur mit `src`).
- `public/`: 219 MB, davon `public/shop/zeichen` 58 MB (250 Dateien, im Mittel 189 KB). Erste Lade-JS laut Bau: Startseite 173 kB, Shop 135 bis 139 kB.

### Texte

- **Gedankenstriche vorher:** `messages/*.json` lange Striche de 17 / en 21 / es 20 / fr 21, halblange de 37 / en 32 / es 23 / fr 31;
  `messages/legal/*.json` 38 / 39 / 37 / 29 in 34 / 34 / 34 / 26 Feldern; `content/laendertexte` de 323 in 318 Feldern, en 324 / 319, fr 327 / 321,
  es 321 / 317. **Nachher 0** in allen zwölf Dateien; je Datei bleibt ein Bereich („85–99a“, `{von}–{bis}`).
- **Ersetzt wurde nur das Satzzeichen**, geprüft je Feld (Wortfolge gleich). Ländertexte: de Punkt 139, Doppelpunkt 147, Komma 36; en 122 / 159 / 43;
  fr 213 / 74 / 39; es 184 / 100 / 37. Von Hand: „blether“ in Klammern (vier Sprachen), Kommafehler en Iran und Bahamas, fr Island.
- Seitentitel mit ` | ` statt Strich; Firma „OneFam (Einzelfirma, Schweiz)“ (`lib/schema.ts`, Fusszeile, Impressum).
- **Offen:** die Texte, die der Shop liefert, tragen weiter Striche: „Wie es sich trägt … Bangladesch — GOTS-zertifiziert“ und der Erzähltext der
  Logo-Linie (Snippet 68), die Versandklappe (69). Dazu die Rechtstexte des Shops (11, 42) und die Bestellbestätigung (119).
- Nicht umgesetzt, nur gemeldet: es Honduras, Venezuela, Bahamas (zwei Hauptsätze mit Komma), de Schweden, Albanien, Brasilien (unterbrochene „Dass“-Reihe).

### Sonst behoben

- Englischer Fusslink „Archive / Transparency“ führte auf `/archiv` (404): entfernt.
- **Fehlerseite** in vier Sprachen (`app/[locale]/error.tsx`, `app/global-error.tsx`); vorher die nackte Meldung von Next.js.
- **404:** in der Sprache der Adresse; Titel „Seite nicht gefunden | OneFam“ (im Browser gesetzt). Live vor dem Umbau gemessen:
  `/de/<unbekannt>` antwortete mit 404, `<html id="__next_error__">` und **`<link rel="canonical" href="https://onefam.ch">`**. Der Rückfall trägt jetzt
  keine kanonische Adresse mehr; damit auch nicht mehr Warenkorb, Kasse, Danke. Geprüft an 24 Adressen: Sprache, eine `h1`, eigene kanonische
  Adresse auf jeder Seite für den Index, fünf Sprachverweise.
- Warenkorb-Anfragen an den Shop scheitern nach 20 s statt zu hängen (`lib/shop/storeApi.ts`); der Abschluss der Bestellung ist ausgenommen.
- Warteliste: Köderfeld gegen Formular-Roboter (`of_feld`).
- Middleware fragt Supabase nur noch mit Anmelde-Cookie (`sb-…`).
- Konsolenwarnung „Unrecognized feature: 'interest-cohort'“ weg; kein `X-Powered-By`; weiches Rollen nur ohne „Bewegung reduzieren“.
- Pfeil im Hero in vier Sprachen beschriftet (vorher fest deutsch).

### Geprüft

- Lint (nur die drei bekannten Warnungen der geparkten `VotingDesignMap`), `tsc` ohne Meldung. Tests (Prüfzeilen, alle grün): Ziehung 12, Pool 24, Abrechnung 25,
  Währung 50, Vorbestellung 63 (neu: gespeicherte Seite), Schwebebilder 90, Farbbilder 28, Grössentabelle 14, Bildwache 78 (neu: Layout und Gerüst
  lesen die Anfrage nicht).
- **Bau ohne Shop-Schalter:** `/de` 200, `/de/irgendwas` 404, `/irgendwas` 404, `/de/albania` 404, `/de/produkt/albania-hoodie` 404,
  `/de/shop-by-country` 404, `/de/warenkorb` 404, `/de/kasse` 404, `/de/widerruf` 200, `/de/a/b` 404, `/api/shop/warenkorb` 404, kein 500.
- Aufnahmen vorher und nachher (30 Ansichten je Lauf), angesehen: Startseite, Produkt, 404.

### Offen, Entscheid bei Labi

- **Verbrauch bei Vercel in einigen Tagen ansehen:** Die Rechenzeit je Tag muss deutlich unter den bisherigen 7,6 Minuten liegen.
- **`/join/bestaetigen` ist weiter erreichbar:** Wer angemeldet ist und die Adresse aufruft, bekommt einen Eintrag in `entries` und die
  Willkommensmail mit „deine Teilnahme für <Jahr> ist bestätigt“ (`lib/email/send.ts`). Kein öffentlicher Link führt dorthin; die Anmeldung
  leitet auf `/mein-bereich`. Rechtlich heikel (geparkter Trichter), nicht angefasst.
- **Vercel Hobby:** Rechenzeit bleibt bis zum Push knapp. Ob der Tarif für einen Shop mit Werbung erlaubt ist, steht in den Bedingungen von
  Vercel („Fair use“, Hobby nur nicht-kommerziell): nachlesen. Web Analytics zählt auf Hobby nur begrenzt viele Ereignisse im Monat.
- Film der Startseite kürzen oder Werbung auf `/de/albania` landen lassen; Striche in den Shop-Texten; Gestaltung am Computer (linksbündige
  Abschnitte mit leerer rechter Hälfte, Zitat über der Steinbüste), Albanien in der Länderübersicht nicht hervorgehoben.
- Nicht selbst nachgeprüft, vom Helfer gemeldet: `lib/supabase/admin.ts` ohne `import 'server-only'`; ~70 MB unbenutzte Dateien in `public/assets`
  (z. B. `vision_bg.svg` 16 MB); keine Content-Security-Policy.

**Geänderte Dateien:** `messages/{de,en,fr,es}.json`, `messages/legal/{de,en,fr,es}.json`, `content/laendertexte/{de,en,fr,es}.json`,
`app/layout.tsx`, `app/not-found.tsx`, `app/admin/layout.tsx`, `app/login/page.tsx`, `app/mein-bereich/page.tsx`, `app/join/bestaetigen/page.tsx`,
`app/[locale]/[kategorie]/page.tsx`, `app/[locale]/produkt/[slug]/page.tsx`, `app/actions/join.ts`, `app/globals.css`, `middleware.ts`,
`next.config.ts`, `i18n/routing.ts`, `components/{Hero,LegalLayout,LoginForm,Nav,SiteFooter,WaitlistForm}.tsx`,
`components/shop/{KassenKopf,ProduktAnsicht}.tsx`, `lib/{llms,schema,seo}.ts`, `lib/shop/{katalog,kasse,storeApi,vorbestellung}.ts`,
`lib/shop/{vorbestellung,bildwache}.test.ts`, `CLAUDE.md`, `docs/stand.md`.
**Neu:** `app/geruest.tsx`, `app/schriften.ts`, `app/global-error.tsx`, `app/[locale]/{layout,error,not-found}.tsx`, `app/[locale]/[...rest]/page.tsx`,
`app/{login,mein-bereich}/layout.tsx`, `app/join/bestaetigen/layout.tsx`, `components/{Jahr,NichtGefunden}.tsx`, `lib/fehlertexte.ts`,
`lib/shop/abruf.ts`, `tools/uhr-probe.mjs`.

## 🎨 24./25.12.2026: Neue Bilder der Logo-Linie — sechs Produkte umgestellt (34 Farben), Logo White und Logo Pink seit 25.12. öffentlich (33 Farben, zuerst 35), Logo Gold seit 29.12. (15 Farben), alles live geprüft

### Stand 31.12.2026, 00:50 — Logo auf den 53 Frauen-Bildern der Logo-Linie kleiner, Startseite in gleichem Abstand; Website und Shop, live geprüft

**Auftrag (Labi, 30.12.2026):** Auf den Frauen-Bildern (Sweater und Shirt) von OneFam Logo, Logo Black, White, Pink und Gold war das Logo rund
20 % zu gross, auch auf der Startseite. Nachgemessen im Material-Ordner an 112 Bildern gegen die 100 Modellbilder der Länder-Linie (Soll 5,9 cm):
Frau Shirt 6,8 bis 7,7 cm, Frau Sweater 6,7 bis 7,5 cm; neu 5,75 bis 6,04 cm, Oberkante 89 bis 92 mm.

- **Website:** 106 Dateien in `public/shop/schwebend/` (53 Bilder, gross und `_k`), gleiche Namen und Masse, dazu `traeger-logo.webp`. Umriss gleich
  (Deckkraft-Unterschied 0 bei allen 53 grossen, höchstens 4 von 255 bei einem kleinen), geändert nur die Brust (x 528 bis 675, y 608 bis 797).
  Reste des grösseren alten Logos: auf dem Bogen mit stark erhöhtem Kontrast keine zu sehen.
- **Startseite:** beide Personen gleich nah statt gleich breit. Frau 59,4 % der Bildbreite (vorher 66,4), Mann 66,5 %; Kopf oben 149 und 59 px,
  Logo 72 px (Frau, vorher 98) und 78 px (Mann) breit, Oberkante bei beiden y 755. Steht auch im Kommentar von `ProductBridge.tsx`.
- **Lokal geprüft:** 53 von 53 Farbansichten je an Computer, Handy und iPhone-Umgebung, Startseite 15 von 15. Lint, sechs Tests, Bau, `tsc` in Ordnung; Bau
  ohne Shop-Schalter: `/de/irgendwas` 404.
- **Push** `6b3bc61..a84b856` am 31.12.2026 um 00:30:49 (Labi: „comitten un auf main pushen“), live nach 74 s, 108 von 108 Dateien gleich dem Repo (00:32:16).
  Live geprüft: Startseite je 5 von 5 an Computer, Handy und iPhone-Umgebung, alle 53 Farbansichten in der iPhone-Umgebung, 0 Fehler.
- **Shop** (Labi, 31.12.2026: „ja, alle 53 im shop ersetzen“): neue Bilder **9820 bis 9872**, hochgeladen in 148 s mit drei gleichzeitig, kein Fehler. Von
  aussen geprüft: 53 von 53 (md5, Name mit Zähler, Titel, Alt-Text), 1060 Zwischengrössen. Umgehängt 00:45:26 bis 00:45:48, 53 Galerieplätze an zehn
  Produkten; 668 Varianten und alle Produktfelder unverändert, 0 Abweichungen, Cache geleert 00:45:56, Snippet 94 wieder aus (59 Zeichen). Keine
  Variante hing an den alten Bildern. Katalog 108 von 108 (00:46:20).
- **Live nach dem Tausch geprüft** (00:47 bis 00:53): alle 53 Farbansichten je an Computer, Handy und iPhone-Umgebung, 159 von 159, 0 Fehler; die Website-Dateien gleich dem Repo.
- **Vorschaubild beim Verschicken eines Links** neu bei den fünf Produkten, bei denen die Frau das Hauptbild ist: Logo Black Shirt 9863, OneFam Logo Sweater
  9865, Logo White Shirt 9862, Logo Pink Shirt 9842, Logo Gold Shirt 9832; onefam.ch nennt sie. Dienste wie WhatsApp können ihr altes Bild noch behalten.
- **Vercel** (31.12.2026, 00:57, nach allen Prüfungen): Rechenzeit **3 h 34 min von 4 h**, Abrufe 289 000 von 1 000 000, Daten 11 GB von 100 GB. Die Seite nennt als Zeitraum
  30.11., 16:00 bis 30.12., 16:00; die Prüfungen dieser Nacht sind also womöglich noch nicht drin. Hochgerechnet auf den 04.01. (fünf neue Tage, fünf
  leichte Tage zu rund 3,5 min fallen heraus): 3 h 42 min bei 5 min je Tag, 3 h 55 min beim Mittel von 7,6 min.
- **Falle beim Hochladen:** Die Chrome-Erweiterung nimmt nur Dateien aus freigegebenen Ordnern (`/add-dir <Ordner>`, tippt Labi). Die Grenze von rund 10 MB
  gilt je Aufruf, auch für einen Sammelaufruf: je Aufruf ein Paket.
- **Rückgängig:** den Bild-Commit `07efeb3` zurücknehmen und im Shop die alten Bild-IDs aus `plan.json` (`alt_id`, `platz`) wieder einhängen, Cache leeren. Die alten Bilder liegen
  weiter in der Mediathek, die alten Website-Dateien in `alt-schwebend/`.
- **Falle, gemessen:** Mehr als fünf Prüfläufe nebeneinander überlasten den Mac (zehn liefen in die Zeitgrenze). Und `next start` zeigt nach einem Bau
  mit altem `.next/cache/fetch-cache` einen alten Katalogstand: vor dem Zeigen löschen und neu bauen.
- **Geneigte Zeichen:** Labi am 30.12.2026 zu den neun Bildern aus dem Abschnitt unten: „nein. nichts machen“. Wer die vier Frauen-Bilder darunter (Sweater Glazed
  Green, Anthracite, Black und Shirt Anthracite) später doch gerade stellt, muss die neue Grösse nehmen: `px_pro_mm` geteilt durch den Faktor in
  `~/Projekte/onefam-material/mockups/logo-groesse-nachmessung-30122026/faktoren.json`, Oberkante 9 cm flach im Bild.
- **Nicht geändert:** Bei den Männern (Shirt und Sweater) ist das Logo laut derselben Messung im Median 7 bis 8 % zu gross, grösster Wert 12 %. Hoodies sind nicht gemessen.
- **Ablage** (nur lokal): `docs/privat/shop-snippets/logo-groesse-30122026/`.

### Stand 30.12.2026, 23:05 — Startseite und zwei Shopbilder nachgebessert: Fleck beim Mann entfernt, Zeichen der Frau gerade gestellt

**Auftrag (Labi, 30.12.2026):** zum Fleck „also entferne ihn“; zum OneFam Logo daneben „ist irgendwie das zeichen schieff oder wirkt
das nur obptisch so“. Labi sah alt neben neu und sagte „ja“ zu Push und Tausch der zwei Bilder im Shop.

- **Fleck** (`OneFam_Albanien_Shirt_White_Mann_Stick`): Im grossen Original war der Stoff rechts neben dem Zeichen etwas heller
  (243 bis 244 statt 242 von 255) und gröber gezeichnet (Streuung 0,7 bis 0,9 statt 0,4 bis 0,5); beim Verkleinern wurde daraus eine sichtbare Form.
  Grundhelligkeit aus dem Rand fortgesetzt, Struktur gedämpft, grösste Änderung 4 Stufen. Von 40 Modellbildern auf Weiss hatte nur
  dieses den Fleck (Kontrastbogen angesehen).
- **Zeichen der Frau** (`OneFam_LogoMain_Shirt_White_Frau`): gegen die Logo-Vorlage gemessen **2,75° geneigt (rechts höher)**,
  Mitte 3,8 mm neben der Kragenmitte, Breite zu Höhe 1,106 (Vorlage 1). Grund ist die Haltung, nicht der Stoff: Oberkörper 7,8° gedreht,
  Schultern 4,7°, Saum 8,7° geneigt. Neu gerechnet mit `druck.py`, `flach` und `oben_mm` 78: 0,04° und 0,997, unter der Kragenmitte.
  Dass die linke Braue tiefer endet als die rechte, gehört zum Logo.
- **Bauweg:** Mit den alten Originalen ergeben die Werkzeuge bitgleich die alten Website-Dateien; getauscht ist nur die Stelle, der
  Umriss ist unverändert (Deckkraft-Unterschied 0 bei allen sechs Dateien).
- **Website:** Push `add808c..6b3bc61` um 22:56, live nach 90 s, sechs von sechs Dateien gleich dem Repo (22:58:24). Vorher `tsc`, Lint, sechs
  Tests und Bau in Ordnung (`tsc` nicht gleichzeitig mit dem Bau laufen lassen: der schreibt `.next/types` neu).
- **Shop:** neue Bilder **9818** (Albanien, vorher 8299) und **9819** (OneFam Logo, vorher 8791), beide `-1`, md5 von aussen gleich. Umgehängt
  22:59:41 auf Galerieplatz 1 (Zählung ab 0) der Produkte 3168 und 665; keine Variante und kein Hauptbild hing daran, 182 Varianten und alle
  Produktfelder unverändert, 0 Abweichungen. Cache geleert, Snippet 94 wieder aus (59 Zeichen). Die alten Bilder liegen weiter in der Mediathek.
- **Live geprüft:** Katalog 108 von 108; beide Produktseiten an Computer und iPhone-Umgebung; Startseite Computer 5 von 5, iPhone 5 von 5, Handy im
  ersten Lauf 4 von 5 („ungleich gross“), danach zweimal ohne Befund. Ursache ist die Prüfung: beide Bilder messen 358 × 447,5 px, die halbe Stelle
  rundet während des Einblendens verschieden.
- **Rückgängig:** 8299 und 8791 wieder einhängen, `ccf897a` und `0a7c7d3` zurücknehmen, Cache leeren.
- **Offen:** Bei neun weiteren Bildern der OneFam-Logo-Shirts und -Sweater ist das Zeichen über 2° geneigt: Sweater Black Mann 3,7 ·
  Sweater Glazed Green Frau 2,5 · Shirt Anthracite Frau und Heather Grey Mann je 2,4 · Sweater Anthracite Frau 2,3, Stargazer Mann 2,3,
  Black Frau 2,2, Heather Grey Mann 2,2, Glazed Green Mann 2,1. Labi angeboten, nicht geändert. Hoodies nicht gemessen.
- **Ablage** (nur lokal): `docs/privat/fleck-und-logo-30122026/` (`alt/`, `neu/`, Skripte, Vergleichsbild). Die neuen grossen Originale liegen auch im Material-Ordner, `mockups/korrektur-fleck-und-logo-30122026/`;
  die alten dort sind nicht überschrieben. Wer die zwei Bilder neu baut, nimmt die neuen.

### Stand 30.12.2026, 22:40 — Logo Gold: Zeichen gold statt gelb (60 Bilder), dazu zwei neue Personen auf der Startseite; Website und Shop, live geprüft

**Auftrag (Labi, 30.12.2026):** `PROMPT-onefam-web-gold-und-startseite-30122026.txt` im Material-Ordner
(`mockups/schwebend-logo-24122026/`): „alles auf gold ändern und anthrazit behalten“ und zur Startseite „die zwei müssen eigentlich
auch ersetzt werden“. Labi bekam die lokale Seite und alt neben neu und sagte „ja“ zu Push und Shop-Tausch.

- **Logo Gold, Website:** 90 Dateien (45 Bilder, gross und klein), Commit `25320d3`. Vorher: 150 Prüfsummen wie in der Liste, Repo
  90 von 90 gleich der alten Fassung, Umriss aller 90 bitgleich; auf dem Seitengrund ausserhalb des Logos nichts sichtbar anders
  (an 45 grossen Dateien gemessen, zwei Punkte über 24 von 255 Stufen).
- **Startseite, Abschnitt „stuecke“:** `traeger-logo.webp` (OneFam Logo Shirt White, Frau) und `traeger-albanien.webp` (Albanien
  Shirt White, Mann, Stick), gleiche Namen, Person 66,5 % der Breite, Kopf bei 3,9 und 4,1 %; Bildbeschreibungen in vier Sprachen
  neu (kein Doppeladler: das Motiv zeigt keinen). Commits `d1d1fa7`, `1d0e8e8`, `558cb45`, `d280560`. Die Dateien tragen
  `max-age=0, must-revalidate`, ein neuer Name war nicht nötig.
- **Push** `a9253af..add808c` um 18:14:41, live nach 78 s, 92 von 92 Dateien gleich dem Repo (18:16:13). Vorher `tsc`, Lint, sechs
  Tests, Bau mit und ohne Schalter (ohne Schalter `/de/irgendwas` und `/de/logo-gold` 404); lokal 45 von 45 Farbansichten,
  Startseite 15 von 15 (vier Sprachen, Computer, Handy, iPhone-Umgebung, dazu ohne JavaScript).
- **Mediathek:** 60 Originale (93,7 MB) über REST in 346 s, 0 Fehler, **IDs 9758 bis 9817** (113 → 173 Gold-Bilder, die alten
  liegen weiter dort). Zähler `-1` (11 Bilder), `-2` (45) und `-3` (4). Von aussen 60 von 60 (md5, Masse, Titel, Alt-Text),
  1185 Zwischengrössen ohne Ausfall, `stamm()` 945 von 945, Nahbilder 300 von 300 unverändert. Snippet 94 war 18:21:09 bis
  18:27:24 an und ist aus (59 Zeichen, unverändert).
- **Umgehängt 18:28:21 bis 18:28:32:** 60 Galerieplätze, 140 Variantenbilder (50, 50, 40). Vorher gegen nachher: 140 von 140
  Varianten (Status, CHF, EUR-Festpreis, Bestand, Reihenfolge) und alle Produktfelder gleich. Alt-Texte und Pflegesätze unverändert.
- **Hauptbilder neu, `og-jpg` gleich danach erzeugt und angesehen:** Hoodie 9776, Sweater 9785, Shirt 9765. Cache geleert 18:28:36.
- **Katalog, 27 Produkte in vier Sprachen: 108 von 108** (18:29:01), nur Bilder und Variantenbilder von Logo Gold anders.
- **Live:** 20 von 20 Seiten (18:29:04; drei Produkte, Kollektion, Übersicht, je vier Sprachen). Alle 15
  Farben an Computer, Handy und iPhone-Umgebung **45 von 45**, 180 von 180 Dateien gleich dem Repo, 0 Fehler, keine Überbreite bei
  360 und 430 px, CHF 75 / 65 / 40 (22:33 bis 22:35). Aufnahmen angesehen.
  Startseite 15 von 15. Je ein erster Lauf (Startseite 18:18, Farben gegen 18:31) brach ab, weil der Mac am Handy-Hotspot hing und
  die Verbindung wegfiel; die fehlenden Ansichten der Startseite nachgeholt, die Farben vollständig wiederholt.
- **Vercel:** Rechenzeit **3 h 33 min von 4 h**, Abrufe 282 000 (22:35, nach allen Prüfungen; Anzeige kann nachlaufen).
  Gestern 3 h 29 min.

**Was nicht stimmt oder auffällt**
- **Gold ist schwächer zu sehen als das Gelb vorher.** Kontrast Zeichen gegen Stoff (Median; Reihenfolge Frau, Mann, freihängend, beim
  Sweater Mann, Frau, freihängend):

  | | Hoodie alt → neu | Sweater alt → neu | Shirt alt → neu |
  |---|---|---|---|
  | Anthracite | 4,27 4,16 3,62 → 2,83 2,76 2,58 | 3,45 3,21 3,92 → 2,37 1,97 2,62 | 4,09 3,75 3,72 → 2,82 2,57 2,71 |
  | Stargazer | 4,27 3,98 4,01 → 2,81 2,69 2,86 | 4,29 4,08 4,27 → 2,94 2,71 3,11 | 4,42 3,73 4,06 → 2,96 2,54 2,94 |
  | Glazed Green | 5,05 5,35 4,48 → 3,32 3,69 3,11 | 4,18 4,48 4,96 → 2,85 3,03 3,53 | 5,04 5,14 4,88 → 3,54 3,68 3,63 |
  | Worker Blue | 4,84 5,03 5,10 → 3,23 3,32 3,55 | 4,24 4,91 5,75 → 2,93 3,40 3,89 | 5,21 4,23 5,43 → 3,66 2,96 3,65 |
  | Black | 7,46 7,12 6,60 → 5,11 4,79 4,58 | 6,16 6,31 7,35 → 4,23 4,62 5,19 | 6,56 7,09 7,49 → 4,83 5,29 5,23 |

  Rot fiel am 29.12. bei 3,13 (Hoodie) und 2,64 (Sweater) weg, damals im Mockup-Chat gemessen, vielleicht anders. Anthracite behält
  Labi ausdrücklich; Stargazer liegt ähnlich tief, Labi gemeldet.
- **Das Gold am Hoodie läuft von hell nach dunkel** und wirkt dadurch leicht metallisch. Ob Druckstoff das im Siebdruck so kann, ist offen.
- ~~Mann auf der Startseite: heller Fleck im Stoff neben dem Zeichen~~ — am selben Abend entfernt (Abschnitt darüber).
- **Vercel verlangt bis 20.01.2027 eine zweite Anmeldestufe** (Authenticator-App). Das richtet Labi selbst ein.
- **Für das nächste Mal:** Playwrights `scrollIntoViewIfNeeded` wartet ewig auf Bilder, die die Bildwache noch versteckt;
  `scrollIntoView` im Browser nehmen.
- **Ablage** (nur lokal): `docs/privat/shop-snippets/logo-goldton-30122026/` (`plan.json` mit Platz, alter ID, md5; `neue-ids.json`,
  `alt-schwebend/`, Katalog vorher und nachher, Skripte, Aufnahmen, `vergleich/`) und `docs/privat/startseite-traeger-30122026/`
  (alte Dateien in `alt/`, Prüfskript, Aufnahmen). **Rückgängig:** je Platz die alte ID aus `plan.json` einhängen (Variantenbild =
  freihängend), `25320d3` und die vier Startseiten-Commits zurücknehmen, Cache leeren.

### Stand 29.12.2026, 23:50 — Nachzug Blick: drei Männer schauen in die Kamera statt nach unten, Website und Shop, live geprüft

**Auftrag (Labi, 29.12.2026):** `PROMPT-onefam-web-blick-nachzug-29122026.txt` im Material-Ordner; die neuen Köpfe kamen auf Labis
Wunsch aus dem Mockup-Chat (`docs/privat/PROMPT-mockup-drei-maenner-blick-29122026.md`). Labi bekam alt neben neu und sagte:
„ja, committen und pushen, dann im Shop tauschen“. Nur der Kopf ist neu. **Für neue Bilder gilt: Blick in die Kamera, Augen offen.**

| Bild | Platz in der Galerie | alte ID | neue ID | Zähler |
|---|---|---|---|---|
| OneFam_LogoBlack_Shirt_Aloe_Mann | 6 von 16 (Produkt 928) | 9604 | 9755 | `-2` |
| OneFam_LogoWhite_Shirt_Anthracite_Mann | 6 von 20 (Produkt 9051) | 9684 | 9756 | `-2` |
| OneFam_LogoPink_Shirt_GlazedGreen_Mann | 2 von 20 (Produkt 9265) | 9695 | 9757 | `-3` |

- **Website:** 6 Dateien, Commit `a9253af`, Push `fd87e1a..a9253af` um 23:43:32, live gleich dem Repo 6 von 6 nach 84 s. Vorher: neun
  Prüfsummen wie in der Liste, Repo gleich der vorherigen Fassung; von der Brust abwärts (ab y = 540) Deckkraft höchstens 1 und
  Farbe höchstens 19 von 255 Stufen anders (Speicherrauschen). `tsc`, Lint, sechs Tests, Bau mit und ohne Schalter in Ordnung
  (ohne Schalter `/de/irgendwas` und `/de/logo-black` 404); lokal 42 von 42 Farbansichten.
- **Shop:** 3 Originale (5,1 MB), von aussen 3 von 3 (md5, Masse, Titel, Alt-Text), 60 Zwischengrössen ohne Ausfall. Snippet 94 war
  23:45:26 bis 23:46:02 an und ist aus. Umgehängt 23:46:19 bis 23:46:25: drei Galerieplätze, kein Hauptbild, kein
  Variantenbild; 166 von 166 Varianten und alle Produktfelder gleich. Cache geleert. Katalog 108 von 108 (23:46:49).
- **Live:** 16 von 16 Seiten (23:46:52); alle 14 Farben der drei Shirts an Computer, Handy und iPhone-Umgebung 42 von 42, 168 von 168
  Dateien gleich dem Repo, 0 Fehler. Aufnahmen angesehen.
- **Alle 168 Modellbilder der Logo-Linie angesehen** (Black, White, Pink, Gold, OneFam Logo): Nur diese drei schauten nach unten.
- **Vercel:** Rechenzeit 3 h 29 min von 4 h, Abrufe 277 000 (23:49; Anzeige kann nachlaufen).
- **Rückgängig** (Ablage nur lokal, `docs/privat/shop-snippets/blick-nachzug-29122026/`): alte ID einhängen, `a9253af`
  zurücknehmen, Cache leeren. Im Plan des grossen Tauschs steht bei den drei Bildern jetzt der Nachzug dabei.

### Stand 29.12.2026, 23:00 — Nachzug Logoform: drei Shirt-Bilder mit gestauchtem Logo getauscht, Website und Shop, live geprüft

**Auftrag (Labi, 29.12.2026):** `PROMPT-onefam-web-logoform-nachzug-29122026.txt` im Material-Ordner. Labi bekam alt neben neu und
sagte: „ja, committen und pushen, dann im Shop tauschen“. Betroffen ist je die Frau; Person, Pose und Umriss sind gleich.

| Bild | Platz in der Galerie | alte ID | neue ID | Zähler |
|---|---|---|---|---|
| OneFam_LogoWhite_Shirt_GlazedGreen_Frau | 9 von 20 (Produkt 9051) | 9656 | 9752 | `-2` |
| OneFam_LogoGold_Shirt_GlazedGreen_Frau | 9 von 20 (Produkt 9503) | 9581 | 9753 | `-2` |
| OneFam_LogoMain_Shirt_Stargazer_Frau | 22 von 24 (Produkt 665) | 8821 | 9754 | `-1` |

- **Website:** 6 Dateien, Commit `d4e551d`, Push `6916d1a..d4e551d` um 22:52:32, live gleich dem Repo 6 von 6 nach 77 s. Vorher: neun
  Prüfsummen wie in der Liste, Repo gleich der vorherigen Fassung, Umriss aller sechs Dateien bitgleich; lokal 48 von 48 Farben.
- **Shop:** 3 Originale (5,9 MB), von aussen 3 von 3 (md5, Masse, Titel, Alt-Text), 60 Zwischengrössen ohne Ausfall. Snippet 94 war
  22:54:13 bis 22:54:48 an und ist aus. Umgehängt 22:55:09 bis 22:55:16: drei Galerieplätze, kein Hauptbild, kein
  Variantenbild; 180 von 180 Varianten und alle Produktfelder gleich. Cache geleert. Katalog 108 von 108 (22:55:29).
- **Live:** 16 von 16 Seiten (22:55:31); alle 16 Farben der drei Shirts an Computer, Handy und iPhone-Umgebung 48 von 48, 192 von 192
  Dateien gleich dem Repo, 0 Fehler. Aufnahmen angesehen.
- **Vercel:** Rechenzeit 3 h 28 min von 4 h, Abrufe 275 000 (22:57; Anzeige kann nachlaufen).
- **Davor am selben Abend:** der helle Balken neben den Reitern (`be0e757`) und die Notizen (`6916d1a`), Push um 22:48:07, live geprüft.
- **Danach: goldener Strich unter dem gewählten Reiter** (`ProduktAnsicht.tsx`). Der graue Grundstrich ist jetzt ein Schatten nach
  innen statt ein Rand, die Knöpfe ragen nicht mehr aus der Zeile (`-mb-px` entfernt). Lokal gemessen an drei Produkten
  (1440, 800, 390 px und iPhone-Umgebung, jeder Reiter angeklickt): Strich `rgb(201, 168, 76)`, 1 px, 0,00 px zur
  Unterkante, innen gleich hoch wie das Feld (53/53, am Handy 49/49), keine Leiste, Zeile gleich hoch wie vorher.
- **Rückgängig** (Ablage nur lokal, `docs/privat/shop-snippets/logoform-nachzug-29122026/`): alte ID einhängen, `d4e551d`
  zurücknehmen, Cache leeren. Im Plan des grossen Tauschs steht beim White-Bild jetzt der Nachzug dabei.

### Stand 29.12.2026, 22:45 — Logo Black, White und Pink berichtigt: Sweater und Shirt als Stick, Models gerade; dazu Logo Gold in Worker Blue; Website und Shop, live geprüft

**Auftrag (Labi, 29.12.2026):** `PROMPT-onefam-web-black-white-pink-tausch-29122026.txt` im Material-Ordner
(`mockups/schwebend-logo-24122026/`), dazu `UEBERGABE-web.md`, „Nachtrag 29.12.2026, abends“. Labi bekam alt neben neu und
die lokale Seite und sagte: „ja, committen und pushen, dann im Shop tauschen“. Alle Namen sind gleich geblieben, nichts ist
neu angelegt. OneFam Logo (Verlauf) und Logo Silver nicht angefasst; Anthracite bei Pink Sweater und Shirt bleibt aus.

- **Website:** 256 Dateien (128 Bilder, gross und klein), Commit `cb7ab12`, Push `4f74183..cb7ab12` um 22:18:00, live nach
  72 s; 256 von 256 gleich dem Repo (22:19:33). Vorher: 256 von 256 im Repo gleich der alten Fassung, Material gegen die
  Liste 0 falsch, sechs Tests, `tsc`, Lint, Bau mit und ohne Schalter (`/de/irgendwas` in beiden 404); lokal 177 von 177
  Farbansichten (59 Farben an Computer, Handy, iPhone-Umgebung), 708 von 708 Dateien gleich dem Repo, 0 Fehler.
- **Mediathek:** 159 Originale (260,1 MB) über REST in 551 s, 0 Fehler, **IDs 9593 bis 9751** (334 → 493 Logo-Bilder, die
  alten liegen weiter dort). WordPress hat bei 136 `-1` angehängt, bei 23 schon einmal getauschten `-2`. Von aussen 159 von
  159 (md5, Masse, Titel, Alt-Text), 3149 Zwischengrössen ohne Ausfall, `stamm()` 2688 von 2688, Nahbilder 620 von 620
  unverändert. Snippet 94 war 22:20:11 bis 22:29:40 an und ist aus (59 Zeichen, unverändert).
- **Umgehängt 22:32:14 bis 22:32:46:** 159 Galerieplätze in elf Produkten, 278 Variantenbilder (Black Sweater 54, Shirt 34;
  White 60 und 40; Pink 50 und 40), Alt-Texte der 31 Nahbilder „Stick Nahaufnahme“. Vorher gegen nachher: 688 von 688
  Varianten (Status, CHF, EUR-Festpreis, Bestand, Reihenfolge) und alle Produktfelder gleich.
- **Hauptbilder neu (acht), `og-jpg` gleich danach erzeugt und angesehen:** Black Sweater 9644, Black Shirt 9696, White Hoodie
  9596, White Sweater 9669, White Shirt 9686, Pink Hoodie 9640, Pink Sweater 9736, Pink Shirt 9650. Der Black Hoodie (8624),
  Gold Hoodie (9545) und Gold Sweater (9553) behalten ihres.
- **Cache geleert 22:33:02. Katalog, 27 Produkte in vier Sprachen: 108 von 108** (22:33:19), nur Bilder, Alt-Texte und
  Variantenbilder anders als vorher.
- **Live:** 64 von 64 Seiten (elf Produkte, vier Kollektionen, Übersicht, je vier Sprachen; 22:35:12). iPhone-Umgebung 59 von
  59 Farben, Computer und Handy 118 von 118, 708 von 708 Dateien
  gleich dem Repo, 0 Fehler, keine Überbreite bei 360 und 430 px, CHF 75 / 65 / 40. Ein Lauf (Pink Shirt, Computer) blieb im
  Mess-Browser vor dem ersten Seitenaufruf hängen; beendet, allein wiederholt, in Ordnung.
- **Vercel:** Rechenzeit 3 h 27 min von 4 h vor dem Push, 3 h 28 min um 22:42 (Anzeige kann nachlaufen); Abrufe 270 000 → 274 000.

**Was nicht stimmt oder auffällt**
- ~~Drei Männer schauen nach unten~~ (Black Shirt Aloe, White Shirt Anthracite, Pink Shirt Glazed Green) — seit 29.12.2026, 23:46
  behoben, siehe „Nachzug Blick“ oben.
- **Sweater in Rot:** Das Rot am Model weicht etwas vom freihängenden Teil ab (Farbtonabstand a/b, alt → neu): White Frau
  4,1 → 5,8 · Black Frau 7,8 → 5,4 · Black Mann 5,0 → 5,2. Mittel über alle Bilder 1,49 → 1,08. Nur im direkten Vergleich zu sehen.
- **Behoben:** Worker Blue bei Logo Gold (Hoodie Frau 6,1 → 0,3, Hoodie Mann 4,6 → 0,3, Sweater Frau 7,0 → 0,1, selbst
  nachgemessen) und der Widerspruch zwischen Bild (Druck) und Pflegesatz (Stickerei) bei Black, White und Pink.
- **Aus der Übergabe, kein Fehler:** Stick am Model 5,73 bis 5,83 cm statt 5,9 cm; ähnliche grosse Falten bei Black Shirt
  Aloe, Green Bay und Heather Grey (Mann).
- **Heller Balken neben „Versand & Rückgabe“ behoben** (Labi, 29.12.2026: „ja, Kästchen beheben“; älter als dieser Auftrag, schon
  am 29.12. um 13:20 notiert). Die Reiterzeile in `ProduktAnsicht.tsx` war innen 53 px hoch bei 52 px Platz (Handybreite 49
  bei 48), `overflow-x-auto` machte sie deshalb auch senkrecht rollbar. Jetzt mit `overflow-y-hidden`. Gemessen mit dauernd
  sichtbaren Leisten: vorher 15 px breite Leiste bei 1440, 800, 390 und 360 px, nachher 0 bei 1440 und 360 px an drei
  Produkten (White Sweater, Black Sweater, Albanien-Hoodie). „zzgl. Versand“ holt den letzten Reiter bei 320 px weiter ins Bild.
  **Dabei gesehen:** Der goldene Strich unter dem gewählten Reiter (`border-gold`) lag genau auf dem einen Pixel, der
  abgeschnitten wurde, und war deshalb nie zu sehen. Seit dem Abend sichtbar (Labi: „ja, goldenen Strich sichtbar machen“), siehe
  Abschnitt darüber.
- **Nachzug erledigt (22:52 bis 22:57):** drei Bilder mit gestauchtem Logo, siehe Abschnitt darüber.
- **Für das nächste Mal:** Das Hochladewerkzeug nimmt höchstens 10 MB **je Aufruf, auch über einen Sammelaufruf gerechnet**; Pakete
  als eine tar-Datei schicken und im Browser auspacken ging am schnellsten. Die Produktseite nennt **keine Bild-IDs**, nur
  Adressen: Prüfen lässt sich der Zähler der Nahbilder, nicht die ID (`live-seiten.py` meldete deshalb zuerst 20 von 64).
- **Ablage** (nur lokal): `docs/privat/shop-snippets/logo-bwp-tausch-29122026/` (`plan.json` mit Platz, alter ID, md5;
  `neue-ids.json`, `alt-schwebend/`, Katalog vorher und nachher, Skripte, Aufnahmen, `vergleich/`).
  **Rückgängig:** je Platz die alte ID aus `plan.json` einhängen (Variantenbild = freihängend), `cb7ab12` zurücknehmen,
  Cache leeren.

### Stand 29.12.2026, 16:20 — Logo Gold berichtigt: Sweater und Shirt als Stick, Models gerade, neuer Pflegesatz, live geprüft

**Auftrag (Labi, 29.12.2026):** `PROMPT-onefam-web-gold-tausch-29122026.txt` im Material-Ordner
(`mockups/schwebend-logo-24122026/`), dazu `UEBERGABE-web.md`, „Nachtrag 29.12.2026“. Labi sah lokale Seite und alt neben
neu und sagte: „ja pushen, Pflegesatz passt, auch bei den acht Länder-Teilen“. Alle Namen sind gleich geblieben.

- **Website:** 78 Dateien (39 Bilder, gross und klein), Commit `fa2aa7e`, Push `b886e37..fa2aa7e` um 16:00:14, live nach
  79 s; 90 von 90 Gold-Dateien gleich dem Repo (16:01:37). Vorher: 78 von 78 im Repo gleich der alten Fassung, Material gegen
  die Liste 0 falsch, Tests, `tsc`, Lint, Bau mit und ohne Schalter; lokal 30 von 30 Farbansichten, iPhone-Umgebung 15 von 15.
- **Mediathek:** 49 Originale (79,5 MB) über REST, zwei nebeneinander, 181 s, 0 Fehler, **IDs 9544 bis 9592**, WordPress hat
  `-1` angehängt. Von aussen 49 von 49 (md5, Masse, Titel, Alt-Text), 970 Zwischengrössen ohne Ausfall, `stamm()` 819 von
  819, Nahbilder 200 von 200 unverändert. Snippet 94 war 16:02:26 bis 16:06:07 an und ist aus (59 Zeichen, unverändert).
- **Umgehängt 16:07:19 bis 16:07:28:** 49 Galerieplätze, 90 Variantenbilder (Sweater 50, Shirt 40), Alt-Texte der zehn
  Nahbilder „Stick Nahaufnahme“. **Unverändert:** Hoodie Anthracite Mann, die fünf Nahbilder und fünf freihängenden Bilder
  des Hoodies samt seinen 50 Variantenbildern. Vorher gegen nachher: 140 von 140 Varianten (Status, CHF, EUR-Festpreis,
  Bestand, Reihenfolge) und alle Produktfelder gleich. Die 49 alten Bilder liegen weiter in der Mediathek (60 → 109).
- **Hauptbilder:** Hoodie 9545, Sweater 9553, Shirt 9573; `og-jpg` gleich danach erzeugt (je 200 `image/jpeg`, angesehen).
- **Pflegesatz (Snippet 62, 10341 → 11507 Zeichen, Prüfsumme `825aa5d737c2`, vorher `342b9da7c0bc`):** bei bestickten
  Teilen „Nicht über die Stickerei bügeln.“ · „Do not iron on the embroidery.“ · „Ne pas repasser sur la broderie.“ ·
  „No planchar sobre el bordado.“ Gilt für 16 Teile: Sweater und Shirt von Logo Black, White, Pink, Gold **und der vier Länder**
  (dort war der Satz seit dem 20.12. falsch). Hoodies und OneFam Logo behalten „Nicht über den Druck bügeln“.
- **Cache geleert 16:07:51. Katalog, 27 Produkte in vier Sprachen: 108 von 108** — neuer Satz in 64, alter in 44, sonst
  kein Feld anders als vorher.
- **Live (16:13:32):** 86 von 86 Seiten (die 16 bestickten Teile und Logo Gold in vier Sprachen, die übrigen elf Produkte
  deutsch, Kollektion und Übersicht in vier Sprachen); im ersten Abruf um 16:13:14 waren es 18, der Rest kam noch aus dem
  Zwischenspeicher. Alle 15 Farben: iPhone-Umgebung 15 von 15, Computer und Handy 30 von 30, 0 Fehler, CHF 75 / 65 / 40.
- **Vercel:** Rechenzeit 3 h 26 min von 4 h vor dem Push, ebenso danach (Anzeige kann nachlaufen); Abrufe 268 000 → 269 000.

**Was nicht stimmt**
- *(behoben am selben Abend, Abschnitt darüber)* **Worker Blue ist auf drei neuen Bildern grauer** als auf dem freihängenden Teil (Farbtonabstand a/b, alt → neu): Sweater
  Frau 1,0 → 6,1 · Hoodie Frau 3,9 → 6,8 · Hoodie Mann 0,6 → 5,2. Sweater Mann 0,3, zum Vergleich. Nur im direkten Vergleich
  zu sehen; nachbessern im Mockup-Chat.
- *(behoben am selben Abend, Abschnitt darüber)* **Logo Black, White und Pink:** Bilder von Sweater und Shirt zeigen noch Druck (Alt-Text „Druck Nahaufnahme“ passt zum Bild),
  der Pflegesatz sagt schon Stickerei. Löst sich mit den neuen Bildern; die macht der Mockup-Chat erst nach Labis Ja.
  Ausgezählt: 31 Farben, 124 Bilder; über 5° gedreht sind 40 von 62 Modellbildern bei Sweater und Shirt und 23 von 36 beim
  Hoodie. Liste für den Mockup-Chat: `docs/privat/PROMPT-mockup-rest-logo-29122026.md` (nur lokal).
- ~~Rückgabetext „falsch bedruckt“~~ — **seit 29.12.2026, 16:51:19 heisst es „fehlerhaft“** (Labi; Snippet 69, je einmal in
  vier Sprachen: fehlerhaft · faulty · défectueux · defectuoso; 12062 → 12051 Zeichen, Prüfsumme `de4d66f6b347`, vorher
  `68395c29f58d`). Katalog vorher gegen nachher: nur dieser Austausch, 108 von 108 (17:01:05). Live: 107 von 108 Seiten um 16:57:12,
  die letzte (`/fr/produkt/logo-white-shirt`) um 17:03:01.
  Der Shop behält jede Produktantwort **zehn Minuten** (Transient im Katalog-Snippet), „Cache leeren“ räumt das nicht:
  Eine Antwort von 16:50:35 zeigte deshalb bis 17:00:35 den alten Text. Eine Änderung an Produkttexten ist erst nach
  höchstens 15 Minuten überall zu sehen (10 im Shop, 5 auf onefam.ch).
- **Offen, Rechtstexte:** Rückgaberichtlinie Ziffer 3 und AGB Ziffer 6 sagen weiter „beschädigt, mangelhaft oder fehlerhaft
  bedruckt“ (Snippet 11 und 42). Sachlich richtig, weil „mangelhaft“ den Stick abdeckt; nur mit Labis Ja ändern.
- **Garnton:** seit 30.12.2026 im Bild Gold, Mitte #C79C3C (vorher #E2BF18, wirkte gelb). Garnnummer mit Druckstoff weiter offen.
- **iPhone-Prüfung:** `playwright-core` in `~/.local/webshot` ist zu alt für das geladene WebKit; im Zwischenordner
  `npm i playwright-core@1.66.1` und `PW_ORT` darauf setzen.
- **Ablage** (nur lokal): `docs/privat/shop-snippets/logo-gold-tausch-29122026/` (`plan.json` mit Platz, alter ID und md5,
  `neue-ids.json`, `alt-schwebend/`, Katalog vorher und nachher, Snippet 62 vor und neu, Skripte, Aufnahmen).
  **Rückgängig:** je Platz die alte ID aus `plan.json` einhängen (Variantenbild = freihängend), Snippet 62 aus
  `snippet-62-vor.php`, `fa2aa7e` zurücknehmen, Cache leeren.

### Stand 29.12.2026, 13:20 — Logo Gold ist öffentlich: drei Produkte, 15 Farben ohne Rot, nur Warteliste, live geprüft

**Auftrag (Labi, 29.12.2026):** `docs/privat/PROMPT-logo-gold-29122026.md` (nur lokal). Labi sah die Vorschau in Chrome und
die Handy-Aufnahme, gab die Texte in vier Sprachen frei und sagte dann: „du kannst alles pushen was nötig ist damit alles
live ist“. Darauf stützt sich auch das Veröffentlichen im Shop.

- **Website:** 45 Namen in `schwebebilder.ts`, 90 Dateien in `public/shop/schwebend/` (jetzt 1040), `logo-gold` in
  `LINIEN_WARTELISTE`, `shop_kategorien.logo-gold` in vier Sprachen. Push `dd1d014..b886e37` (acht Commits), Bau in 72 s.
  Live gleich dem Repo: 90 von 90.
- **Mediathek:** 60 Originale (106,0 MB) einzeln über REST, 12:55:59 bis 13:02:56, 0 Fehler, **IDs 9341 bis 9400**, Namen
  ohne Zähler. Von aussen: 60 von 60 (md5, Masse, Titel, Alt-Text), 1185 Zwischengrössen ohne Ausfall, `stamm()` 945 von
  945, Nahbilder 300 von 300 unverändert. Snippet 94 war 12:55:59 bis 13:03:03 an und ist aus (59 Zeichen, unverändert).
- **Texte:** Schlüssel `logo_gold` in Snippet 70 (23279 → 24430 Zeichen) und 68 (78171 → 81278), nur Einfügungen,
  Prüfsummen `bdc982f82f1d` und `da1eb03858c4`. **Snippet 119 nicht angefasst** (`f921d51e181b`).

| Produkt | ID | Bilder | Varianten (IDs) | Hauptbild | CHF / EUR |
|---|---|---|---|---|---|
| logo-gold-hoodie | 9401 | 9341–9360 | 50 (9402–9451), XXS–5XL | Black, Frau | 75 / 69.99 |
| logo-gold-sweater | 9452 | 9361–9380 | 50 (9453–9502), 2XS–5XL | Stargazer, Mann | 65 / 59.99 |
| logo-gold-shirt | 9503 | 9381–9400 | 40 (9504–9543), 2XS–3XL | Anthracite, Frau | 40 / 34.95 |

- Kategorie **68 `logo-gold`**. Veröffentlicht 13:06:11 bis 13:06:14, gleich danach `og-jpg` 9341, 9361, 9381 (je 200) und
  Cache geleert 13:06:19. Produkte im Shop: 24 → 27 öffentlich, 21 privat, 3 im Papierkorb.
- **Geprüft im wp-admin (`wc/v3`):** 140 von 140 Varianten mit CHF und EUR-Festpreis wie Soll, Bild = freihängend, Bestand
  10000. **Katalog** in vier Sprachen: 12 von 12 Produkten, 4 von 4 Kollektionen.
- **Live:** 20 von 20 Seiten in vier Sprachen (13:12:06; die Produktseiten standen schon um 13:07:02, Kollektion und
  Übersicht erst nach dem Zwischenspeicher), Produktdaten nur `OutOfStock`, Sitemap mit Logo Gold um 13:18. Alle 15 Farben
  an Computer und Handy (Deutsch) und in der iPhone-Umgebung (WebKit, 15 von 15, 0 gescheiterte Abrufe).
  **Mit sechs Browsern gleichzeitig wichen zwei von sechs Läufen ab** (Shirt am Computer: Abbruch beim ersten Klick; Hoodie
  am Handy: Nahbild Black noch nicht geladen); einzeln wiederholt je 5 von 5.
- **Nicht bestellbar:** Varianten 9402, 9453, 9504 lokal und 9402 live je 409 `gesperrt`; die Seiten zeigen die Warteliste.
- **EUR** lokal gegen den echten Shop, nachgestelltes deutsches Gerät: 69,99 / 59,99 / 34,95 €, „zzgl. Versand“.
- **Vorher lokal:** en, fr, es je 30 von 30 Farbansichten, Deutsch ebenso, iPhone-Umgebung 15 von 15.
- **Vercel:** Rechenzeit 3 h 25 min von 4 h vor dem Push und nach der Prüfung (13:17); am 26.12. waren es 3 h 16 min.

**Offen / aufgefallen**
- *(behoben am selben Abend, oberster Abschnitt)* **Rollbalken bei den Reitern (alle Produktseiten, nicht nur Gold):** Am Computer mit fester Rollleiste (Maus am Mac,
  Windows) steht rechts neben „Versand & Rückgabe“ ein weisser Balken. Ursache: `overflow-x-auto` an der Reiterleiste in
  `ProduktAnsicht.tsx`, der Inhalt ist mit 53 px einen Punkt höher als das Feld (52), also rollt der Browser auch
  senkrecht. Nicht geändert, Labi gefragt.
- **Fünf Linien in vier Spalten:** In der Reihe „Signature“ steht OneFam Logo allein in der zweiten Zeile (Handy: zwei
  Spalten, auch dort eine allein). `KARTEN_RASTER` in `LaenderWand.tsx`. Nicht geändert, Labi gefragt.
- **Bing (IndexNow):** 16 neue Adressen noch nicht gemeldet, wartet auf Labis Ja.
- **Goldton:** ~~im Bild matt, eher gelb~~ — seit 30.12.2026 im Bild Gold, Mitte #C79C3C (oberster Abschnitt). Garnnummer (Stick) und
  Goldfarbe (Siebdruck Hoodie) sind mit Druckstoff weiter offen.
- **Für Logo Gold seit 16:20 behoben (Abschnitt oben), für Black, White und Pink offen.** Verfahren und Posen der Logo-Bilder falsch (Labi, 29.12.2026, nach dem Livegang): Sweater und Shirt sind **Stick**, nur
  der Hoodie ist Siebdruck; die Bilder zeigen überall Siebdruck. Dazu sind Models weggedreht (Gold: 21 von 34 über 5°) und das
  Logo sitzt dort bis 8,7 mm neben der Kragenmitte. Berichtigt wird im Mockup-Chat (Prompt nur lokal:
  `docs/privat/PROMPT-logo-stick-und-posen-29122026.md`), zuerst Gold; danach hier die Bilder tauschen. Dann auch den
  Pflegesatz „Nicht über den Druck bügeln“ bei Logo-Sweater und -Shirt anpassen.
- **Ablage** (nur lokal): `docs/privat/shop-snippets/logo-gold-29122026/` (`plan.json`, `ids.json`, `nachher.json`,
  `hochgeladen.json`, Snippets vor und neu, Skripte, Aufnahmen). **Rückgängig:** die drei Produkte auf Entwurf stellen und
  den Cache leeren; Snippets aus `snippet-68-vor.php` und `snippet-70-vor.php`.

### Stand 29.12.2026, 00:15 — 87 Logo-Bilder getauscht (26 neue Köpfe, 61 ohne helle Wandreste), Website und Shop, live geprüft

**Auftrag (Labi, 28.12.2026):** die geänderten Logo-Bilder nach `UEBERGABE-web.md`, Abschnitt „Nachtrag 28.12.2026“
(Material-Ordner `mockups/schwebend-logo-24122026/`) tauschen. Push und Shop von Labi freigegeben. Alle Namen sind
gleich geblieben: keine Regel, keine Liste, kein Text geändert.

- **Website:** 174 Dateien in `public/shop/schwebend/` (87 Bilder, gross und klein), Commit `dd1d014`, Push
  `aa490be..dd1d014` um 00:00:49, live nach 97 s. Vorher: 174 von 174 im Repo gleich der alten Fassung, 240 unveränderte
  gleich der Liste, Material gegen `shop_reihenfolge.json` 0 falsch. Live gleich dem Repo: um 00:02:34 172 von 174 (die
  zwei ersten Abrufe trafen noch den alten Bau), um 00:02:53 **174 von 174**.
- **Shop:** 26 Originale einzeln über die REST-Schnittstelle hochgeladen (00:04:08 bis 00:07:29, 0 Fehler), **IDs 9315
  bis 9340**, WordPress hat `-1` angehängt. Von aussen geprüft: 26 von 26 (md5, 3712 × 4608, Titel, Alt-Text, je 20
  Zwischengrössen); `stamm()` 546 von 546 Adressen. Umgehängt 00:08:23 bis 00:08:44: 26 Plätze in zwölf Galerien, sonst
  jede Stelle gleich. **Vorher gleich nachher:** alle 896 Varianten (Status, CHF, EUR-Festpreis, Bild, Reihenfolge), Namen,
  Eigenschaften. Die 26 alten Bilder liegen weiter in der Mediathek (276 → 302 `OneFam_Logo…`). Snippet 94 war 00:04:07
  bis 00:07:39 an und ist wieder aus (nachgelesen: 59 Zeichen, unverändert).
- **Drei neue Hauptbilder:** Logo Black Sweater 9319, OneFam Logo Shirt 9326, Logo White Sweater 9340. `og-jpg` gleich nach
  dem Umhängen erzeugt (200 `image/jpeg`); auf onefam.ch in vier Sprachen 12 von 12 Produktseiten mit dem neuen
  Vorschaubild (00:14:16).
- **Geprüft:** Bild-Tests, `tsc`, Lint, Bau mit und ohne Schalter. Lokal alle 67 Farben an Computer und Handy: 134 von 134,
  804 von 804 Dateien gleich dem Repo, CHF 75 / 65 / 40. Katalog in vier Sprachen 48 von 48. Live, nur die 26 neuen Köpfe:
  iPhone-Umgebung (WebKit) 26 von 26; Computer 23 von 26, die drei übrigen scheiterten am Klick unter Last (sechs Browser
  gleichzeitig) und waren einzeln wiederholt in Ordnung. Alle 26 alt gegen neu und live angesehen.
- **Bewusst nicht gemacht:** `alle-seiten.py` und die Farbprüfung aller Produkte gegen die Live-Seite, wegen der knappen
  Rechenzeit bei Vercel.
- **Nicht dabei: Logo Gold** (7 der 94 geänderten Bilder). Die Linie gab es da weder auf der Website noch im Shop; seit 13:06 ist sie öffentlich (oben).
  **Entschieden (Labi, 29.12.2026): Sie kommt, Name „Logo Gold“.** „Wenn Gold auf Rot schwach, dann komplett raus“: Rot
  fällt beim Hoodie (3,13 : 1) und beim Sweater (2,64 : 1) weg, es bleiben 15 Farben. Preise wie überall.
  **Zuerst nur mit Warteliste** (Labi, 29.12.2026), wie die anderen Logo-Linien; vorbestellbar ist ab 04.01.2027 nur
  Albanien (Snippet 119: 2681, 2722, 3168). Druckstoff verlangt 25 Stück je Motiv. Auftrag für den neuen Chat (nur
  lokal): `docs/privat/PROMPT-logo-gold-29122026.md`.
- **Fallen:** Der Katalog des Shops antwortet ohne das Cookie `ofl=<sprache>` mit 409. Das `og-jpg` muss stehen, bevor
  onefam.ch die Seite neu rechnet: `vorschauBildVorhanden` merkt sich „fehlt“ einen Tag lang.
- **Ablage** (nur lokal): `docs/privat/shop-snippets/logo-tausch-28122026/` (`plan.json` mit Platz, alter ID und md5,
  `neue-ids.json`, `hochgeladen.json`, Katalog vorher und nachher, Skripte, Aufnahmen). **Rückgängig:** je Platz die alte ID
  aus `plan.json` wieder einhängen und `dd1d014` zurücknehmen.

### Stand 26.12.2026, 14:50 — ⚠️ Verbrauch bei Vercel gelesen: **Rechenzeit 3 h 16 min von 4 h** (letzte 30 Tage). Geht sie über 4 h, kann Vercel die Seite anhalten — und die erste Vorbestellrunde beginnt am 04.01.2027

**Push:** 26.12.2026, 14:32:06, `1782f2a..aa490be` (nur `docs/stand.md` und `CLAUDE.md`), nach Labis Ja. Deployment
`dpl_45PKbAAeSMj7Geui9h6FHM6T58cp`, READY; `/de` antwortet mit 200. **Der Commit mit diesem Abschnitt ist nicht
gepusht** — er geht mit dem nächsten Push mit (ein Push nur für Text lohnt den Bau nicht).

**Gelesen in Chrome, angemeldet als Labi, 14:33 bis 14:38, nur gelesen** (vercel.com → Team → „Usage“). Dort steht:
„The Hobby plan has no billing cycle. Usage limits apply to the last 30 days, so each day's usage stops counting 30 days
later.“ Gezählt wird also **gleitend über 30 Tage**, nicht nach Kalendermonat.

| Grösse | Verbrauch der letzten 30 Tage | Grenze im Tarif Hobby | Anteil |
|---|---|---|---|
| **Rechenzeit der Funktionen (Fluid Active CPU)** | **3 h 16 min** | 4 h | **82 %** |
| Datenverkehr zwischen Vercels Netz und den Funktionen (Fast Origin Transfer) | 3,33 GB | 10 GB | 33 % |
| Abrufe (CDN Requests) | 258 069 | 1 000 000 | 26 % |
| Funktionsaufrufe | 189 419 (davon 32 mit Fehler des Aufrufers) | 1 000 000 | 19 % |
| Seiten neu gerechnet und abgelegt (ISR Writes) | 24 662 | 200 000 | 12 % |
| Datenverkehr zu den Besuchern (Fast Data Transfer) | 9,78 GB (9,35 hinaus, 0,43 herein) | 100 GB | 10 % |
| Speicherzeit der Funktionen (Fluid Provisioned Memory) | 15,0 GB-Stunden | 360 | 4 % |
| Bildumwandlungen | 72 (Lesen 2 800, Schreiben 628) | 5 000 | 1 % |
| ISR Reads 27 900 · Web-Analytics-Ereignisse 665 · gedrosselte Aufrufe 0 | | | |

**Rechenzeit je Tag** (Balken der Usage-Seite; ohne „rund“ = abgelesener Wert, mit „rund“ = aus der Balkenhöhe
gerechnet; die Summe der 31 Balken ergibt 196 min = 3 h 16 min, der heutige Tag bis 14:35 ist dabei)

| Zeitraum | Minuten je Tag |
|---|---|
| 26.11. bis 04.12. | 1:48 · rund 3,6 · 2:53 · rund 3,6 · 3:27 · rund 3,2 · 3:40 · rund 3,7 · 3:14 — **im Mittel 3,2** |
| 05.12. bis 15.12. | 6:17 · 7:46 · rund 6,1 · 6:45 · rund 7,5 · 8:01 · rund 6,1 · rund 6,3 · rund 9,7 · rund 10,4 · rund 7,9 |
| 16.12. bis 22.12. | 4:53 · rund 5,3 · rund 6,4 · rund 6,5 · rund 8,5 · rund 8,4 · 6:06 |
| 23.12. bis 26.12. | rund 10,0 · 8:00 · **rund 13,5 (25.12., der Tag der langen Messreihe)** · 7:12 (26.12. bis 14:35) |

- **Seit 05.12. kostet ein Tag im Mittel 7,6 Minuten** (05. bis 25.12.). 4 h in 30 Tagen sind **8,0 Minuten je Tag**.
  Die Seite läuft also seit drei Wochen bei rund 95 % dessen, was der Tarif auf Dauer trägt. Die Summe steht nur
  deshalb erst bei 82 %, weil die neun leichten Tage vor dem 05.12. noch mitzählen; sie fallen bis 04.01. heraus.
- **Hochgerechnet auf den 04.01.2027:** bleiben die Tage bei 5 Minuten (die ruhigsten Tage seit 05.12.), steht die
  Summe bei rund 3 h 32 min; bleiben sie beim Mittel von 7,6 Minuten, bei rund 3 h 55 min; ein weiterer Tag wie der
  25.12. hebt sie über 4 h.
- **Was am 05./06.12. dazukam:** An dem Tag beginnen die „ISR Writes“ (vorher 0, seither 800 bis 2100 je Tag) und die
  Funktionsaufrufe springen von rund 1 000 auf 2 600 bis 13 000 je Tag (25.12.: rund 24 000). Seit 06.12. gibt es die rund 1 150 Shop-Seiten
  für Suchmaschinen; jede wird alle fünf Minuten neu gerechnet, wenn jemand sie abruft (`revalidate = 300`).
- **Der Anteil der Messungen:** Abrufe je Tag vor dem 05.12. rund 1 000 bis 2 000, danach 3 000 bis 16 000, am 25.12.
  rund 68 000, am 26.12. bis 14:35 rund 40 000. An der Rechenzeit ist der Anteil kleiner: Der 25.12. liegt rund 6 bis
  8 Minuten über einem gewöhnlichen Tag. Auch ohne jede Messung bleibt die Seite also nahe an der Grenze.
- **Was beim Überschreiten geschieht** (Vercel, Seiten zu „Hobby“, „Fair use“ und „DEPLOYMENT_PAUSED“, gelesen
  26.12.2026): Vercel **kann** das Team anhalten. Besucher sehen dann „503 DEPLOYMENT_PAUSED“. Ein angehaltenes
  Hobby-Team läuft nicht von selbst wieder an; man muss das Projekt von Hand fortsetzen oder in einen bezahlten Tarif
  wechseln. Die Rechenzeit zählt auch die Middleware mit („Active CPU includes Routing Middleware“); Warten auf eine
  Antwort (etwa des Shops) zählt nicht.
- **Nicht geklärt:** ob Vercel den kostenlosen Tarif für einen Shop überhaupt zulässt. Nach meinem Wissen ist er für
  nicht-gewerbliche Seiten gedacht; auf den Seiten, die ich heute lesen konnte, steht dazu nichts, die
  Nutzungsbedingungen selbst liessen sich nicht abrufen. Vor dem 04.01. nachlesen.
- **Widerspruch, nicht aufgelöst:** Die Ansicht „Observability“ nannte um 13:55 für die letzten 12 Stunden 2 Minuten
  Rechenzeit, die Usage-Seite für den 26.12. bis 14:35 schon 7:12. Für die Grenze zählt die Usage-Seite.

**Was daraus folgt (Entscheidungen bei Labi)**
1. **Bis das geklärt ist, keine grossen Messungen gegen die Live-Seite** — keine Messreihen, kein `html-zaehlen`
   (1169 Seitenaufrufe je Lauf), keine Schwälle. Lokal messen (Produktionsbau), live nur das Nötigste.
2. **Vor dem 04.01. entscheiden: bezahlter Tarif (Pro) oder Rechenzeit senken.** Senken hiesse: Seiten seltener neu
   rechnen (längeres `revalidate`, dafür gezielt auffrischen, wenn sich im Shop etwas ändert) — das ist eine eigene
   Aufgabe, nichts davon ist gebaut oder gemessen.
3. Den Verbrauch bis dahin alle paar Tage ansehen (Usage → „Fluid Active CPU“).

**Der Abriss im Abrufprotokoll von Vercel** (14:36, Protokoll der letzten Stunde, Suche nach dem Bildpfad)
- Der abgerissene Abruf von 13:58 (`/shop/zeichen/afghanistan.webp`, Aufruf 12 der Probe) steht dort als **gewöhnliche
  Antwort**: 13:58:21.828, Status 200, aus dem Zwischenspeicher, Standort Frankfurt, Firewall „Allowed“. In der
  Liste unterscheidet er sich nicht von den Abrufen davor und danach, die ankamen (alle 200).
- **Vercel verbucht einen Abriss also als ausgeliefert.** Aus dem Konto lässt sich nicht sehen, wie oft Besuchern das
  geschieht. Ob Vercels Netz die Verbindung fallen liess, nachdem die Antwort begonnen war, oder ob sie auf dem Weg
  zum Mobilfunkanschluss abriss, bleibt offen.

### Stand 26.12.2026, 14:30 — Abhilfe für die Länderübersicht ist live und nachgemessen; im Vercel-Konto selbst nachgesehen: Vercel hat keinen Abruf dieses Anschlusses abgewiesen. **Neu und wichtig: Die Messungen haben in 24 Stunden rund 94 000 Abrufe verbraucht — das Monatskontingent ist nicht geprüft**

**Push:** 26.12.2026, 13:49:27, `396f82e..1782f2a` (`337b828`, `1782f2a`), nach Labis Ja. Vercel-Deployment
`dpl_jeKFQXK24FJxPReRH3b7ceUTsy6o`, Zustand READY; seit 13:50:48 liefert `/de/shop-by-country` 35 statt 257 `<img>`.

**Live nachgemessen (13:51:58 bis 14:27:45, eine Prüfung nach der anderen)**

| Prüfung | Ergebnis live | Ablage |
|---|---|---|
| `wand-probe.mjs --basis https://onefam.ch` | **30 von 30 gut.** Ohne JavaScript 36–37 Bild-Abrufe (vorher 259), 24 Kacheln zu sehen, jede mit Bild, 246 Länder mit Link, kein Abruf gescheitert. Mit JavaScript eingeklappt 24 / 24 / 24. Nach „Alle zeigen“ **246 von 246 geladen und sichtbar** (drei Umgebungen). Suche „Zypern“: 1 Treffer, gut | Scratchpad `n-wand.log` |
| `abriss-probe.mjs` ohne JavaScript, 20 Aufrufe (13:55:45 bis 14:00:13) | je Aufruf **37 Bild-Abrufe, 45 Anfragen**; **19 ohne Fehler, 1 mit Abriss** (Aufruf 12, 13:58:20: 6 von 37 Abrufen `net::ERR_CONNECTION_RESET`, **5 sichtbare Bilder fehlten**; die Verbindung endete rund 1380 ms nach Seitenstart, alle sechs Antworten waren mit 200 begonnen). Längster Abruf: Mitte 240 ms, grösster 1118 ms (vorher Mitte 3651 ms) | `abriss-nachher-26122026.jsonl` |
| `fehlbild-pixel --modus ohne-skripte` (Messlatte) | **0 abweichende Bildpunkte in 45 von 45** | `ohne-js-live-nachher-2` |
| `ohne-js-gut` | 333 Bilder, **fehlt ohne JavaScript 0**, Feld anders 0, Hintergrund fehlt 0, ohne Wache 0, stark anders 5 (die bekannten: „Warum“-Bild 2 × 3,3 %, Fusszeilen-Wortmarke 7,8 %, zwei Farbbildchen 2,1 / 2,4 %), grösste Abweichung 0,49; kein Abruf gescheitert | `gut-live-2` |
| `bildwache-normal` (mit JavaScript) | **58 von 58 gut**; Hauptbild im Mess-Browser: Computer Produktseite 1104 ms (geladen 960), `/de/logo-white` 1236 (1119); Handy 1324 (1079) und 1484 (1153) — vor dem Push 1604 / 1276 / 1316 / 1536 | `bildwache-normal-live-3` |
| `html-zaehlen https://onefam.ch` | 1169 Adressen (1162 × 200, 2 × 307, 5 × 404), **5800 Bilder** (vorher 6688: 888 weniger), 0 ohne Baustein, 0 ohne `--bild`, 0 fremde Bildelemente, 0 Filme ohne Feld; HTML 121,89 MB (122,21), `--bild` 0,783 MB (0,92) | `html-zaehlen-live-26122026-nachher.json` |

**Echter Chrome, `/de/shop-by-country`, vorher gegen nachher** (je zwei Aufrufe, Dateien schon im Speicher des Browsers)

| | vor der Abhilfe (13:45) | nach der Abhilfe (13:51) |
|---|---|---|
| Seite aufgebaut | 777 / 613 ms | 539 / 514 ms |
| fertig geladen | 816 / 713 ms | 588 / 588 ms |
| erstes Zeichnen | 768 / 624 ms | 564 / 540 ms |
| Hauptbild | 876 / 736 ms | **656 / 632 ms** |
| lange Rechenaufgaben | je eine, 57 ms | keine / eine, 52 ms |
| Elemente im Dokument | 2029 | 1799 / 1807 |
| Bilder in der Wand | 246 | 24 |
| HTML (entpackt) | 364 777 Bytes | 283 105 Bytes |

„Alle 246 Länder anzeigen“ im echten Chrome: 65 ms nach dem Klick sind die ersten Bilder gezeichnet, sofort stehen 246
Kacheln mit 246 Bildern da; nach dem Durchrollen **246 von 246 geladen und sichtbar**, keine weitere lange
Rechenaufgabe. Mit JavaScript ist die Übersicht also schneller geworden, nicht langsamer.

**Im Vercel-Konto gelesen** (Labi am 26.12.: „ich bin in vercel eingeloggt, bitte schau selber nach“ — Chrome, 13:53
bis 14:00, **nur gelesen**, nichts geändert; Adressen und Einzelheiten nur lokal in
`docs/privat/shop-snippets/logo-bilder-24122026/vercel-konto-26122026.md`)

- **Firewall, letzte 24 Stunden:** rund 97 000 Abrufe zugelassen, **356 abgewiesen, 802 mit einer Prüfung belegt**.
  Firewall aktiv, keine eigenen Regeln, Bot-Schutz aus.
- **Rund 94 400 der 97 000 Abrufe kamen von dem Anschluss dieses Macs** — das sind die Messungen (Kennungen:
  Mess-Chrome 46 700, iPhone-Umgebung 33 500, `curl` 9 600, `node` 2 300). Echte Besucher und Suchmaschinen zusammen:
  rund 3 000.
- **Auf diesen Anschluss gefiltert: zugelassen 94 400, abgewiesen 0, geprüft 0**, keine Regel hat gegriffen. Das
  Fenster reicht bis 25.12., 13:45 zurück und deckt damit alle Vorfälle (25.12. 14:16–14:19, 20:00–20:10,
  21:45–21:52; 26.12. 11:20–11:35, 12:17–12:40).
- **Die 356 abgewiesenen Abrufe gehören fremden Suchrobotern aus Rechenzentren** (346 aus einem Netz, Regel „DDoS
  Mitigation“, Pfade sind Angriffsmuster). Eine fremde Adresse steht seit 13:51:45 unter Dauerprüfung. Nichts davon
  betrifft Besucher.
- **Ein Bild der Länderwand im Abrufprotokoll** (13:54:05): Antwort 200, aus dem Zwischenspeicher, **ausgeliefert vom
  Standort Frankfurt**, Firewall „Allowed“. Die Bilder kommen also aus Europa; in den USA wird nur die Seite selbst
  berechnet.
- **Auswertung der letzten 12 Stunden** (Stand 13:55): 33 000 Abrufe, 1 GB hinaus, 50 MB herein; Funktionen: 0 %
  Fehler, 0 % Zeitüberschreitung; 2 Minuten Rechenzeit. Am meisten abgerufen: Kollektionsseiten 2500, die vier
  Schriften und das Stilblatt je 365–370, Produktseiten 342, `/assets/logo-white.png` 331, Übersicht 320,
  Sprachstartseite 314.
- **Was das Konto nicht hergibt:** Im Tarif Hobby reicht die Auswertung 12 Stunden zurück, das Laufzeitprotokoll eine
  Stunde. Einen Verbindungsabriss zeigt keine dieser Ansichten — er ist keine Antwort, die Vercel zählt.

**Was das für den Abriss heisst**
- Die Vermutung „Vercel bremst einen Anschluss mit sehr vielen Abrufen“ ist durch die Firewall-Zahlen **nicht gedeckt**.
- Übrig bleiben zwei Erklärungen, die ich nicht trennen kann: Vercels Netz beendet die Verbindung, ohne dass es in der
  Firewall zählt — oder die Strecke zwischen diesem **Mobilfunkanschluss** und Vercel. Für das Erste spricht nur die
  Gegenprobe mit GitHub über dieselbe Leitung (0 von 22). Von einem zweiten Anschluss aus ist nichts gemessen.
- **Die Abhilfe wirkt, der Abriss ist nicht weg:** Ohne JavaScript riss die Verbindung vorher in 6 von 23 Aufrufen ab
  (dazu einer, der hängen blieb), jetzt in 1 von 20; mit `curl` und 36 Dateien 1 von 24. Rund einer von zwanzig
  Aufrufen ohne JavaScript zeigte von hier aus also Lücken. Mit JavaScript holt der Baustein neu: In der Messreihe vom
  25.12. scheiterte 1 von 29 610 Abrufen.

**⚠️ Verbrauch bei Vercel — vor der nächsten langen Messung lesen**
- Der Tarif **Hobby** enthält je Monat **1 000 000 Abrufe und 100 GB** Datenverkehr (dazu 1 000 000 Funktionsaufrufe,
  4 Stunden Rechenzeit, 5 000 Bildumwandlungen). Wer darüber kommt, dem **kann Vercel das Team anhalten**; die
  betroffene Funktion ist dann 30 Tage gesperrt, und ein angehaltenes Team läuft laut Vercel **nicht von selbst wieder
  an**. Quellen: `vercel.com/docs/plans/hobby` (Stand 12.11.2026), `vercel.com/docs/limits/fair-use-guidelines`
  (15.12.2026). Ob nach Kalendermonat oder über 30 Tage gezählt wird, steht dort nicht.
- **Allein die letzten 24 Stunden kosteten rund 94 000 Abrufe und gut 1 GB** — knapp ein Zehntel des Monats an Abrufen,
  rund ein Hundertstel an Daten. Dazu kommen die Messungen vom 24. und 25.12.
- ~~Wie viel vom Monat verbraucht ist, ist nicht gelesen.~~ **Nachtrag 14:50:** gelesen, siehe Abschnitt darüber —
  knapp ist nicht die Zahl der Abrufe, sondern die **Rechenzeit: 3 h 16 min von 4 h**.

**Nicht mehr gelesen** (um 14:35 mit Labis Ja nachgeholt, siehe Abschnitt darüber)
- Den zweiten Blick ins Abrufprotokoll hat die Sicherheitsprüfung meines Werkzeugs gesperrt: Die Firewall-Seite zeigte
  die Angriffspfade der fremden Suchroboter als Text, und danach waren weitere Schritte im Browser gesperrt, bis Labi
  zustimmt. Offen sind damit zwei Dinge: der Verbrauch des Monats („Usage“) und die Frage, ob Vercel die sechs
  abgerissenen Abrufe von 13:58:20 als ausgeliefert verbucht hat (das Protokoll reicht nur eine Stunde zurück; die
  Probe lässt sich wiederholen).

**Fallen**
- **Messungen gegen onefam.ch zählen auf das Monatskontingent.** `html-zaehlen` allein sind 1169 Seitenaufrufe, ein
  Schwall ohne JavaScript war 260 Abrufe, die Messreihe vom 25.12. rund 30 000.
- **Vercels Firewall zeigt nur, was sie selbst abweist.** Ein Abriss der Verbindung steht dort nicht. „Nichts
  abgewiesen“ heisst deshalb nicht „nichts passiert“.
- **`html-zaehlen` lokal und live unterscheiden sich um ein Bild** (5801 gegen 5800). Die Ablage zählt nur die Summe,
  nicht je Seite; welche Seite es ist, habe ich nicht gesucht (dafür wären noch einmal 1169 Aufrufe nötig).

### Stand 26.12.2026, 13:45 — Bilder ohne JavaScript sind live und nachgemessen; die Länderübersicht holte ohne JavaScript 259 Bilder auf einmal, und die Verbindung riss dabei oft ab — Abhilfe **gepusht um 13:49, live seit 13:50:48** (nachgemessen im Abschnitt darüber)

**Push:** 26.12.2026, 11:14:06, `67a0a1e..396f82e` (`d0b6d9e`, `493f531`, `396f82e`), nach Labis Ja. Vercel-Deployment
`dpl_5jt462F3rW2Lg4ZDdpM42Zbzcobk`, um 11:15:43 lieferte `/de` den neuen Stand (Feld `data-film`), Zustand READY.

**Live nachgemessen (11:16 bis 12:17, eine Prüfung nach der anderen, Skripte in `docs/privat/shop-snippets/logo-bilder-24122026/`)**

| Prüfung | Ergebnis live | Ablage |
|---|---|---|
| `fehlbild-pixel --modus ohne-skripte` (Messlatte) | **0 abweichende Bildpunkte in 45 von 45 Ansichten** (Stand davor live: 925 204) | `ohne-js-live-nachher` |
| `fehlbild-pixel --modus nur-html-skript` | 0 in 45 von 45 | `fehlbild-live-nur-html-2` |
| `fehlbild-pixel --modus mit-react` | 51 Ansichten: 50 × 0; iPhone-Umgebung Kasse 1 (siehe unten) | `fehlbild-live-mit-react-2` |
| `ohne-js-gut` (kein Abruf scheitert → jedes Bild da?) | 999 Bilder, **8 fehlten ohne JavaScript** (siehe „Der Befund“), Feld anders 0, Hintergrund fehlt 0, ohne Wache 0, stark anders 12 (die bekannten: Wortmarke, „Warum“-Bild, zwei Farbbildchen, dazu 7 der fehlenden), grösste Abweichung eines Feldes 0,49 CSS-Bildpunkte | `gut-live-1` |
| `bildwache-normal` (mit JavaScript) | **58 von 58 gut**; Hauptbild im Mess-Browser: Computer Produktseite 1604 ms (geladen 1224), `/de/logo-white` 1276 (1070); Handy 1316 (1166) und 1536 (1246) | `bildwache-normal-live-2` |
| `rahmen-probe-lokal --basis https://onefam.ch` | 20 von 20 Fällen gut | `rahmen-live-2` |
| `alle-produkte-live` | WebKit **596 von 596**, Chrome **596 von 596** (24 Produkte, 149 Farben, gescheiterte Abrufe 0, Seitenfehler 0); längstes Warten auf kleine Bilder 151 ms (WebKit, argentina-sweater Cotton Pink Bild 1) und 401 ms (Chrome, andorra-shirt Black Bild 1) | `alle-produkte-live-ohne-js-umbau-webkit.json`, `…-chrome.json` |
| `html-zaehlen https://onefam.ch` | 1169 Adressen (1162 × 200, 2 × 307, 5 × 404), **6688 Bilder, 0 ohne Baustein, 0 ohne `--bild`, 0 fremde Bildelemente, 0 Filme ohne Feld**; HTML 122,21 MB, `--bild` 0,92 MB | `html-zaehlen-live-26122026-mit-sprachwahl.json` |

- **Kasse in der iPhone-Umgebung, 1 „abweichender Bildpunkt“:** kein Fehlbild. Die zweite Aufnahme war 34 CSS-Bildpunkte
  länger (1170 × 3522 gegen 1170 × 3420 Gerätepunkte), unten nur leerer Hintergrund; der gemeinsame Teil ist Punkt für
  Punkt gleich. Dreimal nachgemessen (12:54): 0, 0, 0. Warum die Seite einmal länger war, weiss ich nicht.
- **`html-zaehlen` zählte live zuerst zu wenig:** 872 × 200, **293 × 307**, 4 × 404, 5017 Bilder. Live leitet onefam.ch
  eine englische Adresse nach dem Land des Anschlusses um (von hier auf `/de`); lokal gibt es dieses Zeichen nicht. Das
  Skript schickt seither die Sprachwahl mit (`NEXT_LOCALE`); die Zeile der Tabelle ist der zweite Lauf (12:52).

**Der Befund: Ohne JavaScript holte die Länderübersicht alle 246 Kacheln auf einmal, und dabei riss die Verbindung ab**

- **Gesehen in `ohne-js-gut`:** `/de/shop-by-country`, Chrome-Handy, ohne JavaScript: 71 von 258 Bild-Abrufen gescheitert
  (Antwort 200 begonnen, Datei nie fertig), 8 sichtbare Bilder fehlten. Chrome-Computer und iPhone-Umgebung im selben
  Lauf: 0.
- **Warum so viele Abrufe:** In der Wand „Alle Länder“ sind 222 von 246 Kacheln ausgeblendet, standen aber mit Bild im
  HTML (`loading="lazy"`). Mit JavaScript holt der Browser ein ausgeblendetes Bild nicht. **Ohne JavaScript beachtet
  kein Browser `loading="lazy"`** — er holt alles sofort: 259 Bild-Abrufe, 12,3 MB (mit JavaScript 36 Abrufe).
- **Wiederholt (`abriss-probe.mjs`, 12:17 bis 12:28, jeder Aufruf ein neuer Besucher, `abriss-26122026.jsonl`):**
  23 Aufrufe ohne JavaScript, **6 mit `net::ERR_CONNECTION_RESET`** (114, 82, 118, 100, 64 und 113 Abrufe gescheitert;
  sichtbare Bilder, die fehlten: 18, 0, 16, 18, 2, 7), dazu **1 Aufruf, der eine Minute hängen blieb** (206 von 259
  fertig, längster Abruf 57 192 ms). Je Aufruf 266–267 Anfragen, davon 259 Bilder; längster Abruf Mitte 3651 ms.
- **Was Chrome auf der Leitung mitschreibt** (`--netlog`, Auswertung `abriss-netlog.py`, vier Abrisse): Der Server nennt
  höchstens 160 gleichzeitige Abrufe (`SETTINGS_MAX_CONCURRENT_STREAMS`), Chrome hält sich daran (107–141 Abrufe
  gestaut). **Kein `GOAWAY`, kein `RST_STREAM`** — der Server kündigt nichts an. Die Verbindung endet hart
  (`SOCKET_READ_ERROR`, `os_error 54`, `net_error −101`), 2469 / 2542 / 2554 / 2787 ms nach ihrem Aufbau, das sind
  1903–2386 ms nach Beginn des Bilderschwalls; bis dahin 185–264 Abrufe gesendet, 126–245 Antworten, 2,37–9,41 MB.
  Die laufenden Abrufe scheitern, Chrome holt sie nicht neu; die restlichen gehen über eine neue Verbindung.
- **Nicht mein Mess-Browser:** `curl` (anderes Programm, eine Verbindung, dieselben 254 Dateien, 12,05 MB): **Vercel 4
  von 20 Versuchen mit Abriss** („Recv failure: Connection reset by peer“ nach 1,15–1,80 s, je 82–92 Dateien nicht
  fertig).
- **Nicht die Leitung allein:** dieselben 254 Dateien von GitHub (`raw.githubusercontent.com`, das öffentliche Repo),
  gleiche Menge, gleiche Leitung: **0 von 22** (12 hintereinander, 10 abwechselnd mit Vercel; in den 10 abwechselnden
  Versuchen Vercel 2, GitHub 0). **Nachtrag 14:30:** Die Leitung hier ist ein **Mobilfunkanschluss**, kein Festnetz —
  im Vercel-Konto gesehen. Die Gegenprobe sagt deshalb nur: Zu GitHub hält dieselbe Leitung, zu Vercel nicht immer. Ob
  es an Vercel liegt oder an der Strecke zwischen diesem Anschluss und Vercel, trennt sie nicht; von einem zweiten
  Anschluss aus ist nichts gemessen.
- **Wie gross der Schwall sein muss** (curl gegen Vercel): 36 Dateien (2,41 MB): **1 von 24**; 160 Dateien (7,90 MB):
  0 von 12; 254 Dateien: 4 von 20. Zu wenige Versuche für eine Schwelle — sicher ist nur: Mit 259 Abrufen auf einmal
  geschieht es oft, mit wenigen selten. Ein erster Versuch mit 254 **getrennten** Verbindungen: 6 von 6 ohne Fehler.
- **Mit JavaScript ist die Übersicht unauffällig:** 15 von 15 Aufrufen ohne Abriss (36 Bild-Abrufe, 71 Anfragen,
  längster Abruf Mitte 388 ms, grösster 1061; `abriss-mit-js-26122026.jsonl`).
- **Wer bei Vercel die Verbindung beendet, sehe ich von aussen nicht.** Die Messdaten und die Firewall von Vercel sind
  für mein Werkzeug gesperrt (nicht umgangen). ~~Vermutung: ein Schutz von Vercel gegen sehr viele Abrufe von einem
  Anschluss.~~ **Nachtrag 14:30:** Labi hat erlaubt, im Vercel-Konto selbst nachzusehen (Chrome, nur gelesen). Die
  Firewall hat **keinen** Abruf dieses Anschlusses abgewiesen oder geprüft — die Vermutung ist damit nicht gedeckt.
  Alles dazu im Abschnitt darüber.
- **Zu den zwei Vorfällen vom 25.12.:** Der eine Abriss in der Messreihe (Nr. 201) trug dieselbe Meldung
  (`ERR_CONNECTION_RESET`) — die Verbindung zu Vercel reisst gelegentlich ab, auch bei wenigen Abrufen. Der gescheiterte
  Bildabruf vom Mittag passt dazu; belegen lässt es sich nicht mehr. Mit JavaScript holt der Baustein das Bild dann neu
  (dafür gibt es ihn); ohne JavaScript bleibt die Fläche leer. Zu den 17,7 Sekunden gibt es nichts Neues.

**Die Abhilfe (Code und Test; gepusht 26.12.2026, 13:49 — `337b828`)**
- `components/shop/LaenderWand.tsx`: **Eine ausgeblendete Kachel trägt kein Bild mehr.** Name und Link stehen weiter für
  alle 246 Länder im HTML (Suchmaschinen); das Bild kommt dazu, sobald die Kachel zu sehen ist („Alle zeigen“ oder
  Suche). Mit JavaScript ändert sich nichts: Das Bild einer ausgeblendeten Kachel wurde auch vorher nie geholt.
- `lib/shop/bildwache.test.ts`: vier neue Prüfungen (77 statt 73). `CLAUDE.md`: fünfte Regel zu den Bildern.
  `components/shop/ShopBild.tsx`: nur der Kopfkommentar (Hinweis und die zwei neuen Skripte).
- Nur lokal neu: `abriss-probe.mjs`, `abriss-netlog.py`, `wand-probe.mjs`; `html-zaehlen.mjs` schickt die Sprachwahl mit.

**Lokal gemessen mit der Abhilfe (Produktionsbau mit Schalter, Port 3001, 12:51 bis 13:39)**

| Prüfung | Ergebnis lokal |
|---|---|
| `wand-probe.mjs` (drei Umgebungen) | **30 von 30 gut.** Ohne JavaScript holt die Übersicht **36–37 Bilder statt 259**, 24 Kacheln zu sehen, jede mit Bild, alle 246 Länder mit Link im HTML, kein Abruf gescheitert. Mit JavaScript eingeklappt: 24 Kacheln, 24 Bilder, alle geladen und sichtbar (beim Laden 18 / 12 / 8 Bild-Abrufe, nach dem Rollen 36). Nach „Alle zeigen“ und Rollen: **246 von 246 Bildern geladen und sichtbar**, 258 Bild-Abrufe, 0 gescheitert. Suche „Zypern“: 1 Treffer, Bild geladen und sichtbar |
| HTML der Übersicht (`/de/shop-by-country`) | 283 775 Bytes (vorher 364 317), 35 `<img>` statt 257 |
| Bilder je Seite über alle 1154 Seiten | die Übersicht hat mit 35 die meisten, danach 18 (Produktseite Albanien Sweater); keine Seite über 40 |
| `ohne-js-gut` (`gut-lokal-3`) | 333 Bilder (999 − 3 × 222), **fehlt ohne JavaScript 0**, Feld anders 0, Hintergrund fehlt 0, ohne Wache 0, stark anders 22 (dieselben wie vorher: Wortmarke 18 × 2,0–2,8 %, Fusszeilen-Wortmarke 7,8 %, „Warum“-Bild 2 × 3,3 %, zwei Farbbildchen 2,1 / 2,4 %), grösste Abweichung 0,49. Übersicht zeichnet gleich viel wie vorher (Computer 871 012 ohne / 870 660 mit JavaScript — dieselben Zahlen wie live vor der Abhilfe) |
| `fehlbild-pixel --modus ohne-skripte` (`ohne-js-lokal-6`) | **0 in 45 von 45** |
| `fehlbild-pixel --modus nur-html-skript` (`fehlbild-lokal-nur-html-3`) | 0 in 45 von 45 |
| `fehlbild-pixel --modus mit-react` (`fehlbild-lokal-mit-react-3`) | 0 in 51 von 51 (mit Warenkorb und Kasse) |
| `bildwache-normal` (`normal-lokal-4`) | **58 von 58 gut**; Hauptbild im Mess-Browser: Computer Produktseite 860 ms (geladen 671), `/de/logo-white` 908 (696); Handy 900 (609) und 948 (611) |
| `rahmen-probe-lokal` (`rahmen-lokal-8`) | 20 von 20 Fällen gut |
| `html-zaehlen` lokal (`html-zaehlen-lokal-26122026.json`) | 1169 Adressen (1162 × 200, 2 × 307, 5 × 404), **5801 Bilder** (live vor der Abhilfe 6688: 887 weniger), 0 ohne Baustein, 0 ohne `--bild`, 0 fremde Bildelemente, 0 Filme ohne Feld; HTML 122,54 MB (lokal am 25.12.: 122,86), `--bild` 0,783 MB (0,921) |
| Tests | engine 13, accounting 25, abrechnung 26, waehrung 50, vorbestellung 47, schwebebilder 88, farbbilder 28, masstabelle 14, **bildwache 77** — alle bestanden; `tsc` 0 Fehler, `lint` 0 Fehler |
| Bau ohne Schalter (13:40) | Ende 0; `/de` 200, `/de/irgendwas` **404**, `/de/widerruf` 200, `/de/shop-by-country`, `/de/logo-white`, `/de/produkt/logo-white-hoodie`, `/de/warenkorb`, `/de/kasse`, `/api/shop/warenkorb` je 404, `/de/join` 200, `/de/impressum` 200, `/login` 200 (`/irgendwas` mit Sprachwahl `de`: 307 auf `/de/irgendwas`); Startseite 10 Bilder, 0 ohne Baustein, Film-Feld 1. Danach wieder mit Schalter gebaut |

**Echter Chrome, Live-Stand VOR der Abhilfe** (`/de/shop-by-country`, 26.12.2026 gegen 13:45, Dateien schon im Speicher
des Browsers; zum Vergleichen nach dem Push): zwei Aufrufe — Seite aufgebaut nach 777 / 613 ms, fertig geladen 816 /
713 ms, erstes Zeichnen 768 / 624 ms, Hauptbild 876 / 736 ms (`afghanistan.webp`), je eine Rechenaufgabe von 57 ms,
2029 Elemente im Dokument, 246 Bilder in der Wand, HTML 364 777 Bytes (entpackt), 44 Abrufe.

**Messreihe vom 25.12. — Endstand:** steht im Abschnitt darunter (685 Aufrufe bis 23:52, danach endete die Sitzung).

**Was bleibt, ehrlich**
- **Ohne JavaScript gibt es keinen zweiten Versuch.** Reisst die Verbindung ab, bleiben die betroffenen Flächen leer,
  bis die Seite neu geladen wird. Die Abhilfe macht das selten (36 statt 259 Abrufe), nicht unmöglich: Mit 36 Dateien
  riss sie in 1 von 24 Versuchen ab.
- **Ohne JavaScript sind in der Wand nur die ersten 24 Länder zu sehen.** Der Knopf „Alle zeigen“ und die Suche
  brauchen JavaScript. Das war schon so; die Links der übrigen 222 stehen im HTML, sind aber ausgeblendet.
- **Mit JavaScript holt „Alle zeigen“ beim Durchrollen bis zu 258 Bilder**, aber nach und nach (immer nur die Kacheln
  in der Nähe des Bildschirms), nicht auf einmal. Reisst dabei die Verbindung ab, holt der Baustein neu. Live nicht
  eigens gemessen.
- **Die Ursache bei Vercel ist nicht gefunden**, nur eingegrenzt (siehe oben). Firefox weiterhin nicht gesehen.
- **Die Messungen heute haben onefam.ch von einem Anschluss stark belastet** (über 40 Schwälle zu je rund 260
  Abrufen, dazu die acht Prüfungen). Es kann sein, dass Vercel diesen Anschluss deshalb strenger behandelt als einen
  gewöhnlichen Besucher. Der erste Abriss kam aber schon in der zweiten Prüfung, vor allen Schwällen.

**Fallen**
- **`loading="lazy"` gilt ohne JavaScript nicht.** Wer viele Bilder „für später“ ins HTML legt, lässt sie ohne
  JavaScript alle sofort holen. Ausgeblendetes gehört ohne Bild ins HTML.
- **`ohne-js-gut` gegen die Live-Seite kann an der Verbindung scheitern, nicht am Code.** „fehlt ohne JavaScript“ erst
  glauben, wenn in `liste.json` unter `gescheitert` nichts steht.
- **Ein Abruf kann scheitern, obwohl die Antwort 200 schon da ist** (die Datei kommt nie fertig an). Wer nur die
  Antworten zählt, sieht das nicht; `abriss-probe.mjs` zählt „fertig“.
- **Der erste Aufruf in einem frisch geöffneten Chrome-Fenster taugt nicht als Zeit:** Am 26.12. meldete er das
  Hauptbild nach 10 748 ms, obwohl die Seite nach 3183 ms fertig geladen war; die zwei Aufrufe danach 876 und 736 ms.
  Vermutlich zeichnete das neue Fenster noch nicht (nicht geprüft). Erst ab dem zweiten Aufruf werten.
- **`curl --parallel-immediate` öffnet je Datei eine eigene Verbindung** — das ist nicht, was ein Browser tut. Ohne
  den Schalter gehen alle Dateien über eine Verbindung.

**Nach dem Push nachmessen** — erledigt am 26.12.2026, 13:51 bis 14:28, Ergebnisse im Abschnitt darüber
1. `wand-probe.mjs --basis https://onefam.ch` → 30 von 30.
2. `abriss-probe.mjs <datei> --laeufe 20 --rollen` (ohne JavaScript, Übersicht) → Abrisse zählen; erwartet 36 Abrufe je Aufruf.
3. `ohne-js-gut.mjs <ordner> --basis https://onefam.ch --seiten uebersicht` → fehlt 0.
4. `fehlbild-pixel.mjs <ordner> --modus ohne-skripte --basis https://onefam.ch --seiten uebersicht` → 0.
5. `html-zaehlen.mjs https://onefam.ch` → 0 ohne Baustein; rund 888 Bilder weniger als 6688.

### Stand 25.12.2026, 23:45 — Bilder: auch ohne JavaScript kein Fehlbild, und jedes Bild der öffentlichen Seiten unter der Bildwache (**live seit 26.12.2026, 11:15**; nachgemessen im Abschnitt darüber)

Labis Auftrag im neuen Chat (25.12.2026): (1) auch ohne JavaScript kein Fehlbild, Messlatte 0 abweichende Bildpunkte;
(2) alle Bilder ausserhalb des Shops unter dieselbe Lösung, alle suchen, keine Stichproben; (3) zwei Vorfälle klären,
so weit es geht. Das sind die „Nächsten Schritte“ 1 bis 3 des Abschnitts darunter; Schritt 4 (echtes iPhone) macht Labi.

**Stand des Codes:** Commit `493f531` (Code und Test), `396f82e` (dieser Stand) und `d0b6d9e` von vorher sind **am 26.12.2026 um 11:14 gepusht** (Labis Ja) und live. Die Liste „Nach dem Push nachmessen“ am Ende ist abgearbeitet — Ergebnisse im Abschnitt vom 26.12.2026 darüber.

**Was gebaut ist**
- **Ohne JavaScript zeichnet ein Bild sich nicht selbst.** Läuft das Skript der Bildwache nicht, gibt die Regel in
  `app/globals.css` jedem Bild mit `data-shopbild` einen leeren Inhalt (ein SVG ohne Masse) und legt die Datei als
  Hintergrund darunter. Die Adresse schreibt `ShopBild.tsx` in `--bild`; welche Fassung, rechnet
  `lib/shop/ersatzbild.ts` (neu). Gelingt der Abruf, steht das Bild da; scheitert er, ist dort nichts. Mit JavaScript
  greift die Regel nie (das Skript setzt `data-bildwache`, bevor der Browser das erste Bild anlegt).
- **Warum dieser Weg** (zuerst gemessen, Versuchsseite `wege-ohne-js/`, 21 Wege und elf zum Film, Feld 200 × 150,
  Chrome Computer / Chrome Handy / iPhone-Umgebung, alles ohne JavaScript): Ein `<img>` zeichnet bei einem Fehler immer
  etwas (mit Alt-Text 1369 Bildpunkte in Chrome, 11 985 in der iPhone-Umgebung; ohne Alt-Text 925 und 4400), ebenso
  `<picture>`, `<svg><image>` und `<embed>`. Null Bildpunkte bei einem Fehler in allen drei Umgebungen: ein Hintergrund,
  ein `<object>` und ein `<img>` mit `content: url(…)`. `<object>` schied aus (zweites Element je Bild; Chrome fragt
  dafür nicht nach WebP). Gewählter Weg „g“: bei Fehler 0 / 0 / 0; wenn die Datei kommt, weicht er vom gewöhnlichen Bild
  an den Kanten ab (`object-contain` 841 / 3397 / 0 von 8529 / 33 711 / 74 953 gezeichneten Bildpunkten, `object-cover`
  80 / 447 / 0), weil Chrome einen Hintergrund auf ganze Bildpunkte setzt. Alle Einzelwerte: Kopf von
  `lib/shop/bildwache.ts`, Ergebnisse in `wege-ohne-js/lauf-3`, `lauf-4`.
- **Jedes Bild der öffentlichen Seiten läuft über den Baustein.** Neu umgestellt: `Hero.tsx` (Gesichtsmarke),
  `Lockup.tsx` (Gesichtsmarke und Wortmarke über den Rechtstexten, auf `/join/bestaetigen` und im Admin-Bereich), `Philosophy.tsx`,
  `ProductBridge.tsx` (Trägerbilder), `SectionBg.tsx`, `TravelPool.tsx` (Ansichtskarte), `WhyWeDoThis.tsx` (Sofortbild).
  Die Wortmarke in Kopfzeile, Handymenü, Fusszeile und Kassenkopf lief schon darüber. `bildwache.test.ts` scheitert,
  wenn eine Datei `<img>`, `<picture>` oder `next/image` am Baustein vorbei benutzt (ausgenommen die geparkte
  `VotingDesignMap.tsx`).
- **Abschnitte, die erst JavaScript hereinholt** (`Reveal.tsx`), tragen `data-reveal`; ohne das Skript zeigt die Regel
  sie sofort. Vorher, live: Startseite ohne JavaScript mit 43 durchsichtigen Feldern, nur 4 von 10 Bildern zu sehen.
- **Der Film der Startseite** steht in einem Feld mit `data-film` (`HeroVideo.tsx`). Ohne JavaScript zeigt das Feld das
  Standbild als Hintergrund, der Film ist aus. Grund: Ohne JavaScript startet der Film nicht verlässlich, und der
  Browser zeichnet etwas Eigenes darüber (Versuchsseite: Chrome eine Bedienleiste, 9315 / 37 136 Bildpunkte, die
  iPhone-Umgebung zwei Knöpfe, 1278; per Stilregel nur in Chrome abstellbar: 0 / 0 / 1278; ohne `autoplay` 0 / – / 2451).
- **Die Wortmarke trägt ihr genaues Seitenverhältnis als Klasse** (`aspect-[1312/273]`, fünf Stellen). Ihre Angaben
  `width`/`height` (656 × 137 = 4,788) treffen die Datei (1312 × 273 = 4,806) nur fast; ohne JavaScript zählt allein
  die Angabe, die Wortmarke war dort 95,77 statt 96,1 Punkte breit (bei 24 Punkten Höhe 114,91 statt 115,3).
- Zwei Folgen im Shop: Die Zeichen der Zahlarten tragen `width` und `height` (Warenkorb 33 × 22, Kasse 39 × 26); der
  Rückfall `visibility` am Baustein ist weg (er hätte den Hintergrund mit versteckt).

**Gemessen, lokal am Endstand** (Produktionsbau mit Schalter, Port 3001; alle Skripte nur lokal in
`docs/privat/shop-snippets/logo-bilder-24122026/`)
- **Messlatte** `fehlbild-pixel.mjs --modus ohne-skripte` (alle Bilder und der Film scheitern, JavaScript aus, Vergleich
  mit „nichts gezeichnet“): **0 abweichende Bildpunkte in 45 von 45 Ansichten** (15 Seiten × Chrome Computer, Chrome
  Handy, iPhone-Umgebung; `ohne-js-lokal-5/`, davor schon `ohne-js-lokal-4/`).
  Bilder je Seite (alle gescheitert, keines versteckt, keines ohne Baustein): Produkt 14, Kollektion 7, Übersicht 257,
  Warteliste 4, Albanien 7, Startseite 10, `/join` 2, Danke 3, Impressum, AGB, Datenschutz je 2, Widerruf 3, Login 2,
  Archiv 0, Fehlerseite 0.
- **Derselbe Lauf gegen den Stand davor (live, `ohne-js-live-vorher/`): 925 204.** Chrome Computer: Produkt 5332,
  Kollektion 1370, Übersicht 30 366, Warteliste 687, Albanien 1370, Startseite 8419, `/join` 229, Danke 458, Impressum,
  AGB, Datenschutz je 614, Widerruf 458, Login 229. Chrome Handy: 21 124 / 4551 / 78 758 / 2745 / 4551 / 16 062 / 915 /
  1830 / 2454 / 2454 / 2454 / 1830 / 915. iPhone-Umgebung: 42 660 / 20 331 / 133 360 / 12 764 / 20 329 / 477 609 / 2804 /
  5632 / 3256 / 3256 / 3256 / 5740 / 2804. (Die vier Seiten der alten Messung zusammen 354 048; damals 353 919.)
- Zwischenläufe, damit klar ist, woher die Null kommt: vor dem Umbau des Films 787 236 (Startseite 297 867 / 190 412 /
  298 722); danach 739, nur in Chrome am Handy (Kollektion 216, Startseite 496, Widerruf 13, Login 14) — das war Zittern
  der Aufnahme, siehe Fallen; nach `--disable-gpu` und stillgelegten Animationen 468 (Menüstriche der Startseite); nach
  dem Vergleich über Durchsichtigkeit 0.
- **Gegenprobe „wenn nichts scheitert“** (`ohne-js-gut.mjs`, 14 Seiten × 3 Umgebungen, je Besuch ohne und mit
  JavaScript): **999 Bilder, ohne JavaScript fehlt
  keines, kein Hintergrund blieb aus, kein Feld liegt oder misst um einen halben Punkt oder mehr anders** (grösste
  Abweichung 0,49). Gleich viele Bilder ohne und mit JavaScript auf jeder Seite, gleicher Text (Startseite 6597 Zeichen,
  iPhone-Umgebung 3777). 20 Bilder meldet die Auswertung als „stark anders“ (mehr als 2 % der Bildpunkte um mehr als 60
  Stufen): Wortmarke in der iPhone-Umgebung (2,0–2,8 %; vor der Klasse mit dem Seitenverhältnis 3,7–5,8 %), Wortmarke
  der Fusszeile in Chrome am Handy (7,8 %), Kopf der Philosophie in Chrome am Handy (3,3 %), zwei Farbbildchen der
  Albanien-Produktseite (2,1 und 2,4 %). Alle fünf Arten vergrössert nebeneinander angesehen: gleich; die Abweichung
  sitzt an den Kanten (halber Bildpunkt Versatz, andere Verkleinerung in WebKit). Startseite ohne JavaScript ganz
  angesehen (`gut-probe/`): Standbild, Gesichtsmarke, Sofortbild, beide Trägerbilder, Kopf, Karte, Fusszeile da.
- **Im Seitentext gezählt** (`html-zaehlen.mjs`, Sitemap und Seiten ausserhalb, vier Sprachen): **1169 Adressen
  (1162 × 200, 2 × 307, 5 × 404), 6692 Bilder, 0 ohne `data-shopbild`, 0 ohne `--bild`, 0 fremde Bildelemente**
  (`<picture>`, `<object>`, `<embed>`, `<svg><image>`, Bild-Knopf, `<noscript>`), der Film immer im Feld mit `data-film`.
  (Erster Lauf am selben Abend: 6693 Bilder.)
- **Mit JavaScript, alle Bilder scheitern** (`fehlbild-pixel.mjs`): `--modus nur-html-skript` (React gesperrt) **0 in
  45 Ansichten**, `--modus mit-react` **0 in 51 Ansichten** (dazu Warenkorb und Kasse mit vorgespieltem Inhalt; die Kasse
  ist gesperrt, es wird nichts bestellt). In beiden Läufen zeigte die Startseite der iPhone-Umgebung zuerst 478 578 und
  634 908: Das war der laufende Film, den das Skript dort nicht scheitern liess (siehe Fallen); nach der Berichtigung 0
  (`fehlbild-lokal-nur-html-film/`, `fehlbild-lokal-mit-react-film/`).
- **Mit JavaScript, nichts scheitert** (`bildwache-normal.mjs`): **58 von 58 Prüfungen gut** (`normal-lokal-3/`, davor
  `normal-lokal-2/`), darin: ohne JavaScript alle Bilder der Produktseite da, mit JavaScript kein Bild geladen und
  unsichtbar. Zeit bis zum Hauptbild im Mess-Browser: Computer Produktseite 1576 ms, `/de/logo-white` 904; Handy 1512 und
  960 (Lauf davor 1380 / 1192 und 1216 / 952).
- **Einzelne Abrufe scheitern** (`rahmen-probe-lokal.mjs`): **20 von 20 Fällen gut** (`rahmen-lokal-7/`): Das Bild steht nach der Wiederholung, nie war ein Fehlbild zu sehen.
- **Alle Produkte, jede Farbe, jedes Galeriebild, mit JavaScript** (`alle-produkte-live.mjs --basis http://localhost:3001`):
  iPhone-Umgebung **596 von 596 Ansichten wie Soll**, Chrome **596 von 596** (24 Produkte, 149 Farben, Seitenfehler 0;
  die 48 abgelehnten Abrufe je Lauf sind das Zählskript von Vercel, das es lokal nicht gibt). Längstes Warten auf kleine
  Bilder 480 ms (iPhone-Umgebung) und 195 ms (Chrome).
- Tests: `bildwache.test.ts` 73 Prüfungen (vorher 33), alle anderen unverändert bestanden (engine 13, accounting 25,
  abrechnung 26, waehrung 50, vorbestellung 47, schwebebilder 88, farbbilder 28, masstabelle 14). `tsc` 0 Fehler,
  Lint 0 Fehler (3 Warnungen in der geparkten `VotingDesignMap.tsx`). Bau mit Schalter: Ende 0. **Bau ohne Schalter** (am Endstand, 23:42):
  Ende 0; `/de` 200, `/de/irgendwas` 404, `/de/widerruf` 200, `/de/shop-by-country`, `/de/logo-white`,
  `/de/produkt/logo-white-hoodie`, `/de/warenkorb`, `/de/kasse`, `/api/shop/warenkorb` je 404, `/de/join` 200,
  `/de/impressum` 200, `/irgendwas` 404, `/login` 200.

**Mit JavaScript ist nichts schlechter geworden** (alter Stand = wie live, im Hilfsordner gebaut, Port 3002; neu Port 3001;
abwechselnd, Chrome, je sieben Läufe, Mitte; `alt-neu-zeit-lokal-25122026.txt`)
- Abrufe und Bilder je Seite gleich: `/de/logo-white` 27 → 27 Dateien, 7 → 7 Bilder; Produktseite 35 → 35, 14 → 14;
  Übersicht 38 → 38, 18 → 18 (Handy 32 → 32, 12 → 12); Startseite 28 → 28, 8 → 8. Die Adresse in `--bild` holt der
  Browser mit JavaScript also nicht. Konsole 0 → 0. Geladen und unsichtbar: 0.
- Zeit bis zum Hauptbild (alt → neu): Computer `/de/logo-white` 996 → 1012 ms, Produktseite 908 → 884, Übersicht
  1136 → 1116; Handy 964 → 956, 920 → 900, 1084 → 1500 (Einzelläufe alt 1084, 1076, 1632, 1084, 1072, 1068, 1124; neu
  2388, 1080, 1500, 1148, 2356, 2124, 1088; am Computer umgekehrt: alt 2984, 1092, 1156, 1116, 1100, 3532, 1136; neu
  1092, 1144, 1464, 1608, 1084, 1084, 1116 — die Ausreisser verteilen sich auf beide Stände).
- Übertragene Bytes: `/de/logo-white` 756 521 → 756 640, Produktseite 646 764 → 646 929, Übersicht 1 870 828 →
  1 872 136, Startseite 631 889 → 632 446. HTML (entpackt): 110 099 → 110 725, 141 678 → 143 005, 348 865 → 364 317,
  146 367 → 148 477 Zeichen. Über alle 1169 Adressen macht die Angabe `--bild` 0,921 von 122,8 MB aus (0,75 %).
- Rechenzeit (Skript): `/de/logo-white` 2155 → 2140 ms, Produktseite 2179 → 2197, Übersicht 2208 → 2245.
  **Startseite: gleich**, im festen Fenster von 22 s gemessen (`rechenzeit-fenster.mjs`, `alt-neu-fenster-lokal-25122026.txt`):
  Handy alt 15 632 / 13 330 / 12 155 / 12 384, neu 14 805 / 12 309 / 12 156 / 12 996 (Mitte 12 857 gegen 12 653);
  Computer alt 14 496 / 15 282, neu 15 350 / 14 334. Die erste Messung zeigte dort 12 490 → 14 405 (Computer) und
  12 803 → 14 203 (Handy): ein Messfehler, siehe Fallen.

**Aufgabe 3 — die zwei Vorfälle. Beide sind nicht bewiesen, aber eingegrenzt.**
- **Messreihe** (`messreihe-vorfaelle.mjs`, vier Stunden ab 21:01 gegen die Live-Seite, alle 15 s ein Aufruf, abwechselnd
  Chrome-Handy `/de/logo-white` und iPhone-Umgebung Produktseite Logo White Hoodie; je Aufruf jede Datei mit Zeiten,
  Antwort und Fehler; `messreihe-25122026.jsonl`, Auswertung `messreihe-auswerten.py`): Endstand: 21:01 bis
  23:52, 2 h 52 min (die Reihe sollte vier Stunden laufen; sie endete, als die Sitzung endete):
  **685 Aufrufe, 29 610 Dateien, 1 gescheiterter Abruf, 1 Datei über 3 s, 0 Fehlantworten, kein Bild geladen und
  unsichtbar.** Chrome-Handy (343 Aufrufe): Hauptbild gezeichnet kleinster 1252, Mitte 1652, 90 % unter 2180, 99 % unter
  2596, grösster 2756 ms; Hauptbild geladen Mitte 1382, grösster 2453; „Seite fertig“ kleinster 3008, Mitte 3938, 90 %
  unter 4820, grösster 6037 (Mess-Browser, siehe Fallen; in der ersten Stunde, bevor meine lokalen Prüfungen den Rechner
  belegten, 114 Aufrufe: Mitte 3383); Warten auf das HTML kleinster 204, Mitte 234, 90 % unter 284, grösster 614 ms;
  HTML 343 × `MISS`, 343 × gerechnet in `iad1`. iPhone-Umgebung (342 Aufrufe): „Seite fertig“ kleinster 522, Mitte 857,
  90 % unter 1129, 99 % unter 2149, grösster 3166; Warten auf das HTML Mitte 237, grösster 606; Shop-Bilder (2052) Mitte
  233, 90 % unter 438, 99 % unter 1274, längstes 5310 ms; feste Bilder von Vercel (8208) Mitte 89, 99 % unter 779,
  längstes 2307 ms. Nach 21:52 kam keine Auffälligkeit mehr dazu.
- **Drei Auffälligkeiten, alle zwischen 21:47 und 21:52, genau während meiner Gegenprobe gegen die Live-Seite**
  (45 Ansichten in drei Browsern von derselben Leitung), sonst keine: Nr. 187 (21:47:35) Wortmarke beim Nachsehen noch
  nicht geladen (6 von 7); Nr. 196 (21:49:51, iPhone-Umgebung) Nahbild des Logo White Hoodie Red vom Shop 5310 ms
  (warten 1116, laden 4194), gleichzeitig feste Dateien von Vercel 2,3 s; **Nr. 201 (21:51:06, Chrome-Handy)
  `/shop/schwebend/OneFam_LogoWhite_Sweater_WorkerBlue_Mann.webp` → `net::ERR_CONNECTION_RESET`**: Die Antwort (200, aus
  dem Zwischenspeicher von Vercel) hatte begonnen und riss ab. **Der Baustein holte die Datei 2,7 s später noch einmal
  (121 ms), am Ende standen 7 von 7 Bildern, kein Fehlbild** — das ist der Fall vom Mittag, diesmal mit Bildwache.
  In Fünf-Minuten-Fenstern: feste Dateien von Vercel sonst Mitte 118–166 ms, 90 % unter 285–470 ms; nur 21:45–21:50
  90 % unter 696, längste 2308; Shop-Bilder dort 90 % unter 852, längste 5310; die Wartezeit auf das HTML blieb
  unauffällig (231 / 355). Zwei verschiedene Server gleichzeitig langsam, das HTML nicht: Das spricht für die Leitung
  dieses Rechners unter Last, nicht für Vercel oder den Shop.
- **Der gescheiterte Abruf vom Mittag** (14:16–14:19, iPhone-Umgebung, Logo White Hoodie, Red, Bild mit dem Mann): Auch
  damals luden drei Browser gleichzeitig von derselben Leitung. Dasselbe Muster wie Nr. 201. Am Mittag gab es weder
  Wiederholung noch Bildwache, deshalb blieb der Rahmen stehen. Was die Verbindung abreissen liess (Router, Anbieter,
  Vercel), lässt sich von hier nicht sagen.
- **Der Aufruf mit 17 720 ms** (20:06, Chrome-Handy, `/de/logo-white`, Lauf 2 von 9 der Fassung „mit“ in
  `bildwache-zeit.mjs`): Im Protokoll der alten Sitzung lief zu der Zeit nur diese eine Messung, keine zweite Sitzung.
  In der Messreihe kam nichts Ähnliches wieder (längster 2756 ms bis zum Hauptbild). Neu ist: **Der Mess-Browser selbst
  kann solche Zeiten erzeugen.** Lastprobe ohne Leitung (`last-probe.mjs`, lokaler Server, n Browser gleichzeitig,
  Hauptbild gezeichnet Mitte / längster, Seite fertig längste): 1 → 1180 / 1180 / 3099 ms; 3 → 2384 / 2512 / 5387;
  6 → 4696 / 5300 / 9031; 10 → 6092 / 7020 / 12 340; 16 → 7588 / 11 820 / 16 731. Ob am 25.12. um 20:06 der Rechner
  beschäftigt war oder die Leitung hing, ist nicht mehr festzustellen.
- **Was der echte Browser zeigt** (Chrome auf dem Mac, Live-Seite, 22:40, je ein Aufruf): Startseite fertig nach 834 ms,
  keine Aufgabe über 50 ms; `/de/logo-white` fertig nach 700 ms, Hauptbild nach 672 ms, 7 von 7 Bildern, eine Aufgabe
  von 55 ms; `/de/impressum` fertig nach 1915 ms, keine. (Die Messung findet lange Aufgaben: Eine absichtliche von
  130 ms stand in der Liste.)
- **Vercel:** Laufzeitfehler der letzten 24 Stunden und 7 Tage: eine Gruppe „fetch failed“, 6 Fälle seit 21.11.,
  zuletzt 24.12.2026, 23:08 UTC (Seite konnte den Shop nicht erreichen: `connect ETIMEDOUT 185.176.225.11:443`,
  `ECONNRESET … shop.onefam.ch`, „other side closed“); **am 25.12. kein Eintrag.** Die Abfragen zur Firewall verweigert
  das Werkzeug (404), die Messdaten (Observability) auch (403) — nicht umgangen.
  **Nur Labi kann nachsehen:** vercel.com → Team „OneFamAdmin's projects“ → Projekt „webseite-one-fam“ → Reiter
  „Observability“ (dort „Edge Requests“ und „External APIs“), Reiter „Logs“ (im Hobby-Tarif nur die letzte Stunde),
  Reiter „Firewall“. Zeitfenster 25.12.: 14:16–14:19, 20:00–20:10, 21:45–21:52. Wie lange der Hobby-Tarif die
  Observability-Daten hält, habe ich in der Dokumentation nicht bestätigt gefunden.
- **Nebenbefund, nicht geändert:** Das Projekt rechnet seine Seiten in Washington (`iad1`), ausgeliefert wird über
  Frankfurt (`x-vercel-id: fra1::iad1::…`), jede HTML-Antwort ist `MISS` (erstes Byte live 279–297 ms). Die Abrufe an den
  Shop (`lib/shop/katalog.ts`, `vorbestellung.ts`, `kasse.ts`) haben kein Zeitlimit. Vorschlag als eigener Schritt:
  Region Frankfurt (`"regions": ["fra1"]` in `vercel.json`, im Hobby-Tarif ist eine Region frei wählbar) — erst
  nach Labis Ja.

**Was bleibt, ehrlich**
- **Firefox nicht gesehen** (auf dem Mac nicht installiert, über Playwright startet er in der Sandbox nicht). Laut
  Mozilla gilt `content: url()` an einem `<img>` dort seit Version 96. In einem Browser, der die Angabe nicht kennt,
  stünde das Bild ohne JavaScript wie bisher da, und der Hintergrund läge deckungsgleich darunter.
- **Ohne JavaScript lädt ein umgerechnetes Bild manchmal zweimal** (das Bild holt seine Fassung weiter, der Hintergrund
  eine feste): in Chrome am Computer bei 18 von 332 Bildern der 14 Seiten, am Handy bei 2, in der iPhone-Umgebung bei 3;
  betroffen sind Wortmarke, Sofortbild, Kopf der Philosophie und Ansichtskarte. Freistehende Bilder des Shops nie.
- **Ohne JavaScript sitzt ein Bild in Chrome bis zu einem halben Bildpunkt anders** (Hintergrund auf ganzen
  Bildpunkten). Angesehen: mit blossem Auge kein Unterschied.
- **Ohne JavaScript steht statt des Films das Standbild.**
- **Ohne JavaScript lassen sich die sechs Antworten der FAQ und „Die lange Fassung“ nicht aufklappen** (sieben Felder
  bleiben zu). Kein Bildthema, nicht geändert.
- **Die Zeiten aus dem Mess-Browser sind keine Besucherzeiten** — auch die im Abschnitt darunter (1444–1604 ms bis zum
  Hauptbild). Sie taugen zum Vergleich zweier Stände, nicht als Aussage über die Seite. Siehe Fallen.
- Die beiden Vorfälle sind eingegrenzt, nicht bewiesen.
- Echtes iPhone: prüft Labi. Entwicklungsbetrieb (`next dev`) nicht angesehen.

**Fallen**
- **Der Mess-Browser (Chrome ohne Fenster, über Playwright, in der Sandbox) rechnet viel langsamer als ein echter.**
  Startseite hier 12–15 s Rechenzeit beim Aufbau, `/de/impressum` 4,4 s, `/de/logo-white` 2,1 s — im echten Chrome
  keine Aufgabe über 55 ms. Eine feste Rechenaufgabe dauert im Mess-Browser 272–530 ms, im echten Chrome 58 ms
  (`mess-browser-tempo.mjs`); der Rest des Unterschieds ist nicht aufgeklärt. Die „lange Rechenaufgabe von 2,0–2,7 s vor
  Seite fertig“, die ich zuerst für einen Befund hielt, gibt es bei Besuchern nicht.
- **Ein Vergleich „alt gegen neu“ braucht gleich lange Fenster.** `alt-neu-zeit.mjs` wartet auf ein ruhiges Netz; auf der
  Startseite lädt der Film weiter, das Fenster ist je Lauf verschieden lang, und die Rechenzeit wächst mit.
- **Chrome mit Grafikkarte zittert zwischen zwei Aufnahmen derselben Seite** (unverändert: Startseite 368 / 188 / 368
  abweichende Bildpunkte, `/de/logo-white` 216, Widerruf 229, Login 14, `/join` 6). `fehlbild-pixel.mjs` startet Chrome
  deshalb mit `--disable-gpu` und legt Animationen still.
- **`visibility: hidden` an einem Bild ausserhalb des Bildschirms ändert die Kantenglättung anderer Teile** (Wortmarke im
  eingeklappten Handymenü → 468 Bildpunkte an den Menüstrichen; `clip-path` ebenso; `opacity: 0` → 0). Der Vergleichszustand
  „nichts“ im Skript ist deshalb `opacity: 0`.
- **Die iPhone-Umgebung meldet den Film als Abruf der Art „other“, nicht „media“.** Wer ihn im Prüfskript scheitern
  lassen will, erkennt ihn an der Adresse (`.mp4`, `.webm`). Sonst läuft er weiter, und die Startseite zeigt mit
  JavaScript 478 578 (React gesperrt) und 634 908 (mit React) „abweichende“ Bildpunkte, die nur der Film sind.
- Aufnahmen in Chrome sind höchstens 16 384 Bildpunkte hoch; das Skript nimmt in Streifen auf.
- Ohne JavaScript kommen `page.addStyleTag` und `setTimeout` in `page.evaluate` nie zurück (steht schon unten; ein
  Kontrollskript hing wieder daran).
- `html-zaehlen.mjs` mit `accept-language: en` abrufen; mit `de` leiteten 293 Adressen um (307).
- Der leere Inhalt muss ein SVG ohne Masse sein (mit einem Bild von 1 × 1 wurde die Wortmarke 20 × 20 statt 96 × 20).
- zsh trennt `$t` nicht in Wörter; Schleifen über Befehle mit `eval "$t"`.

**Ablage (nur lokal, `docs/privat/shop-snippets/logo-bilder-24122026/`):** `wege-ohne-js/` (Versuchsseite,
`wege-server.mjs`, `lauf-3`, `lauf-4`), `fehlbild-pixel.mjs` und `fehlbild-auswerten.py` (umgebaut: 15 Seiten, Streifen,
auch der Film scheitert), `ohne-js-lokal-1` bis `-5`, `ohne-js-live-vorher/`, `ohne-js-gut.mjs`,
`ohne-js-gut-auswerten.py`, `gut-probe/`, `gut-lokal-1/`, `gut-lokal-2/`, `html-zaehlen.mjs`, `alt-neu-zeit.mjs`,
`alt-neu-zeit-lokal-25122026.json` und `.txt`, `rechenzeit-fenster.mjs`, `alt-neu-fenster-lokal-25122026.txt`,
`last-probe.mjs`, `mess-browser-tempo.mjs`, `messreihe-vorfaelle.mjs`, `messreihe-25122026.jsonl`,
`messreihe-auswerten.py`, `normal-lokal-2/`, `normal-lokal-3/`, `fehlbild-lokal-nur-html-2/`,
`fehlbild-lokal-mit-react-2/`, `fehlbild-lokal-nur-html-film/`, `fehlbild-lokal-mit-react-film/`, `rahmen-lokal-7/`,
`alle-produkte-lokal-ohne-js-umbau-webkit.json`, `…-chrome.json`.

**Nach dem Push nachmessen (live):** `fehlbild-pixel.mjs --modus ohne-skripte --basis https://onefam.ch` → 0;
`ohne-js-gut.mjs`; `html-zaehlen.mjs https://onefam.ch`; `bildwache-normal.mjs`; Bau-Stand über `list_deployments`.
Nicht mehrere Browser gleichzeitig gegen die Live-Seite laufen lassen (siehe Vorfälle).

### Stand 25.12.2026, 20:15 — Bildwache: kein Fehlbild mehr, auch nicht für einen Augenblick (live seit 19:17)

**Nächste Schritte (Labi, 25.12.2026, 20:35: „das mit javascript muss auch gelöst werden. das mit dem echten iphone
kann ich machen. alles andere musst du übernehmen“) — Schritte 1 bis 3 sind abgearbeitet, siehe Abschnitt darüber
(lokal fertig, Push offen); Schritt 4 bleibt bei Labi:**
1. **Auch ohne JavaScript kein Fehlbild.** Heute greift die Bildwache dort mit Absicht nicht (sonst blieben alle Bilder
   unsichtbar). Ziel: Scheitert ein Abruf, bleibt die Fläche leer; scheitert keiner, sind alle Bilder da. Messlatte:
   `fehlbild-pixel.mjs --modus ohne-skripte` → 0 abweichende Bildpunkte (heute 353 919) in Chrome Computer, Chrome
   Handy und iPhone-Umgebung, und die Gegenprobe „ohne JavaScript“ in `bildwache-normal.mjs` zeigt weiter jedes Bild.
   Erst messen, was die Browser je Weg zeichnen, dann bauen. Mit JavaScript darf nichts langsamer werden.
2. **Bilder ausserhalb des Shops unter dieselbe Lösung:** Startseite (Gesichtsmarke, Trägerbilder, „Warum“), `/join`,
   Rechtstexte — alle Bilder der öffentlichen Seiten suchen, keine Stichproben. Geparkte Bausteine bleiben, wie sie sind.
3. **Zwei Vorfälle klären, so weit es geht:** der Seitenaufruf mit 17 720 ms (25.12., gegen 20:06, Handy,
   `/de/logo-white`) und der gescheiterte Bildabruf vom Mittag (Logo White Hoodie, Red, Bild mit dem Mann). Lange
   Messreihe, die je Aufruf festhält, welche Datei spät kam oder scheiterte (`bildwache-zeit-einzeln.mjs` als Anfang).
   Die Messdaten von Vercel sind für das Werkzeug gesperrt (403) — nicht umgehen; Laufzeitmeldungen sind lesbar.
4. **Echtes iPhone:** prüft Labi selbst.

Labi am 25.12.2026 zum Aufblitzen in Chrome: „dann behebe das problem mit dem aufblitzen das darf nicht sein ist
höschtst unproffesionell gegenüber dem besucher kunden“. Mein Vorschlag, es zu lassen, war falsch.

**Was vorher war (gemessen, `fehlbild-pixel.mjs`):** Alle Bilder absichtlich scheitern lassen, React gesperrt, Aufnahme
gegen „nichts gezeichnet“ verglichen: **278 907 abweichende Bildpunkte** in 12 Ansichten (Chrome Computer, Chrome Handy,
iPhone-Umgebung × Produkt, Kollektion, Übersicht, Warteliste). Chrome zeichnete an jedem Bild ein Zeichen, bei Bildchen
ohne Alt-Text dazu einen grauen Rahmen; die iPhone-Umgebung Rahmen und Fragezeichen. Das ist das Bild, das in Chrome
je gescheitertem Abruf ein Sechzigstel einer Sekunde stand, und in jedem Browser so lange, bis React die Seite übernahm.

**Abhilfe — die Bildwache:** Ein Bild des Shops ist unsichtbar, bis es geladen ist. Drei Teile, die nur zusammen wirken:
- `lib/shop/bildwache.ts`: ein kleines Skript, das `app/layout.tsx` als Erstes in den `<body>` schreibt. Es hört auf
  jedes „geladen“ der Seite, sieht zusätzlich vor jedem gezeichneten Bild nach, solange die Seite lädt (und 3 s danach),
  und setzt am fertigen Bild `data-da`; an `<html>` setzt es `data-bildwache`.
- `app/globals.css`: `html[data-bildwache] img[data-shopbild]:not([data-da]) { visibility: hidden }`. Die Regel hängt am
  Merkmal des Skripts: ohne JavaScript wird nichts versteckt.
- `components/shop/ShopBild.tsx`: setzt `data-shopbild`, macht das Bild selbst sichtbar (auch eines, das schon fertig
  ist, wenn React es einhängt) und wiederholt gescheiterte Abrufe wie bisher. Neu daneben `ShopBildSchlicht` für ein
  gewöhnliches `<img>`.

**Mit umgestellt:** die Bildchen in Warenkorb und Kasse und die Zeichen der Zahlarten (Produktseite, Warenkorb, Kasse;
sie kommen von shop.onefam.ch) → `ShopBildSchlicht`; die Wortmarke in Kopfzeile, Handymenü, Fusszeile und Kassenkopf
(`Nav.tsx`, `SiteFooter.tsx`, `KassenKopf.tsx`) → `ShopBild`. Im Fenster der Länderwand liegt das kleine Vorschaubild
jetzt auf dem Feld um das Bild statt auf dem Bild selbst (sonst wäre es mit versteckt).

**Messwerte (alles lokal, Bau mit Schalter, 18:43–19:15):**
- **Alle Bilder scheitern, React gesperrt: 0 abweichende Bildpunkte in 12 von 12 Ansichten** (vorher 278 907).
- **Alle Bilder scheitern, React läuft, auch Warenkorb und Kasse mit vorgespieltem Inhalt: 0 abweichende Bildpunkte in
  18 von 18 Ansichten.**
- **Einzelne Abrufe scheitern (`rahmen-probe-lokal.mjs`): 20 von 20 Fällen gut, Fehlbild gesehen 0 in beiden Browsern**
  (Chrome vorher 1 / 2 / 3 / 1 / 1 / 4 gezeichnete Bilder in den Fällen 1–6). Zeiten bis das Bild steht: WebKit
  296 / 1310 / 4329 / 295 / 311 ms, Chrome 813 / 1968 / 4945 / 994 / 708 ms.
- **Gegenprobe Normalbetrieb (`bildwache-normal.mjs`): 58 von 58 Prüfungen gut** auf drei Geräten — frisch geladen
  (Produkt, Kollektion, Übersicht eingeklappt und mit allen 246 Kacheln, Warteliste, Albanien, Startseite),
  Seitenwechsel ohne Neuladen, Farbe und Bild wechseln, Zurück-Taste, Fenster der Länderwand (Vorschau steht, während das
  grosse Bild lädt, dann das grosse), Warenkorb und Kasse vorgespielt, ohne JavaScript. **Kein Bild blieb geladen und
  unsichtbar.** Aufnahmen angesehen.
- **Alle 24 Produkte, 149 Farben, jedes Galeriebild (`alle-produkte-live.mjs --basis` lokal):** iPhone-Umgebung
  **596 von 596 Ansichten wie Soll**, Chrome **596 von 596**; gescheiterte Bildabrufe 0 (gemeldet werden 48 Abrufe von
  `/_vercel/insights/script.js`, das gibt es nur auf Vercel).
- **Kostet die Bildwache Zeit? Nein** (`bildwache-zeit.mjs`, Chrome, je sieben Läufe, Mitte der Zeit bis zum grössten
  gezeichneten Bild, mit / nur Ereignis / ohne Bildwache): Produktseite Computer 884 / 856 / 880 ms, Handy
  **888 / 1092 / 892 ms**; Kollektionsseite Computer 912 / 888 / 896, Handy 952 / 956 / 944. Nur mit dem Ereignis wäre
  das Hauptbild am Handy 200 ms später erschienen; deshalb der Blick vor jedem gezeichneten Bild. Das grösste Element
  bleibt das Hauptbild.
- Tests: `lib/shop/bildwache.test.ts` (33 Prüfungen) und alle übrigen bestanden; `tsc` 0, Lint 0 Fehler; die Wortmarke
  lässt sich auch mit `?neu=2` über `/_next/image` abrufen (lokal und live 200).
- Bau ohne Schalter (19:12): `/de` und `/de/widerruf` 200; `/de/irgendwas`, `/de/logo-white`,
  `/de/produkt/logo-white-hoodie`, `/de/shop-by-country`, `/de/warenkorb`, `/de/kasse`, `/api/shop/warenkorb`,
  `/irgendwas` 404.

**Nach dem Push (Labi: „ja, push und miss live nach“; `66caffe..67b25c9` um 19:15:06, Vercel meldet READY für
`67b25c9`, Deploy `dpl_GYLMKVoPRJ2PBREeW4VmaS2Rrutu`; alles live gemessen, 19:18–20:10):**
- Ausgeliefert: Skript im HTML vor dem ersten Bild (Stelle 4688 gegen 10065), 14 von 14 Bildern der Produktseite mit
  `data-shopbild`, die Regel steht im Stilblatt. `/de`, `/de/shop-by-country`, `/de/logo-white`, `/de/albania`,
  `/de/warenkorb`, `/de/kasse`, `/de/widerruf`: 200.
- **Einzelne Abrufe scheitern: 20 von 20 Fällen gut, Fehlbild gesehen 0 in beiden Browsern.** Zeiten bis das Bild
  steht: WebKit 546 / 1496 / 4529 / 363 / 427 ms, Chrome 973 / 2048 / 5308 / 869 / 769 ms.
- **Alle Bilder scheitern, React gesperrt: 0 abweichende Bildpunkte in 12 von 12 Ansichten.**
- **Alle Bilder scheitern, React läuft, mit Warenkorb und Kasse (vorgespielt): 0 abweichende Bildpunkte in 18 von 18.**
- **Gegenprobe Normalbetrieb: 58 von 58 Prüfungen gut**, kein Bild geladen und unsichtbar; Übersicht mit allen 246
  Kacheln: 256 / 257 / 257 Bilder geladen und sichtbar. Aufnahmen angesehen (Produkt, Übersicht, Länderfenster früh und
  spät, Warenkorb, Kasse).
- **Alle 24 Produkte, 149 Farben, jedes Galeriebild: iPhone-Umgebung 596 von 596, Chrome 596 von 596; gescheiterte
  Abrufe 0, Seitenfehler 0.**
- **Zeit bis zum grössten gezeichneten Bild, live** (Chrome, je neun Läufe, Mitte; mit / nur Ereignis / ohne Bildwache;
  die Reihenfolge der drei Fassungen wechselt je Durchgang): Produktseite Computer 1444 / 1480 / 1452 ms, Handy
  1552 / 1752 / 1604; Kollektionsseite Computer 1448 / 1532 / 1500, Handy 1552 / 1524 / 1496. Unterschied mit gegen
  ohne: −8 / −52 / −52 / +56 ms. Erste Reihe mit fester Reihenfolge (je fünf Läufe): mit 1604 / 1476 / 1476 / 1420,
  ohne 1464 / 1400 / 1396 / 1516 (+140 / +76 / +80 / −96). Einzelne Läufe streuen zwischen 1300 und 1800 ms; **der
  Unterschied liegt live im Rauschen der Leitung**, lokal war keiner messbar. Einzelläufe (Handy, Kollektionsseite, je 15):
  gezeichnet Mitte 1472 (mit) gegen 1440 ms (ohne), längster 1572 gegen 1636; geladen bis gezeichnet Mitte 307 gegen
  286 ms, längste 488 gegen 424; geladen und unsichtbar: 0.
- **Ein Ausreisser, nicht geklärt:** 1 von 198 Seitenaufrufen der Zeitmessung (Handy, `/de/logo-white`, gegen 20:06)
  brauchte 17 720 ms bis zum Hauptbild. In 30 Einzelläufen danach nicht wiederholt; Vercel meldet 19:47–20:12 keine
  Fehler oder Warnungen. In dem Lauf muss auch das „load“ der Seite spät gekommen sein (sonst hätte die Messung vorher
  geendet) — das spricht für Leitung oder Auslieferung, nicht für ein geladenes, verstecktes Bild. Bewiesen ist es nicht.

**Was bleibt, ehrlich:**
- *(Die ersten zwei Punkte sind mit dem Abschnitt darüber überholt, sobald er live ist.)*
- **Ohne JavaScript** greift die Bildwache nicht (Absicht, sonst blieben dort alle Bilder unsichtbar). Scheitert dann
  ein Abruf, zeigt der Browser sein Fehlbild wie auf jeder Seite (gemessen, alle Bilder scheitern, JavaScript aus:
  353 919 abweichende Bildpunkte in 12 Ansichten). Ohne JavaScript lässt sich im Shop ohnehin nichts in den
  Warenkorb legen.
- Bilder ausserhalb des Shops (Startseite: Gesichtsmarke, Trägerbilder, „Warum“) laufen nicht über die Bildwache.
- Ein Bild, das auf einer langsamen Leitung lädt, baut sich nicht mehr von oben nach unten auf, sondern erscheint,
  wenn es ganz da ist.
- Im Entwicklungsbetrieb (`next dev`) nicht angesehen; gemessen ist der Produktionsbau.

**Fallen:**
- Playwright wartet bei `waitForSelector` auf ein *sichtbares* Element. Ein Bild der Bildwache ist erst nach dem Laden
  sichtbar — in Prüfskripten `state: 'attached'` nehmen.
- Ohne JavaScript läuft in der Seite keine Uhr: `setTimeout` in `page.evaluate` und `page.addStyleTag` kommen nie zurück.
- Wer die Zeit mit und ohne Bildwache vergleicht, lässt das Skript im HTML und benennt nur das Merkmal um. Nimmt man
  das Skript heraus, baut React die Seite neu auf, und es sieht nach 40–64 ms Verzug aus, die es nicht gibt.
- Die eingeklappte Länderwand hält 222 Bilder mit `display:none` zurück; der Browser lädt sie mit Absicht nicht.
- Zeiten über das Netz: die Reihenfolge der verglichenen Fassungen je Durchgang wechseln. Mit fester Reihenfolge sah
  die Bildwache live nach +76 bis +140 ms aus, mit wechselnder nach −52 bis +56 ms.

**Ablage (nur lokal, `docs/privat/shop-snippets/logo-bilder-24122026/`):** `fehlbild-pixel.mjs`, `fehlbild-auswerten.py`,
`fehlbild-vorher/`, `fehlbild-nachher-ohne-react/`, `fehlbild-nachher-mit-react/`, `bildwache-normal.mjs`,
`bildwache-normal-lokal/`, `bildwache-fenster.mjs`, `bildwache-zeit.mjs`, `bildwache-zeit-lokal-25122026.txt`,
`fehlbild-nachher-ohne-javascript/`, `rahmen-lokal-6/`, live: `rahmen-live-bildwache/`, `fehlbild-live-ohne-react/`,
`fehlbild-live-mit-react/`, `bildwache-normal-live/`, `alle-produkte-live-bildwache-webkit.json`, `…-chrome.json`,
`bildwache-zeit-live-25122026.txt`, `bildwache-zeit-einzeln.mjs`, `bildwache-zeit-einzeln-live-25122026.txt`; `alle-produkte-lokal-bildwache-webkit.json`, `alle-produkte-lokal-bildwache-chrome.json`.

### Stand 25.12.2026, 16:55 — Nacharbeit nach Labis acht Punkten, live seit 16:30

Labi am 25.12.2026 (nach dem Bericht von 14:40): den leeren Rahmen klären; Pink auf Anthracite wegnehmen, wenn es
zu schwach ist; den fehlenden Satz der Beschreibung berichtigen; alle Grössen der Tabelle sichtbar machen;
Warenkorb und Kasse prüfen; Logo Silver ganz weglassen; die alten Produkte „OneFam White Logo“ wegmachen; die
neuen Adressen an Bing melden.

**Alles ist live:** im Shop geändert und geprüft, an Bing gemeldet, der Code in neun Commits **seit 16:30 gepusht**
(`5bb8f8b..66caffe`, Labi: „ja, push und melde die geänderten Seiten an Bing“) und live nachgemessen — die Werte
stehen unter „Nach dem Push“ am Ende dieses Abschnitts. Wo unten „lokal“ steht, ist der Stand vor dem Push gemeint.

1. **Leerer Rahmen.** Der Befund von 14:17 (Bild 2 mit Breite 0, Leiste in Ordnung) sieht in WebKit aus wie ein
   **gescheiterter** Abruf (Rahmen, Alt-Text, Fragezeichen), nicht wie ein hängender (der zeigt nichts).
   Wiederholen liess er sich nicht: live **14 frische Durchläufe, 336 Bilder, 0 Ausfälle** (14:45–14:47), mit
   gleichzeitigem Chrome-Prüflauf **18 Durchläufe, 432 Bilder, 0 Ausfälle** (14:48–14:50). Was der Server damals
   antwortete, ist nicht nachlesbar: Die Messdaten von Vercel sind für das Werkzeug gesperrt (403).
   **Abhilfe:** `components/shop/ShopBild.tsx` — scheitert ein Abruf, wird das Bild sofort unsichtbar und bis zu
   dreimal neu abgerufen (250 ms, 1 s, 3 s; ab dem dritten Abruf mit `?neu=<n>`). Eingesetzt auf Produktseite,
   Kollektionsseite, Übersicht und Warteliste. **Störfall-Prüfung lokal (`rahmen-probe-lokal.mjs`, 15:59–16:02):
   20 von 20 Fällen gut.** WebKit (iPhone 14): 1 Abbruch → Bild steht nach 299 ms; 2 Abbrüche → 1313 ms; 3 → 4330 ms;
   Antwort 200 ohne Bild → 295 ms; 503 → 295 ms; scheitern alle vier Abrufe, bleibt die Fläche leer — **Fehlbild
   gezeichnet: 0 in allen Fällen.** Chrome: 757 / 1923 / 5020 / 726 / 785 ms, alles geladen und sichtbar; **dort
   kann je gescheitertem Abruf ein einzelnes gezeichnetes Bild lang (1/60 s) das Fehlbild stehen** (Chrome meldet
   den Fehler erst danach). **Am Abend behoben: Abschnitt „Bildwache“ oben.** Farbprüfung lokal nach dem Umbau: 36 von 36 und 24 von 24 Farbansichten wie Soll.
2. **Pink auf Anthracite.** Gemessen (Kontrast Zeichen gegen Stoff, freihängend): Anthracite 2,37–2,42 : 1 — der
   schwächste Wert; Stargazer 2,6, White 2,8, Glazed Green 3,0–3,1, Worker Blue 3,4–3,6, Black 4,3–4,6. Am Hoodie
   ist das Zeichen gross (rund 13 800 Bildpunkte) und gut lesbar, an Sweater und Shirt klein (rund 2 500).
   **Abgeschaltet (15:26, nichts gelöscht): Anthracite bei Logo Pink Sweater (9194, Varianten 9205–9214) und
   Logo Pink Shirt (9265, Varianten 9266–9273)** — 18 Varianten privat, Preise behalten; je vier Bilder aus der
   Galerie genommen (9099–9102, 9180–9183). **Am Hoodie bleibt Anthracite.** Das Shirt begann mit Anthracite: Es
   beginnt jetzt mit **Glazed Green** (Hauptbild 9188, die acht Varianten haben `menu_order -1`). Offene
   Bestellungen mit einer dieser Varianten: keine. **Logo Pink hat damit 16 Farben (6 + 5 + 5), beide neuen
   Linien zusammen 33.** Nachgemessen: Katalog von aussen 12 von 12 wie Soll (15:27:59, vier Sprachen); live 20
   von 20 Seiten zweimal (15:44); im Browser je Sprache **32 von 32 Farbansichten, Start 6 von 6, Kachel 6 von 6,
   96 von 96 Dateien gleich dem Repo, Überbreite 0, CHF 75 / 65 / 40, Fehler 0** (de 15:44–15:47, en/fr/es bis
   15:57); iPhone-Umgebung 16 von 16 Farben, 0 gescheiterte Abrufe. Soll-Liste dafür:
   `soll-logo-pink-25122026.json` (mit `--plan`); `shop_reihenfolge.json` im Material-Ordner nennt Anthracite weiter.
3. **Beschreibung für Suchmaschinen.** Live gemessen an allen 128 öffentlichen Kollektions- und Produktseiten
   (`beschreibung-messen.py`): **auf 53 fehlte der zweite Satz** (de 8, en 9, fr 23, es 13) — nicht nur bei den
   neuen Linien, auch bei Afghanistan, Argentinien, Andorra, Albanien. Ursache: Pflichtteil und beide Sätze
   zusammen über 158 Zeichen. **Neu:** ein kurzer Pflichtteil je Sprache (`shop_seo.kategorie_beschreibung_kurz`,
   `produkt_beschreibung_kurz`), der einspringt, wenn neben dem langen nicht beide Sätze passen
   (`lib/shop/seoTexte.ts`, `mitBeidenSaetzen`). **Lokal nachgemessen: 128 von 128 mit beiden Sätzen, 53 geändert,
   75 unverändert, längste 158 Zeichen.**
4. **Grössentabelle.** Der Shop liefert sie quer (Snippet 61). `lib/shop/masstabelle.ts` dreht sie um: eine Zeile
   je Grösse, vier Spalten; die Zahlen bleiben die des Shops. **Gemessen lokal an Computer 1440, Handy 390,
   iPhone 14 (WebKit) und 360 px, vier Sprachen (16 Ansichten): Tabelle so breit wie das Feld (496 / 358 / 358 /
   328), 11 Zeilen bei Hoodie und Sweater (XXS…5XL), 9 beim Shirt (XXS…3XL), 0 Zellen ausserhalb, Überbreite 0.**
   Rückfall geprüft: Eine quer nachgestellte Tabelle (579 px) verbreitert die Seite nicht, sie lässt sich im
   Textblock schieben (83 / 221 / 221 / 251 px). Test: `lib/shop/masstabelle.test.ts` (14 Prüfungen).
5. **Warenkorb und Kasse (ohne Bestellung, ohne Zahlung).**
   - **Es geht nichts hinein, auch nicht an der Seite vorbei:** `POST /api/shop/warenkorb` (`hinzu`) für sieben
     Varianten (Logo White Hoodie, Logo Pink Shirt und Sweater, eine abgeschaltete Anthracite-Variante, Albania
     Hoodie, Logo Black Hoodie, OneFam Logo Shirt): **7 × 409 `gesperrt`**. Direkt an der Store-Schnittstelle des
     Shops: **6 von 6 abgelehnt** (400 `woocommerce_rest_product_not_purchasable`). Warenkorb danach beide Male leer.
   - **Leerer Zustand live: 24 von 24 Seiten in Ordnung** (Warenkorb und Kasse, vier Sprachen, Computer, Handy,
     iPhone-Umgebung): 200, richtige Sprache, Satz „Dein Warenkorb ist leer“ mit Weg zur Übersicht, Überbreite 0.
   - **Mit Inhalt nur nachgestellt** (`korb-kasse-pruefen.mjs --nachgestellt`, lokal: die Antwort des Warenkorbs
     wird dem Browser vorgespielt, die Kasse ist im Netz gesperrt): 18 von 18 Seiten in Ordnung. Liegt ein nicht
     bestellbares Teil im Warenkorb, steht der Hinweis da und **kein Knopf „Zur Kasse“**; in der Kasse ist
     „Zahlungspflichtig bestellen“ gesperrt. Mit einer offenen Runde (ausgedachte Daten) stehen Vorbestell-Hinweis
     und Knopf da; Summen CHF 155.00 + 9.00 = 164.00 und 75.00 + 9.00 = 84.00 richtig dargestellt.
   - **Nicht prüfbar vor dem Start:** ein echter Warenkorb mit Inhalt, die Versandrechnung des Shops und das
     Zahlungsfenster von zahls.ch. Das geht erst mit einer offenen Runde (ab 04.01.2027) und Labis Testkauf
     (`docs/testkauf-kasse-onefam.md`). `tools/kasse-probe.mjs` legt eine echte Bestellung an — nicht gelaufen.
   - Nebenbei gemessen: Der Inhalt des Warenkorbs steht erst, wenn der Shop geantwortet hat — 0,8 bis 2,1 s.
6. **Logo Silver ist gestrichen** (Labi: „lassen wir komplett weg“). 102 Dateien (4,7 MB) aus
   `public/shop/schwebend/` entfernt (1052 → 950), 51 Namen aus `lib/shop/schwebebilder.ts`, Zählwerte im Test
   nachgezogen (207 Logo-Bilder, 69 Farben, vier Linien). Die Vorlagen liegen weiter im Material-Ordner.
7. **Die drei alten Produkte „OneFam White Logo“ liegen im Papierkorb des Shops** (15:27; 69 Hoodie mit 84
   Varianten, 365 Sweater, 466 Shirt mit 92 Varianten). Sie waren privat und nirgends sichtbar. Ihre Bilder
   bleiben in der Mediathek. Vorher gesichert: `vorher-pink-anthracite-und-alte-produkte-25122026.json` (786 kB,
   Produkte samt Varianten). Stand danach: 24 öffentlich, 21 privat, 3 im Papierkorb. **WordPress leert den
   Papierkorb in der Regel nach 30 Tagen von selbst** — wer sie zurückwill, stellt sie vorher wieder her. Die
   Kategorie 63 `onefam-white-logo` ist leer und bleibt; die Texte `logo_weiss` in Snippet 68 und 70 sind ohne Gegenstück.
8. **Bing:** 32 neue Adressen (8 Kollektions-, 24 Produktadressen von Logo White und Logo Pink) über IndexNow
   gemeldet, **15:57, Antwort 200**. Vorher geprüft: alle 32 in der Live-Sitemap (1136 Adressen), 200, richtige
   Sprache, kanonische Adresse gleich, kein `noindex`. Liste: `bing-gemeldet-25122026.txt`.

**Nach dem Push (16:30) — live nachgemessen, 16:31 bis 16:51**

- Push `5bb8f8b..66caffe` um 16:30:23; Vercel meldet den Deploy `dpl_3QKBUXY6zdNg9qnnfMcq5WsFvDrP` als READY.
- **Beschreibungen: 128 von 128 Seiten mit beiden Sätzen, längste 158 Zeichen.** Gegen die Messung von vorher sind
  59 geändert (de 10, en 11, fr 23, es 15): die 53 berichtigten und sechs Seiten von Logo Pink Sweater und Shirt,
  auf denen aus „6 Farben“ richtig „5 Farben“ wurde.
- **Grössentabelle: 16 von 16 Ansichten wie Soll** (Computer, Handy, iPhone-Umgebung, 360 px; vier Sprachen): vier
  Spalten, 11 bzw. 9 Zeilen, Breite gleich dem Feld (496 / 358 / 358 / 328), keine Zelle ausserhalb. Aufnahmen angesehen.
- **Wiederholung bei gestörtem Abruf, live: 20 von 20 Fällen gut.** WebKit: Bild steht nach 377 / 1378 / 4478 ms
  (ein, zwei, drei Abbrüche), 377 ms (Antwort ohne Bild), 410 ms (503); Fehlbild gezeichnet 0. Chrome: 718 / 2127 /
  5188 / 902 / 826 ms; je gescheitertem Abruf ein Einzelbild lang Fehlbild (am Abend behoben, Abschnitt „Bildwache“ oben). Das Bild mit `?neu=2` antwortet 200.
- **Alle 24 Produkte, 149 Farben, 596 Ansichten je Browser** (`alle-produkte-live.mjs`, Deutsch): jedes Bild geladen
  und sichtbar, nirgends `?neu=`, keine Überbreite, **0 gescheiterte Abrufe, 0 Seitenfehler**. Beim ersten Messen
  593 (WebKit) und 591 (Chrome) von 596: Die acht Abweichungen waren alle das kleine Nahbild der Leiste (kommt
  vom Shop), 120 ms nach dem Hauptbild noch am Laden. Mit Warten wiederholt: **184 von 184 in beiden Browsern**,
  längstes Warten 516 ms (Chrome) und 266 ms (WebKit).
- Alle Shop-Seiten in vier Sprachen gegen den Katalog, zweimal (`alle-seiten.py`): Produktseiten 96 von 96,
  `InStock` 0, Kollektionsseiten 32 von 32, Übersicht 24 von 24 je Sprache. Logo Pink 20 von 20, zweimal.
- Warenkorb und Kasse leer: 24 von 24 Seiten. Grundantworten: `/de` und `/de/widerruf` 200, `/de/irgendwas` 404,
  eine Silber-Datei 404.
- **Bing:** 109 geänderte Adressen gemeldet (alle 96 Produktseiten wegen der Tabelle, dazu 13 Kollektionsseiten
  mit geänderter Beschreibung), **16:46, Antwort 200**. Liste: `bing-gemeldet-nach-push-25122026.txt`.
- Falle: **Ein Prüfskript, das gleich nach dem Hauptbild misst, hält ein noch ladendes Bildchen für ein
  fehlendes.** `alle-produkte-live.mjs` wartet deshalb auf die kleinen Bilder und hält die Wartezeit fest.

**Geprüft vor dem Commit:** `tsc` und Lint ohne Fehler, alle Tests bestanden, Bau mit Schalter 0, Bau ohne Schalter
0 (`/de` und `/de/widerruf` 200; `/de/irgendwas`, `/de/logo-white`, `/de/produkt/logo-white-hoodie`,
`/de/shop-by-country`, `/de/warenkorb`, `/de/kasse`, `/api/shop/warenkorb` 404).

**Fallen dieser Nacharbeit**

- **Englische Seiten haben kein Präfix und kommen ohne das Cookie `NEXT_LOCALE=en` auf Deutsch** (die Erkennung
  nimmt sonst das Land). Wer englische Seiten misst, setzt das Cookie — sonst misst er die deutschen.
- **`motiv` und `fuer` der Länder stehen in `content/laendertexte/`, die der Logo-Linien in `messages/`.** Eine
  Messung gegen die falsche Quelle meldete zuerst 79 statt 53 Seiten.
- **next/image und eigene `onError`-Funktionen:** Ändert sich die Funktion von Zeichnung zu Zeichnung, setzt
  next/image `img.src` neu; in Chrome war das Bild danach geladen, aber unsichtbar. Die Funktionen in `ShopBild`
  bleiben deshalb dieselben (`useCallback` ohne Abhängigkeiten).
- **Das unsichtbare Chrome dieses Macs rechnet sehr langsam:** Der Warenkorb wurde dort erst nach 5,2–6,1 s
  abgerufen (in Labis echtem Chrome nach 1,1 s, in WebKit nach 0,1–0,6 s). Prüfskripte warten auf den Inhalt,
  nicht auf die Uhr — sonst sieht eine gesunde Seite leer aus.
- **Der lokale Bau nimmt den Katalog aus seinem Zwischenspeicher** (`.next/cache/fetch-cache`): Direkt nach dem
  Bauen zeigte Logo Pink Shirt lokal noch Anthracite, nach dem ersten Abruf den neuen Stand. Kein Befund.
- **Das Vorabladen des Hauptbildes steht lokal in der Kopfzeile `Link` der Antwort, live im HTML.** Beides lädt
  vorab; wer nur im HTML sucht, hält es lokal für verloren.

Ablage neu (nur lokal, `docs/privat/shop-snippets/logo-bilder-24122026/`): `rahmen-probe.mjs`, `rahmen-probe-1|2/`,
`rahmen-probe-lokal.mjs`, `rahmen-lokal-1…4/`, `beschreibung-messen.py`, `beschreibungen-vorher-25122026.json`,
`beschreibungen-lokal-nachher-25122026.json`, `tabelle-lokal/`, `tabelle-lokal-2/`, `korb-kasse-pruefen.mjs`,
`korb-kasse-live-leer/`, `korb-kasse-lokal-nachgestellt/`, `soll-logo-pink-25122026.json`,
`live-pink-nach-anthracite-de|en|fr|es/`, `live-pink-nach-anthracite-iphone/`, `bing-gemeldet-25122026.txt`,
`vorher-pink-anthracite-und-alte-produkte-25122026.json`; nach dem Push: `beschreibungen-live-nachher-25122026.json`,
`tabelle-live/`, `rahmen-live-nach-push/`, `alle-produkte-live.mjs`, `alle-produkte-live-webkit|chrome-de[-2].json`,
`korb-kasse-live-leer-nach-push/`, `bing-gemeldet-nach-push-25122026.txt`.

### Stand 25.12.2026, 14:40 — kurz

- **Logo White und Logo Pink sind öffentlich** (Labi am 25.12.2026: „ja, push und mach Logo White und Logo Pink
  öffentlich“). Sechs Produkte, 35 Farben, 140 Bilder, 328 Varianten. **Nicht bestellbar** — die Seite zeigt die
  Warteliste, wie bei allem ausser Albanien.
- Reihenfolge wie geplant: Seite gepusht (`8806414..f56c971`, 13:54), Texte in Snippet 70 und 68 (14:00, 14:01),
  Produkte veröffentlicht (14:02), Cache geleert (14:03), live geprüft (bis 14:36).
- **Jede der 35 Farben live geprüft**, am Computer und am Handy in vier Sprachen (je 70 von 70) und in der
  iPhone-Umgebung. Preise CHF 75 / 65 / 40 und 69,99 € / 59,99 € / 34,95 €.
- **Einmal stimmte etwas nicht:** In der iPhone-Umgebung stand beim ersten Lauf bei Logo White Hoodie in Red
  statt des Mann-Bildes ein leerer Rahmen. Drei Nachmessungen zeigten das Bild; die Ursache ist nicht geklärt
  (Abschnitt „25.12.2026“ unten). *(Nacharbeit vom Nachmittag: oben, Punkt 1.)*
- Die sechs Produkte von Logo Black und OneFam Logo sind unverändert (nachgemessen).

### Stand 24.12.2026, 23:55 — kurz

- **Seite live** seit Push `b5814dd..8806414` (22:11, von Labi freigegeben, mit allen 516 Dateien einschliesslich Logo Silver).
- **Alle sechs bestehenden Logo-Produkte sind im Shop nach Weg A umgestellt** (22:25 bis 23:00): 136 neue Bilder in
  der Mediathek, Galerien und Variantenbilder umgehängt, 178 Varianten von 21 Farben **privat gestellt (nichts
  gelöscht)**, 80 Varianten für 9 neue Farben angelegt. **34 Farben, jede live geprüft.**
- **Logo White und Logo Pink: sechs Produkte als Entwurf angelegt** (23:10 bis 23:22), 140 Bilder, 328 Varianten,
  zwei neue Kategorien. **Von aussen nicht sichtbar** (gemessen). Textvorschlag in vier Sprachen liegt vor.
  **Öffentlich erst nach Labis Ja.** *(Seit 25.12.2026 öffentlich, siehe oben.)*
- **Logo Silver ist nicht angelegt** — wartet auf die Antwort von Druckstoff (Metallic oder mattes Grau). Im Shop
  heisst es «Logo Silver» (Adressen `logo-silver-…`), die Dateien heissen weiter `OneFam_LogoSilber_…`.
- **Abweichung vom ersten Auftrag:** Die Übergabe verlangte einen Halt nach dem Logo-Black-Hoodie („auf Labis Ja
  warten“). Labis spätere Nachricht (22:10) hob das auf: selbst prüfen, dann „ohne auf mich zu warten die übrigen
  fünf“. Ebenso die Grössen der neuen Farben: zuerst wie dieselbe Farbe am selben Teil der Länderlinie, sonst wie
  die übrigen aktiven Farben des Produkts.

### Was noch offen ist

1. ~~Labis Ja zu den Texten und zum Veröffentlichen von Logo White und Logo Pink~~ — **erledigt am 25.12.2026**
   (Abschnitt unten). Die 32 neuen Adressen sind **seit 25.12.2026, 15:57 an Bing gemeldet** (Antwort 200).
2. ~~Drei alte private Produkte „OneFam White Logo“~~ — **seit 25.12.2026, 15:27 im Papierkorb des Shops**
   (`onefam-white-logo-hoodie` 69, `-sweater` 365, `-shirt` 466; Labi: „würde ich wegmachen“). Die Kategorie 63
   `onefam-white-logo` ist leer; die Texte `logo_weiss` in Snippet 68 und 70 sind ohne Gegenstück.
3. ~~Logo Silver~~ — **gestrichen** (Labi, 25.12.2026). Die 51 Bilder sind aus dem Repo entfernt.
4. Warenkorb und Kasse sind **am 25.12.2026 geprüft, so weit es ohne Bestellung geht** (oben, Punkt 5). **Weiter
   nicht geprüft:** ein echter Warenkorb mit Inhalt samt Versand und Zahlung (erst ab 04.01.2027, mit Labis
   Testkauf) und ein echtes iPhone (nur die iPhone-Umgebung mit WebKit).
5. Aufräumen ohne Eile: die sechs alten Logo-Einträge in `lib/shop/kachelbilder.ts` (Zeilen 44–49) sind nur noch
   Rückfall, seit alle sechs Produkte neue Bilder haben. Die zwei Einträge in `LOGO_BALD` (`lib/shop/laender.ts`)
   bleiben mit Absicht: Stellt jemand die Produkte wieder auf privat, steht dort von selbst wieder „Bald verfügbar“.
6. ~~Grössentabelle am Computer~~ — bei Hoodie und Sweater (zehn Grössen) stand die Spalte 5XL ausserhalb des
   Kastens (Feld 496 px, Inhalt 532 px). **Am 25.12.2026 behoben** (oben, Punkt 4), live seit 16:30.
7. ~~Pink auf Anthracite~~ — bei Shirt und Sweater **am 25.12.2026 abgeschaltet** (oben, Punkt 2). Am Hoodie
   bleibt die Farbe; will Labi sie auch dort nicht, sind es zehn Varianten und vier Bilder.

### 25.12.2026: Logo White und Logo Pink öffentlich gemacht

**1. Seite.** Der vorbereitete Patch ist angewendet: `5a37695` (Warteliste je Linie; die Kachel „Bald verfügbar“
fällt weg, sobald die Linie im Katalog steht), `b51b665`, `5df26fe`, `66e9a51`, `f56c971` (`shop_kategorien`
für `logo-white` und `logo-pink`, ein Commit je Sprache), dazu `d7efce8` (Stand). Vor dem Push: Typen sauber,
Lint 0 Fehler, Tests `waehrung`, `vorbestellung`, `schwebebilder`, `farbbilder` bestanden. **Bau ohne Schalter:**
`/de` 200, `/de/widerruf` 200, `/de/irgendwas` 404, alle Shop-Seiten 404. **Bau mit Schalter gegen den echten
Shop** (Entwürfe noch nicht öffentlich): Übersicht lokal gleich live in de, fr, es; `/de/logo-white` 404.
Push `8806414..f56c971` um 13:54:12; Deploy für `f56c971` laut Vercel „READY“. Live vor dem Veröffentlichen
(13:56:26 bis 13:57:46): 72 von 72 Produktseiten und 24 von 24 Kollektionsseiten wie zuvor, Übersicht 18 von 18,
beide Kacheln „Bald verfügbar“ noch da.

**2. Texte im Shop** (nur Einfügungen, über die REST-Schnittstelle mit vollständigem Objekt, danach nachgelesen:
aktiv, kein `code_error`, Prüfsumme gleich der lokal gebauten Datei):

| Snippet | geschrieben | Zeichen | Zeilen dazu | SHA-256 vorher → nachher |
|---|---|---|---|---|
| 70 Kategorietexte | 14:00:40 | 20 852 → 23 279 | 11 | `fbb5ca70438f68cc` → `ce31074edbf38d4c` |
| 68 Produkttexte je Motiv | 14:01:00 | 71 969 → 78 171 | 76 | `28c0d30dafe81cf8` → `a44ed81e1f45410e` |

Neu sind die Schlüssel `logo_white` und `logo_pink` in vier Sprachen und die Zuordnung `'logo-white'` und
`'logo-pink'` in `onefam_motiv_key` (68) und `onefam_kat_key` (70). **Abweichung vom Plan vom 24.12.:** Dort stand
`'logo-white' => 'logo_weiss'`. Der alte Text unter `logo_weiss` („OneFam White Logo …“) ist nicht der freigegebene;
deshalb ein eigener Schlüssel, `logo_weiss` bleibt unberührt für die drei alten privaten Produkte. Lokal gibt es
kein PHP: `snippets-bauen-25122026.py` baut die neue Fassung und prüft selbst, dass nichts wegfällt und Klammern
und Zeichenketten aufgehen (68: 586 → 646 Zeichenketten, 70: 183 → 203); im wp-admin wurde dieselbe Einfügung auf
den Live-Code angewendet und per Prüfsumme gegen die lokale Datei gehalten. Sicherung vorher:
`snippets-68-70-114-vor-25122026.json`. Nach dem Schreiben: Katalog der sechs bestehenden Produkte in vier
Sprachen „alle wie Soll“ (14:01), Kollektionstext von `logo-black` unverändert.

**3. Veröffentlicht** um 14:02:11 bis 14:02:19: 8903, 8964, 9051, 9103, 9194, 9265 von `draft` auf `publish`.
WP Super Cache geleert um 14:03:43 (Knopf „Cache leeren“ der Admin-Leiste, 200). Alte Produktseiten je einmal mit
`?of_alt=1` abgerufen (200); `og-jpg/8840`, `8864`, `8888`, `9030`, `9095`, `9180-825-f1.jpg` antworten 200
`image/jpeg`.

**Gemessen (alles am 25.12.2026):**

- **Katalog des Shops, vier Sprachen** (14:02:47 bis 14:03:16, `katalog-neue-linien-pruefen.py`): 24 von 24
  Produktantworten und 8 von 8 Kollektionsantworten wie Soll. Bilder 24 / 24 / 20 / 24 / 24 / 24 in der Reihenfolge
  des Shops, Farben 6 / 6 / 5 / 6 / 6 / 6, Grössen 10 / 10 / 8 / 10 / 10 / 8, Varianten 60 / 60 / 40 / 60 / 60 / 48,
  Preise 75 und 69.99, 65 und 59.99, 40 und 34.95, Variantenbild = das freihängende Teil; Erzähltext, Schlusssatz
  und Kollektionstext wortgleich mit dem freigegebenen Text. Übersicht: 24 Produkte, 8 Kollektionen.
- **wp-admin, `wc/v3`** (14:04:27): 328 von 328 Varianten `publish`, CHF 75 / 65 / 40, EUR-Festpreis 69.99 / 59.99 /
  34.95 auf jeder Variante, kein Angebotspreis, **`purchasable false` bei allen 328**. Um 14:24: 24 Produkte
  öffentlich, 0 Entwürfe, 24 privat; die drei alten „OneFam White Logo“ unberührt (zuletzt geändert 05.12., 15.10.,
  06.12.); Snippet 68, 70, 114, 118, 119 aktiv, 94 inaktiv; eine Bestellung im ganzen Shop, wie zuvor.
- **Store-Schnittstelle von aussen** (14:04:46): 24 Produkte, **alle `is_purchasable false`**; die Varianten 8904,
  9053, 9266 ebenso. Alte Shop-Produktseite ausgeloggt: 302 nach `onefam.ch/shop-by-country`.
- **onefam.ch braucht nach dem Veröffentlichen etwa fünf Minuten:** Produktseiten 200 sofort (14:03:56);
  Kollektionsseiten und Übersicht zeigten bis 14:06:22 den alten Stand (404), **ab 14:06:59 alle acht
  Kollektionsseiten 200** und die Übersicht in vier Sprachen mit beiden Linien. Sitemap um 14:11:46: 1104 → 1136
  Adressen, 32 neue.
- **Alle Seiten von aussen** (`alle-seiten.py`, 14:07:20 bis 14:08:49): erster und zweiter Abruf 96 von 96
  Produktseiten wie der Katalog, Status 200: 96, `InStock` 0; 32 von 32 Kollektionsseiten; Übersicht 200 in vier
  Sprachen, 24 von 24 Hauptbilder; keine Kachel „Bald verfügbar“ mehr, vier Linien verlinkt.
- **Titel, Beschreibung, Produktdaten** (14:05:19, 24 Seiten): 200, kanonische Adresse richtig, `hreflang` 5,
  Verfügbarkeit nur `OutOfStock`, Warteliste da, Vorschaubild `og-jpg/<id>-825-f1.jpg`. **Der zweite Satz der
  Beschreibung fehlt** auf den sechs französischen Produktseiten (92 bis 96 Zeichen) und auf der Kollektionsseite
  von Logo White französisch (92) und spanisch (103) — die bestehende Längenregel in `lib/shop/seoTexte.ts` lässt
  ihn weg, wenn er nicht passt. Die Sätze selbst sind vollständig.
- **Texte auf den Seiten** (14:10:30): 8 Kollektionsseiten und 24 Produktseiten tragen alle Absätze und den
  Schlusssatz; kein Druckverfahren genannt. **Zwei meiner Suchmuster trafen dabei daneben, nicht die Seite:** Die
  Übersicht zeigt von jeder Linie nur den Namen (auch bei Logo Black), und englisch heisst die Stoffangabe „gsm“.
- **EUR-Anzeige** (lokaler Bau gegen den echten Shop, nachgestelltes deutsches Gerät, 14:09:30,
  `eur-anzeige-lokal-DE-neue-linien.json`): „69,99 €“ / „59,99 €“ / „34,95 €“, je „zzgl. Versand“, alle sechs.
- **Im Browser, live** (`pruefung-logo.mjs`, Computer 1440 und Handy 390, jede Farbe gewählt, jedes der vier Bilder
  angeklickt; `neu-live-lauf.txt`): **de 70 von 70 Farbansichten** (35 Farben × zwei Geräte; 14:09:04 bis 14:16:01),
  **en 70 von 70** (bis 14:22:41), **fr 70 von 70** (bis 14:29:27), **es 70 von 70** (bis 14:36:27). Je Sprache:
  Start 12 von 12, Kollektionskachel 12 von 12, 210 von 210 freistehende Dateien gleich dem Repo, Überbreite 0 bei
  360 und 430, CHF 75.00 / 65.00 / 40.00, Fehler 0.
- **Selbst angesehen:** alle zwölf Bögen (sechs Produkte, Computer und Handy), zwei iPhone-Bögen und ganze Seiten
  von Übersicht, beiden Kollektionen und einer Produktseite (`live-neu-de/`, `live-neu-iphone/`,
  `live-neu-ganze-seiten/`): je Farbe Modell, Modell, Nahbild, freihängend; Texte und Warteliste stehen.
- **iPhone-Umgebung** (iPhone 14, WebKit 27.2, 390×664@3, `iphone-logo.mjs`): **erster Lauf 34 von 35**
  (14:16:49 bis 14:19:11) — bei **Logo White Hoodie, Red, Bild 2 (Mann)** stand ein leerer Rahmen mit dem Alt-Text
  (`naturalWidth 0`). Die Datei antwortet live mit 200, 107 038 Bytes, Prüfsumme gleich dem Repo. Nachgemessen:
  dieses Produkt zweimal **6 von 6** (14:19:21, 14:19:43), alle sechs Produkte noch einmal mit Netzprotokoll
  **35 von 35**, gescheiterte Abrufe 0 (14:21:11 bis 14:23:20). **Nicht wieder aufgetreten, Ursache nicht geklärt;**
  beim ersten Lauf luden drei Browser gleichzeitig von derselben Leitung. Das Skript schreibt seither jeden
  gescheiterten Abruf mit.

**Abgelegt** (nur lokal, `docs/privat/shop-snippets/logo-bilder-24122026/`): `snippets-68-70-114-vor-25122026.json`,
`snippet-68-vor-…` und `-neu-25122026.php`, `snippet-70-vor-…` und `-neu-25122026.php`, `snippets-bauen-25122026.py`,
`auftrag-snippets-25122026.json`, `katalog-neue-linien-pruefen.py`, `katalog-neue-linien/`, `live-nach-push-2/`,
`live-nach-veroeffentlichen/`, `live-neu-de|en|fr|es/`, `live-neu-iphone/`, `-iphone-nach1/`, `-nach2/`, `-iphone-2/`,
`live-neu-ganze-seiten/`, `neu-live-lauf.txt`, `eur-anzeige-lokal-DE-neue-linien.json`.

**Rückgängig:** die sechs Produkte im wp-admin auf „Entwurf“ oder „privat“ stellen, WP Super Cache leeren. Nach
etwa fünf Minuten zeigt die Übersicht wieder die zwei Kacheln „Bald verfügbar“. Die Einträge in Snippet 68 und 70
stören nicht und können bleiben.

**Fallen dieses Tages:**
- **Ob ein Deploy live ist, sagt die Seite nicht:** Die Kennung des Baus steht nicht im HTML, und die Dateinamen
  der Skripte ändern sich nur, wenn sich ihr Inhalt ändert. Verlässlich ist das Vercel-Werkzeug
  (`list_deployments`, Commit und Zustand).
- **Eine neue Kollektion ist auf onefam.ch erst nach zwei Runden des Zwischenspeichers da** (`revalidate: 300` für
  Seite und Katalogabruf): der erste Abruf rechnet noch mit dem alten Katalog. Fünf Minuten warten, nicht suchen.
- **Der Schlüssel `logo_weiss` ist nicht Logo White.** Wer die Texte von Logo White ändert, ändert `logo_white`.

### Im Shop gemacht (24.12.2026)

**Vor dem ersten Eingriff (22:23):** Vorher-Stand der sechs Produkte aus dem wp-admin gesichert
(`vorher-sechs-produkte.json`: Produkte, alle 488 Varianten mit `context=edit`, Galerien, Attribute).
**Offene Bestellungen:** im ganzen Shop eine einzige (Status `processing`, aus dem Juli 2026; Nummer nur lokal in
`vorher-sechs-produkte.json`) — **kein Logo-Produkt, keine der 488 Logo-Varianten.** Abgeschaltet wurde also nichts, an dem eine Bestellung hängt.

Snippet 94 („OneFam TEMP volle Bildaufloesung (4K-Upload)“) war beim Hochladen an: 22:24:55 bis 22:29:23,
22:43:29 bis 23:20:56. **Jetzt aus** (nachgelesen: inaktiv, 59 Zeichen, SHA-256 beginnt `f4cd57dd56db`).

| Produkt | ID | neue Bilder (Mediathek-IDs) | Galerie | Varianten: Bild umgehängt | privat gestellt | neu angelegt (IDs) | danach |
|---|---|---|---|---|---|---|---|
| logo-black-hoodie | 758 | 8624–8647 | 24 | 44 | 40 (Cool Heather Grey, Latte, Lavender, Purple Love, Viva Yellow) | 10 Heather Grey (8648–8657) | 94 Varianten, 54 öffentlich, 6 Farben |
| logo-black-sweater | 849 | 8658–8681 | 24 | 36 | 34 (Anthracite 10, Off White 8, Lavender 8, Cool Heather Grey 8) | 18: Green Bay 8, Heather Grey 10 (8695–8712) | 88, 54 öffentlich, 6 Farben |
| logo-black-shirt | 928 | 8682–8694, 8713–8715 | 16 | 18 (davon 2 schon private White) | 8 (Anthracite; 2 weitere waren schon privat) | 16: Green Bay 8, Heather Grey 8 (8728–8743) | 78 (32 öffentlich, 46 privat), 4 Farben |
| onefam-logo-hoodie | 263 | 8716–8727, 8744–8755 | 24 | 50 | 44 (Worker Blue, Red, Green Bay, Cotton Pink, Cool Heather Grey) | 10 Heather Grey (8764–8773) | 104, 60 öffentlich, 6 Farben |
| onefam-logo-sweater | 568 | 8756–8763, 8774–8789 | 24 | 50 | 44 (dieselben fünf Farben) | 10 Heather Grey (8808–8817) | 104, 60 öffentlich, 6 Farben |
| onefam-logo-shirt | 665 | 8790–8807, 8818–8823 | 24 | 40 (davon 8 schon private) | 8 (Worker Blue) | 16: Glazed Green 8824–8831, Heather Grey 8832–8839 | 100 (48 öffentlich, 52 privat), 6 Farben |

Zeiten: Logo-Black-Hoodie Bilder 22:25 bis 22:29, umgestellt gegen 22:31, von aussen geprüft 22:32, im Browser
22:37 (Computer, Handy, iPhone-Umgebung); Sweater 22:49:30–22:49:35; Shirt 22:51:11–22:51:15; OneFam-Logo-Hoodie
22:53:33–22:53:38; -Sweater 22:57:06–22:57:11; -Shirt etwa 22:59:04. Hochladen der 112 Bilder für die fünf: 112 von
112, Fehler 0, 770 s. Neue Varianten: `status publish`, Preis wie das Produkt, EUR-Festpreis in
`_regular_price_wmcp`, Bestand 10000 mit Lagerverwaltung, Bild = das freihängende Teil der Farbe. Die alte
Produktseite je einmal mit `?of_alt=1` abgerufen (200), damit das `og-jpg` entsteht: 8658, 8682, 8716, 8756, 8790 je
200 `image/jpeg`.

### Gemessen nach dem Umstellen (24.12.2026)

- **Nach dem Push, vor dem Shop** (22:17): 72 von 72 Produktseiten und 24 von 24 Kollektionsseiten wie
  zuvor, 1052 Dateien in `/shop/schwebend/` gleich dem Repo. Der Push allein änderte nichts Sichtbares.
- **Mediathek, je Produkt** (`mediathek-pruefen.py`): 24 / 24 / 16 / 24 / 24 / 24 Bilder wie Soll — md5 gleich der
  Liste, Name ohne angehängten Zähler, Titel, Alt-Text, 19 oder 20 Zwischengrössen, kaputte 0.
  `stamm-pruefen.test.ts`: 18 von 18 Namen an 378 von 378 Adressen (Logo-Black-Shirt 12 von 12 an 252 von 252);
  die Adressen der Nahbilder bleiben unverändert (sie sollen rechteckig bleiben).
- **wp-admin, Nachher gegen Vorher** (`nachher-zwoelf-produkte.json`, 3 773 832 Bytes, 23:23): an bestehenden
  Varianten nur `image` (238) und `status publish → private` (178) geändert; 80 neue; **0 gelöschte**; kein anderes
  Feld. An den Produkten nur Galerie und Farb-Eigenschaft; Namen, Texte, Grössen-Eigenschaft gleich. **66 von 66
  alten Bildern liegen weiter in der Mediathek.** Mediathek gesamt 1669 Dateien; 276 heissen `OneFam_Logo…`
  (24 + 112 + 140), keine doppelten. Shop: 48 Produkte (18 öffentlich, 24 privat, 6 Entwurf).
- **Preise im wp-admin (`wc/v3`, `context=edit`):** jede Variante der sechs Produkte, alte wie neue: Hoodie
  75 / 69.99, Sweater 65 / 59.99, Shirt 40 / 34.95. Kein 82,50 / 71,50 / 44,00.
- **Katalog, vier Sprachen** (`katalog-nachher-pruefen.py`): alle sechs wie Soll. Farben in der Reihenfolge des
  Shops: logo-black-hoodie Cotton Pink, Green Bay, Red, Aloe, White, Heather Grey (54 Varianten);
  logo-black-sweater Aloe, Cotton Pink, Red, White, Green Bay, Heather Grey (54); logo-black-shirt Aloe, White,
  Green Bay, Heather Grey (32); onefam-logo-hoodie Black, Anthracite, Glazed Green, Stargazer, White, Heather Grey
  (60, davon 1 nicht lieferbar — alter Bestand); onefam-logo-sweater dieselben (60, 4 nicht lieferbar);
  onefam-logo-shirt Anthracite, Black, Stargazer, White, Glazed Green, Heather Grey (48).
- **onefam.ch von aussen** (`alle-seiten.py`, 23:01:44 bis 23:03:14): erster Abruf 67 von 72 Produktseiten (fünf
  englische noch aus dem Zwischenspeicher), **zweiter Abruf 72 von 72**; Status 200: 72; `InStock` 0; neue
  Logo-Bilder je Produkt 24 / 24 / 16 / 24 / 24 / 24; Kollektionsseiten erster Abruf 22, **zweiter 24 von 24**;
  Übersicht 200 in vier Sprachen, neue Hauptbilder 18 von 18.
- **EUR-Anzeige** (lokaler Bau gegen den echten Shop, nachgestelltes deutsches Gerät, 23:08,
  `eur-anzeige-lokal-DE.json`): alle sechs Produkte „69,99 €“ / „59,99 €“ / „34,95 €“ je „zzgl. Versand“;
  Übersicht und Kollektionsseite in EUR.
- **Schlussprüfung im Browser, live** (`pruefung-logo.mjs`, Chrome ohne Fenster, Zeitzone Zürich, Computer 1440 und
  Handy 390, jede Farbe gewählt, jedes der vier Bilder angeklickt): **de 68 von 68 Farbansichten wie Soll**
  (34 Farben × zwei Geräte; 23:22:48 bis 23:29:29), Start 12 von 12, Kollektionskachel 12 von 12, 204 von 204
  freistehende Dateien gleich dem Repo, Überbreite 0 bei 360 und 430 px auf allen zwölf Seiten, CHF 75.00 / 65.00 /
  40.00, Fehler 0. **en, fr, es je 68 von 68**, sonst dieselben Zahlen (bis 23:47:48). **iPhone-Umgebung** (iPhone 14,
  WebKit 27.2, 390 × 664 @3; 23:47:48 bis 23:49:53): 34 von 34 Farben, Start 6 von 6, Kollektionskachel 6 von 6,
  Bildbreite am Schirm 358 px, dieselben Preise, Fehler 0; zwei der sechs Bögen angesehen.
  Die Farbwahl zeigt je Produkt genau die aktiven Farben, keine abgeschaltete. **Alle zwölf Bögen selbst angesehen**
  (sechs Produkte × Computer und Handy, `live-schluss-de/kompakt_<geraet>_<slug>.jpg`): je Farbe zwei Modellbilder,
  Nahbild, freihängend, schwebend auf Schwarz; kein heller Kasten ausser beim Nahbild (so gewollt).

### Logo White und Logo Pink als Entwurf

Bilder: 140 von 140 hochgeladen (23:01:16 bis 23:20:35), von aussen geprüft: 24 / 24 / 20 / 24 / 24 / 24 wie Soll,
`stamm()` 18 von 18 (Logo-White-Shirt 15 von 15). Kategorien neu: **66 `logo-white` „Logo White“, 67 `logo-pink`
„Logo Pink“.** Produkte: Status `draft`, Beschreibung leer, Varianten `publish` mit Bestand 10000, Variantenbild =
freihängend, Galerie in der Reihenfolge der Liste.

| Entwurf | ID | Bilder (Mediathek-IDs) | Varianten (IDs) | Farben | Grössen | CHF / EUR |
|---|---|---|---|---|---|---|
| logo-white-hoodie | 8903 | 8840–8863 | 60 (8904–8963) | Red, Anthracite, Black, Glazed Green, Stargazer, Worker Blue | XXS–5XL | 75 / 69.99 |
| logo-white-sweater | 8964 | 8864–8887 | 60 (8965–9024) | Worker Blue, Anthracite, Black, Glazed Green, Red, Stargazer | 2XS–5XL | 65 / 59.99 |
| logo-white-shirt | 9051 | 8888–8902, 9025–9029 | 40 (9053–9092) | Black, Anthracite, Glazed Green, Stargazer, Worker Blue | 2XS–3XL | 40 / 34.95 |
| logo-pink-hoodie | 9103 | 9030–9050, 9052, 9093, 9094 | 60 (zwischen 9104 und 9164) | Black, Anthracite, Glazed Green, Stargazer, White, Worker Blue | XXS–5XL | 75 / 69.99 |
| logo-pink-sweater | 9194 | 9095–9102, 9117, 9165–9179 | 60 (zwischen 9195 und 9255) | White, Anthracite, Black, Glazed Green, Stargazer, Worker Blue | 2XS–5XL | 65 / 59.99 |
| logo-pink-shirt | 9265 | 9180–9193, 9241, 9256–9264 | 48 (9266–9313) | Anthracite, Black, Glazed Green, Stargazer, White, Worker Blue | 2XS–3XL | 40 / 34.95 |

**Nicht öffentlich, ohne Anmeldung gemessen** (`entwurf-oeffentlich-pruefen.sh`, 23:24 und nochmals 23:51; im wp-admin
um 23:41 nachgelesen: sechs Entwürfe, 18 öffentliche Produkte, 48 im Ganzen): Katalog je Produkt 404; Store-API
leere Liste; Shop-Seite und Shop-Kategorie 302 auf onefam.ch/shop-by-country; onefam.ch `/de|fr|es/produkt/<slug>`
404, `/de|fr|es/logo-white|logo-pink` 404, englisch 307 und dann 404; Katalog-Übersicht weiter 18 Produkte und 6
Kollektionen; Sitemaps 0 Treffer; die Übersicht auf onefam.ch zeigt weiter die zwei Kacheln „Bald verfügbar“.
(Der Katalog antwortet auf `kategorie/logo-white` mit 200 und leerer Liste — wie für jede leere Kategorie.)

**Textvorschlag in vier Sprachen** (nur lokal, wartet auf Labis Ja):
`docs/privat/shop-snippets/logo-bilder-24122026/textvorschlag-logo-white-logo-pink.md` (zum Lesen) und
`textvorschlag.json` (dieselben Texte für die Vorschau). Je Linie Kachelzeilen (Motiv, Für wen), Kollektionstext,
Erzähltext mit Schlusssatz. Logo White baut auf dem vorhandenen Text `logo_weiss` auf; Logo Pink ist neu. Das Pink
in den Bildern (etwa `#E45A8C`) ist heller als das Marken-Pink `#EB356A`; der Text sagt deshalb „eine Farbe aus dem
OneFam Logo“, nicht „das Pink des Logos“. Kein Druckverfahren, kein Preis, kein „kaufen“.

**Lokale Vorschau** (23:28 bis 23:35; am Shop und an der Live-Seite nichts geändert): Die Katalogantworten für die
sechs Entwürfe wurden lokal aus dem echten wp-admin-Stand und dem Textvorschlag gebaut (`vorschau-neu-bauen.py`,
`fetch-ersatz-neu.cjs`), die Seite mit dem Patch gebaut und auf Port 3001 gestartet. Ergebnis
(`vorschau-lokal-neue-linien/`): **70 von 70 Farbansichten wie Soll** (35 Farben × Computer und Handy), Start 12 von
12, Kollektionskachel 12 von 12, 210 von 210 freistehende Dateien gleich dem Repo, Überbreite 0 bei 360 und 430,
CHF 75.00 / 65.00 / 40.00, Fehler 0, `InStock` 0. Die Übersicht zeigt vier Linien (Logo Black, OneFam Logo, Logo
White, Logo Pink), die Kacheln „Bald verfügbar“ fallen weg; Produktseiten zeigen die Warteliste („Zurzeit nicht
bestellbar“). Alle sechs Bögen am Computer selbst angesehen, dazu ganze Seiten (`ganze-seiten/`: Produktseite,
Kollektionsseite, Übersicht, Computer und Handy). Aufgefallen: Pink auf Anthracite ist beim Shirt (kleines Logo)
schwach zu sehen. **Nach der Vorschau `.next/cache/fetch-cache` löschen und neu bauen** — sonst trägt ein
späterer lokaler Start die nachgebauten Antworten weiter.

### Fallen dieser Sitzung

- **„Nicht angemeldet“ kann eine Fehlmeldung sein.** Eine erste Abfrage meldete das, Labi war angemeldet. Seite
  neu laden und nochmals prüfen, bevor man ihn fragt.
- **`POST /wp/v2/media` meldet manchmal `fetch_error`, obwohl das Bild angelegt ist** (Bilder 15 und 17 der neuen
  Linien) — und einmal war es wirklich nicht angelegt (Bild 64). Regel, die trug: 8 s warten, nach dem Dateinamen
  suchen; bei 0 Treffern 30 s warten und nochmals suchen; erst dann neu hochladen, höchstens drei Versuche. Ohne
  die Suche entstehen Doppel mit angehängtem Zähler. Vermutung (nicht bewiesen): Der Server lässt Anfragen fallen,
  wenn gleichzeitig von aussen viele Seiten geprüft werden.
- **Auch das Nachlesen kann scheitern, obwohl alles geschrieben ist** (onefam-logo-shirt: „JavaScript execution
  error“, alle Schreibschritte waren durch). Erst lesen, dann entscheiden — nie blind wiederholen, sonst entstehen
  doppelte Varianten.
- **Die IDs neuer Bilder sind nicht fortlaufend**, sobald dazwischen Varianten oder Produkte angelegt werden.
  Immer die echte ID-Liste aus der Antwort nehmen, nie „erste ID + n“.
- **`variations/batch` nimmt höchstens 100 Einträge** — in Blöcken zu höchstens 90 arbeiten.
- **Hoodie-Varianten heissen `XXS`, Sweater und Shirt `2XS`.** Neue Varianten in der Schreibweise des Produkts.
- **`pruefung-logo.mjs` nur mit `--nur <slug,…>` starten.** Ohne nimmt es alle 15 Produkte der Liste, auch die,
  die es öffentlich nicht gibt, und bleibt dort stehen (ein Lauf hing so 18 Minuten).
- **Ein automatischer Download je Tab** — für eine zweite Sicherungsdatei einen frischen Tab öffnen.
- **`verdrahten-bauen.py`** führt schon private Varianten einer Abschaltfarbe jetzt als „unberührt“ (vorher Abbruch).

Ablage neu (nur lokal, `docs/privat/shop-snippets/logo-bilder-24122026/`): `vorher-sechs-produkte.json`,
`nachher-zwoelf-produkte.json`, `plan.json`, je Produkt `ids-`, `hochgeladen-`, `adressen-`, `verdrahten-` bzw.
`neu-<slug>.json` und `auftrag-<slug>.js.txt`; `katalog-nachher/`, `live-nach-push/`, `live-nach-sechs/`,
`live-schluss-de|en|fr|es/`, `live-schluss-iphone/`, `vorschau-lokal-neue-linien/`, `website-neue-linien.patch`,
`textvorschlag-logo-white-logo-pink.md`, `textvorschlag.json`; Skripte `nach-hochladen.sh`, `neu-pruefen.sh`,
`neue-produkte-bauen.py`, `katalog-nachher-pruefen.py`, `entwurf-oeffentlich-pruefen.sh`, `vorschau-neu-bauen.py`,
`fetch-ersatz-neu.cjs`, `ganze-seiten.mjs`.

---

*Darunter der Stand von 22:00, vor dem Push — als Herleitung belassen.*


**Auftrag (Labi, 24.12.2026):** die neuen Bilder der Logo-Linie in Shop und Seite einbauen, schwebend auf Schwarz,
auf demselben Weg wie die Hoodie-Bilder vom 23.12. (Abschnitt darunter). Zuerst die Seite, **vor jedem Push
fragen**; erst wenn sie live ist, im Shop hochladen und umhängen; **zuerst nur der Logo-Black-Hoodie, am Computer
und am Handy zeigen, auf Labis Ja warten**, dann die übrigen fünf. Alte Bilder nur aus der Galerie nehmen, nicht
löschen. Preise, Texte und Grössen bleiben. Neue Produkte höchstens als Entwurf. Am Schluss jede Farbe live prüfen.
Material und verbindliche Liste: `~/Projekte/onefam-material/mockups/schwebend-logo-24122026/`
(`UEBERGABE-web.md`, `shop_reihenfolge.json`: 344 Bilder, 15 Produkte, 86 Farben).

### Entscheide (Labi, 24.12.2026, 21:47)

1. **Farblisten: Weg A — der Shop folgt den neuen Bildern.** Bei den sechs bestehenden Logo-Produkten werden die
   21 Shop-Farben ohne neues Bild **abgeschaltet (privat, nicht gelöscht)** und die 9 neuen Farben als Varianten
   angelegt, mit CHF-Preis und EUR-Festpreis. Jede Farbe hat dann vier neue Bilder.
2. **Neue Linien: Logo White und Logo Pink als Entwurf**, erst wenn die sechs bestehenden fertig sind (sechs
   Entwürfe, nicht öffentlich; Texte und Grössen als Vorschlag von Logo Black). **Logo Silver wartet** (Dateien: `LogoSilber`), bis
   Druckstoff sagt, ob Metallic oder mattes Grau gedruckt wird.

Was Weg A je Produkt heisst (Katalog vom 24.12.2026, 21:46):

| Produkt | ID | bleibt (neue Bilder) | wird abgeschaltet | kommt neu | Hauptbild |
|---|---|---|---|---|---|
| logo-black-hoodie | 758 | Cotton Pink, Aloe, Green Bay, Red, White | Cool Heather Grey, Latte, Lavender, Purple Love, Viva Yellow (40 Varianten) | Heather Grey | Cotton Pink, Frau |
| logo-black-sweater | 849 | Aloe, Cotton Pink, Red, White | Anthracite, Cool Heather Grey, Lavender, Off White (34) | Green Bay, Heather Grey | Aloe, Mann |
| logo-black-shirt | 928 | White, Aloe | Anthracite (8) | Green Bay, Heather Grey | White, Frau |
| onefam-logo-hoodie | 263 | Black, Anthracite, Glazed Green, Stargazer, White | Cool Heather Grey, Cotton Pink, Green Bay, Red, Worker Blue (44) | Heather Grey | Black, Mann |
| onefam-logo-sweater | 568 | Stargazer, Anthracite, Black, Glazed Green, White | Cool Heather Grey, Cotton Pink, Green Bay, Red, Worker Blue (44) | Heather Grey | Stargazer, Frau |
| onefam-logo-shirt | 665 | White, Anthracite, Black, Stargazer | Worker Blue (8) | Glazed Green, Heather Grey | White, Mann |

Zusammen: 25 Farben bleiben, 21 Farben mit 178 Varianten werden privat, 9 Farben kommen dazu — danach 34 Farben.
**Offen beim Anlegen:** welche Grössen eine neue Farbe bekommt. Geplant: dieselben wie dieselbe Farbe am selben
Teil der Länderlinie (dort stehen Heather Grey, Green Bay und Glazed Green schon); vor dem Anlegen nachsehen.

### Reihenfolge

1. ~~Seite lokal umbauen, Tests, Bau, Vergleich mit live, lokale Vorschau.~~ erledigt 22:00
2. ~~Labi fragen, dann pushen. Danach live prüfen, dass sich nichts sichtbar geändert hat.~~ erledigt 22:11 und 22:17
3. ~~Vorher-Stand der sechs Produkte im wp-admin sichern (Galerie, Variantenbilder, Preise, Varianten, Attribute).~~ erledigt
4. Nur `logo-black-hoodie`: 24 Bilder in die Mediathek, echte Adressen gegen `stamm()` prüfen, Farben nach Weg A,
   Galerie und Variantenbilder umhängen, live in allen sechs Farben ansehen.
5. ~~Halt: Labi am Computer und am Handy zeigen, auf sein Ja warten.~~ von Labi um 22:10 aufgehoben: selbst prüfen, dann weiter
6. Die übrigen fünf (112 Bilder), danach jede der 34 Farben live, `CLAUDE.md` nachführen.
7. ~~Logo White und Logo Pink als Entwurf (sechs Produkte).~~ erledigt 23:22. Logo Silver nicht.

Schritt 4 und 6 sind ebenfalls erledigt (22:29 und 23:00); Messwerte oben.

### Was an der Seite geändert ist (live seit Push `b5814dd..8806414`, 22:11)

| Datei | was |
|---|---|
| `public/shop/schwebend/` | 516 neue Dateien (258 × gross 1200 × 1490, 258 × klein 240 × 298, alle mit Durchsichtigkeit; md5 gleich der Liste), zusammen 25,63 MB; Ordner jetzt 1052 Dateien, 54,31 MB. **Alle fünf Logos**, auch Logo White, Logo Pink und Logo Silver (312 Dateien; die Dateien heissen `LogoSilber`), die es im Shop noch nicht gibt: Die Seite zeigt sie nirgends, sie sind aber über ihre Adresse abrufbar |
| `lib/shop/schwebebilder.ts` | 258 Namen dazu (526 im Ganzen); vierte Regel `LOGO_NEU` in `stamm()` für `OneFam_Logo<Linie>_<Teil>_<Farbe>_<Ansicht>` (Sweater und Shirt ohne `_Stick`); neu `istLogoBild()`; die 86 Nahbilder stehen bewusst nicht in der Liste |
| `lib/shop/katalog.ts`, `kachelbilder.ts` | Kachel der Kollektionsseite: ein neues Logo-Produktbild des Shops geht dem Eintrag in `kachelbilder.ts` vor. Die sechs Logo-Einträge bleiben stehen, bis alle umgestellt sind |
| `lib/shop/schwebebilder.test.ts`, `farbbilder.test.ts` | jetzt 88 und 28 Prüfungen (neu: Logo-Namen in acht Schreibweisen; Nahbild bleibt; alte Logo-Bilder gelten nicht als neu; „LogoBlack“, „LogoWhite“, „LogoPink“ im Namen machen kein Bild zur Farbe Black, White oder Cotton Pink) |

`lib/shop/farbbilder.ts` ist unverändert. Jedes Produkt schaltet einzeln um, sobald es im Shop umgehängt ist —
**für die übrigen fünf und für die neuen Linien ist kein weiterer Push nötig** (für die neuen Linien aber
`LINIEN_WARTELISTE`, `LOGO_BALD` und Texte, sobald sie öffentlich werden).

### Gemessen (24.12.2026)

- **Material:** `shop_reihenfolge.json` nennt 344 Bilder, 0 fehlen, keine doppelten Namen, md5 gleich bei allen
  860 Dateien (344 Originale, 258 gross, 258 klein); Originale zusammen 587,5 MB, grösstes 3,76 MB; schwebend
  gross 23,50 MB, klein 2,13 MB; alle 1200 × 1490 bzw. 240 × 298, RGBA. Kein Name stösst mit einem der 536
  vorhandenen zusammen. Je Logo: Black 48, OneFam Logo 54, White 51, Pink 54, Silber 51; je Teil: Hoodie 90,
  Sweater 90, Shirt 78.
- **Vorher-Stand, öffentlicher Katalog** (21:46 und 21:50, vier Sprachen abgelegt, 96 Antworten, alle 200):
  18 Produkte, 128 Farben, 386 Bilder, 1152 Varianten. Die sechs Logo-Produkte: logo-black-hoodie 758 —
  10 Farben, 12 Bilder, 84 Varianten, CHF 75 / EUR 69.99; logo-black-sweater 849 — 8, 10, 70 (2 nicht lieferbar),
  65 / 59.99; logo-black-shirt 928 — 3, 5, 24, 40 / 34.95; onefam-logo-hoodie 263 — 10, 12, 94 (1 nicht
  lieferbar), 75 / 69.99; onefam-logo-sweater 568 — 10, 12, 94 (4 nicht lieferbar), 65 / 59.99; onefam-logo-shirt
  665 — 5, 7, 40, 40 / 34.95. IDs, Namen und Farben gleich der Liste. Je Produkt zwei alte Modellbilder
  (`hf_2026…`) vorn, dann je Farbe ein freihängendes Bild (`logo-black-hoodie-red.webp`), das auch Variantenbild ist.
- **Namensregel gegen den heutigen Bestand:** 1112 verschiedene Bildadressen (18 Produkte, 6 Kollektionen,
  vier Sprachen; voll, gross, klein) — `LOGO_NEU` trifft 0, mit Nahbild 0.
- **Tests und Bau:** beide Bild-Tests bestanden (88 und 28), `tsc` sauber, Lint ohne Fehler (nur die bekannten
  Warnungen). **Bau ohne Schalter:** `/de` 200, `/de/widerruf` 200, `/de/irgendwas` 404,
  `/de/produkt/logo-black-hoodie` 404, `/de/logo-black` 404, `/de/onefam-logo` 404, `/de/shop-by-country` 404,
  `/de/warenkorb` 404, `/de/albania` 404.
- **Lokaler Bau gegen live** (`vergleich-lokal-live.py`, zwei Abrufe, 21:56): **72 von 72 Produktseiten, 24 von 24
  Kollektionsseiten, 4 von 4 Übersichten gleich**; 128 Farben, 466 Galeriebilder (de); kein neues Logo-Bild
  sichtbar, nie `InStock`. Die Änderung allein ändert also nichts.
- **Lokale Vorschau aller sechs Produkte nach Weg A** (Katalogantwort lokal durch den künftigen Stand ersetzt:
  Galerie, Variantenbilder, Farbliste; der Shop bleibt unberührt; `fetch-ersatz.cjs`, `nah-server.mjs`,
  `pruefung-logo.mjs`; Chrome ohne Fenster, Zeitzone Zürich, deutsch):
  logo-black-hoodie **12 von 12 Farbansichten wie Soll** (6 Farben × Computer 1440 und Handy 390; je Farbe Frau,
  Mann, Nahbild, freihängend; jedes der vier Bilder angeklickt), Start mit Cotton Pink (Frau) 2 von 2, Kachel auf
  `/de/logo-black` 2 von 2, 36 von 36 gezeigte schwebende Dateien gleich dem Repo, Überbreite 0 bei 360 und
  430 px, CHF 75.00, Fehler 0. Die übrigen fünf zusammen **56 von 56**, Start 10 von 10, Kachel 10 von 10,
  168 von 168 Dateien, Überbreite 0, CHF 65.00 / 40.00 / 75.00, Fehler 0. Alle 34 Farben am Computer selbst
  angesehen (Bögen), der Logo-Black-Hoodie auch in Handybreite: kein heller Kasten ausser beim Nahbild, die
  Farbwahl zeigt das freihängende Teil.

Ablage (nur lokal): `docs/privat/shop-snippets/logo-bilder-24122026/` (`katalog-vorher/`,
`vergleich-lokal-live-vor-umhaengen.json`, `vorschau-lokal-logo-black-hoodie/`, `vorschau-lokal-fuenf/` mit
`kompakt_computer_<slug>.jpg` und `befund.json`; Skripte `pruefung-logo.mjs`, `iphone-logo.mjs`, `boegen.py`,
`bogen-kompakt.py`).

### Am Material gesehen (lokale Vorschau, alle sechs Produkte) — Labi am 24.12.2026 gemeldet

- **Die Frisur der Frau wechselt von Farbe zu Farbe.** Logo Black: meist offener Afro, bei Sweater Heather Grey
  und White und bei Shirt Green Bay hochgebunden. OneFam Logo: mal offen, mal zurückgebunden, beim Hoodie
  Stargazer hoher Pferdeschwanz. Der Mann sieht jeweils gleich aus.
- **Viele Posen mit Händen in den Taschen oder an der Hüfte** (Frau und Mann, alle Teile) — nicht die Haltung
  „Arme hängen“ aus den Regeln zur Bildproduktion. Logo Black Shirt White, Mann: Kopf zur Seite gedreht.
- **Beim Hoodie steht die Frau kleiner im Bild als der Mann** (Absicht laut Übergabe: gleicher Massstab).
- **Schwarze Teile auf der schwarzen Seite** (OneFam Logo in Black, freihängend, vor allem Sweater und Shirt)
  heben sich nur schwach ab — wie bei den Länderbildern in Black.
- **Das Nahbild des Hoodies zeigt nur einen Ausschnitt des Logos** (16 cm breit), bei Sweater und Shirt das
  ganze Logo (5,9 cm).
- Logo Black auf Green Bay und Red: Das schwarze Logo ist schwächer als auf den hellen Farben, bleibt lesbar.

## 🧥 23.12.2026: Neue Hoodie-Bilder für Albanien, Afghanistan, Andorra, Argentinien — alle vier Hoodies sind live und in jeder der 32 Farben geprüft

**Auftrag (Labi, 23.12.2026):** die 128 neuen Hoodie-Bilder der vier Länder in Shop und Seite einbauen, schwebend
auf Schwarz, auf demselben Weg wie die Stick-Bilder vom 20.12. (Abschnitt weiter unten). Zuerst die Seite, **vor
jedem Push fragen**; erst wenn sie live ist, im Shop hochladen und umhängen; **zuerst nur der Albanien-Hoodie,
am Computer und am Handy zeigen, auf Labis Ja warten**, dann die übrigen drei. Geändert werden nur Bilder. Alte
Hoodie-Bilder nur aus der Galerie nehmen, nicht löschen. Am Schluss jede der 32 Farben live prüfen.
Material und verbindliche Liste: `~/Projekte/onefam-material/mockups/schwebend-hoodie-23122026/`
(`UEBERGABE-web.md`, `shop_reihenfolge.json`).

**Wo es steht (23.12.2026, 12:45):** Die Seite ist **live** (Push um 11:32 nach Labis Ja). **Alle vier Hoodies
sind im Shop umgehängt** (128 neue Bilder, 298 aktive Varianten): Albanien um 11:49, Afghanistan, Andorra und
Argentinien um 12:24 nach Labis zweitem Ja. **Jede der 32 Farben ist live angesehen** — am Computer, in
Handybreite und in der iPhone-Umgebung. Preise, Texte, Grössen und die Bilder von Shirt und Sweater sind
unverändert; die 170 alten Hoodie-Bilder liegen weiter in der Mediathek, nur nicht mehr in den Galerien. Snippet 94
ist aus. Was am Material aufgefallen ist, steht unten und ist Labi gemeldet — **ob Bilder ersetzt werden, ist sein
Entscheid** (Material-Chat). Messwerte in den zwei Abschnitten „Live“.

### Reihenfolge (wie am 20.12.)

1. ~~Seite pushen (kennt die neuen Namen, bevor der Shop sie liefert).~~ erledigt 11:32
2. ~~Vorher-Stand der vier Hoodies im wp-admin sichern (Galerie, Variantenbilder, Preise).~~ erledigt
3. ~~Nur `albania-hoodie`: 36 Bilder in die Mediathek, echte Adressen gegen `stamm()` prüfen, umhängen, live ansehen.~~ erledigt 11:49
4. ~~Halt: Labi zeigen, auf sein Ja warten.~~ Ja kurz nach 12:05
5. ~~Die übrigen drei (92 Bilder), danach jede der 32 Farben live, `CLAUDE.md` nachführen.~~ erledigt 12:24, geprüft bis 12:45

### Was an der Seite geändert ist (Commit `247ae91`)

| Datei | was |
|---|---|
| `public/shop/schwebend/` | 192 neue Dateien (96 × gross 1200 × 1490, 96 × klein 240 × 298, alle mit Durchsichtigkeit; md5 gleich der Liste), zusammen 10,82 MB; Ordner jetzt 536 Dateien |
| `lib/shop/schwebebilder.ts` | 96 Namen dazu (268 im Ganzen); dritte Regel in `stamm()` für Namen, die auf `_Frau`, `_Mann`, `_Freihaengend` enden (ohne `_4k`, ohne `_Stick`), samt Zähler, `-scaled`, Grösse; neu `istHoodieBild()`; die 32 Nahbilder stehen bewusst nicht in der Liste |
| `lib/shop/katalog.ts`, `kachelbilder.ts`, `typen.ts` | Kachel der Länderseite: ein neues Hoodie-Produktbild des Shops geht dem Eintrag in `kachelbilder.ts` vor, wie beim Stick. Die vier alten Hoodie-Einträge bleiben stehen |
| `lib/shop/schwebebilder.test.ts`, `farbbilder.test.ts` | jetzt 52 und 21 Prüfungen (neu: Hoodie-Namen mit allem, was WordPress anhängt; Nahbild bleibt; alte Hoodie-Bilder bleiben bei der ersten Regel; Black, Mid Heather Grey gegen Heather Grey) |

`lib/shop/farbbilder.ts` ist unverändert: Die Farbzuordnung passt auch für die neuen Namen (geprüft im Test).
Jeder Hoodie schaltet einzeln um, sobald er im Shop umgehängt ist — **für die übrigen drei ist kein weiterer Push
nötig.**

### Gemessen (23.12.2026)

- **Material:** `shop_reihenfolge.json` nennt 128 Bilder, 0 fehlen, keine doppelten Namen, md5 gleich bei allen
  320 Dateien (128 Originale, 96 gross, 96 klein); Originale zusammen 244,6 MB, grösstes 3,73 MB. 32 Farben, je
  Produkt dieselben wie im öffentlichen Katalog (Albanien 9, Afghanistan 9, Andorra 8, Argentinien 6).
- **Vorher-Stand, öffentlicher Katalog** (vier Sprachen abgelegt): albania-hoodie 2681 — 63 Bilder, 84 Varianten,
  erstes Bild 7085; afghanistan-hoodie 2566 — 38, 86, 7059; andorra-hoodie 3968 — 37, 72, 7649; argentina-hoodie
  1787 — 32, 56, 7112. Alle 298 Varianten `chf` 75 und `eur` 69.99. Variantenbild je Farbe das alte freihängende
  `_4k`-Bild.
- **Tests und Bau:** beide Bild-Tests bestanden, `tsc` sauber, Lint ohne Fehler (nur die bekannten Warnungen).
  **Bau ohne Schalter:** `/de` 200, `/de/widerruf` 200, `/de/irgendwas` 404, `/de/produkt/albania-hoodie` 404,
  `/de/albania` 404, `/de/shop-by-country` 404, `/de/warenkorb` 404.
- **Lokaler Bau gegen live** (`vergleich-lokal-live.py`, Galerie je Farbe aus den Seitendaten gelesen, zwei
  Abrufe): **72 von 72 Produktseiten, 24 von 24 Länderseiten, 4 von 4 Übersichten gleich**; 128 Farben,
  508 Galeriebilder (de); kein neues Hoodie-Bild sichtbar, nie `InStock`. Die Änderung allein ändert also nichts.
- **Lokale Vorschau des Albanien-Hoodies** (Katalogantwort lokal durch den künftigen Stand ersetzt, der Shop bleibt
  unberührt; `fetch-ersatz.cjs`, `nah-server.mjs`, `pruefung-hoodie.mjs`; Chrome ohne Fenster, Zeitzone Zürich):
  **18 von 18 Farbansichten wie Soll** (9 Farben × Computer 1440 und Handy 390; je Farbe Frau, Mann, Nahbild,
  freihängend; jedes der vier Bilder angeklickt), Start mit Aloe (Frau) 2 von 2, Länderkachel `/de/albania` neu
  2 von 2, 54 von 54 gezeigte schwebende Dateien gleich dem Repo, Überbreite 0 bei 360, 390 und 430 px, kein
  `_4k` mehr, Preis CHF 75.00. Jede Farbe selbst angesehen (Bögen): kein heller Kasten ausser dem Nahbild.

Ablage: `docs/privat/shop-snippets/hoodie-bilder-23122026/` (`katalog-vorher/`, `vergleich-lokal-live-vor-umhaengen.json`,
`vorschau-lokal-albania-hoodie/` mit `bogen_computer_…_1–3.jpg`, `bogen_handy_…_1–3.jpg`, `befund.json`).

### Live: Push, Vorher-Stand, Albanien-Hoodie hochgeladen und umgehängt (23.12.2026)

**Push** `6b13910..ed2e0ab` um 11:32:33 (drei Commits: `bec9206`, `247ae91`, `ed2e0ab`), neuer Bau live um
11:33:51 (78 s). Danach, Shop noch alt: `/de` 200, `/de/irgendwas` 404, `/de/widerruf` 200; `alle-seiten.py`
(11:34): **72 von 72 Produktseiten schon beim ersten Abruf wie der Katalog**, 24 von 24 Länderseiten, nie
`InStock`; **536 von 536 Dateien in `/shop/schwebend/` live gleich dem Repo** (`cache-control: public, max-age=0,
must-revalidate`, etag = md5 bei allen 536).

**Vorher-Stand aus dem wp-admin** (`vorher-wp-admin.txt`, `vorher-vier-hoodies.json`): albania-hoodie 2681 —
Galerie 63, 84 Varianten; afghanistan-hoodie 2566 — 38, 86; andorra-hoodie 3968 — 37, 82 (72 aktiv, 10 private
„Heather Grey“ mit Bild 4541, **bleiben unberührt**); argentina-hoodie 1787 — 32, 56. **Alle 308 Varianten:
CHF 75, EUR-Festpreis 69.99.** Mediathek vor dem Hochladen: 0 Bilder mit den neuen Namen, höchste ID 7723 bei den
Hoodies.

**Hochgeladen (11:38–11:46):** 36 Bilder, **IDs 8489 und 8493–8527**, Ordner `2026/12`. Von aussen geprüft
(`mediathek-pruefen.py`): **36 von 36 wie Soll** — md5 des Originals gleich der Liste, Name ohne Zähler und ohne
`-scaled`, Titel = Dateiname, Alt-Text aus der Liste, 3712 × 4608 (20 Zwischengrössen) bzw. Nahbild 1600 × 2000
(19), keine Zwischengrösse antwortet falsch. **Echte Adressen gegen `stamm()`** (`stamm-pruefen.test.ts`):
27 von 27 freistehenden Namen an 567 von 567 Adressen getroffen, 180 von 180 Nahbild-Adressen bleiben Shop-Bild.
Snippet 94 war dafür an und ist seit 11:47 **wieder aus** (nachgelesen: `active` false, Code unverändert,
SHA-256-Anfang `f4cd57dd56db`).

**Umgehängt (11:49:06 Galerie, 11:49:10 Varianten):** Plan in `verdrahten-albania-hoodie.json`, Ergebnis des
Hochladens in `hochgeladen-albania-hoodie.json`. Galerie: 36 Bilder in der Reihenfolge der Liste (Aloe zuerst,
Hauptbild 8493 Aloe Frau). Variantenbild je Farbe das freihängende: Aloe 8495, Anthracite 8499, Black 8503,
Cotton Pink 8507, Glazed Green 8511, Green Bay 8515, Heather Grey 8519, Red 8523, White 8527. Zwischen beiden
Schritten die alte Produktseite einmal aufgerufen: `og-jpg/8493-825-f1.jpg` antwortet mit 200 `image/jpeg`.

**Nachgemessen:**

- **wp-admin** (`nachher-wp-admin-albania-hoodie.txt`): Galerie 36 = Plan, 0 alte Bilder darin; 84 von 84
  Varianten am richtigen Bild; **84 × CHF 75, EUR 69.99**; Status, Farben, Grössen Zeile für Zeile wie vorher
  (nur die Bildnummer ist anders).
- **Öffentlicher Katalog, vier Sprachen** (`katalog-nachher/`): 36 Bilder = Plan, Adressen und Alt-Texte wie
  hochgeladen 36 von 36, 84 Varianten am richtigen Bild, `chf` 75, `eur` 69.99; ausser `bilder`, dem Bild der
  Varianten und der Zeitangabe `stand` ist **nichts** anders. Kategorie Albanien: nur das Bild des Hoodies ist neu,
  **Shirt und Sweater unverändert**; Afghanistan, Andorra, Argentinien (Kategorie und Hoodie, je vier Sprachen):
  24 von 24 unverändert.
- **Die 63 alten Bilder liegen weiter in der Mediathek** (63 von 63 über die REST-Schnittstelle gefunden).
- **onefam.ch** (`alle-seiten.py`, `live-nach-albanien/`): 11:50 erster Abruf 68 von 72 (die vier
  Albanien-Hoodie-Seiten noch alt), zweiter 72 von 72; Länderseiten 20, dann 23 von 24, um 11:53 beim zweiten
  Abruf **24 von 24**; Übersicht 9 von 9 neue Hauptbilder in allen vier Sprachen; nie `InStock`. Die deutsche
  Länderseite `/de/albania` brauchte **vier Abrufe** (rund drei Minuten), bis sie die neue Kachel zeigte.
- **Im Browser** (`pruefung-hoodie.mjs`, Chrome ohne Fenster, Zeitzone Zürich; `live-albania-hoodie-de/` mit
  Aufnahmen und Bögen, `-en`, `-fr`, `-es` ohne Aufnahmen): **in jeder der vier Sprachen 18 von 18 Farbansichten
  wie Soll** (9 Farben × 1440 und 390 px; Frau, Mann, Nahbild, freihängend, jedes Bild angeklickt), Start Aloe
  (Frau) 2 von 2, Länderkachel 2 von 2, 54 von 54 gezeigte schwebende Dateien gleich dem Repo, Überbreite 0 bei
  360, 390 und 430 px, Preis CHF 75.00, Fehler 0.
- **Vorschaubild** (`og:image`) von `/produkt/albania-hoodie` und `/albania` in vier Sprachen:
  `og-jpg/8493-825-f1.jpg`, 200 `image/jpeg`; kein `_4k`-Name eines Albanien-Hoodies mehr im HTML.
- **iPhone-Umgebung** (`iphone-hoodie.mjs`: WebKit 27.2 über Playwright 1.66.1, Gerätewerte „iPhone 14“,
  390 × 664 bei Dichte 3, Berührung statt Maus; 12:05): **9 von 9 Farben wie Soll** (jede Farbe angetippt, jedes
  der vier Bilder angetippt), Start 1 von 1, Länderkachel 1 von 1, Preis CHF 75.00, Bild 358 px breit, keine
  Überbreite, kein Seitenfehler. Kein echter Simulator: Safari-Leisten und Bildschirmtastatur gibt es dort nicht.
- **Selbst angesehen:** alle neun Farben am Computer, alle neun in Handybreite (Chrome) und alle neun in der
  iPhone-Umgebung (neun Bögen: `bogen_computer_…`, `bogen_handy_…`, `bogen_iphone_…`, je 1–3), dazu die Länderseite
  in beiden Breiten. Kein heller Kasten ausser beim Nahbild, Farbwahl zeigt das freihängende Teil.

### Live: Afghanistan, Andorra, Argentinien hochgeladen und umgehängt (23.12.2026, nach Labis zweitem Ja)

**Hochgeladen (12:08–12:21):** Snippet 94 an um 12:07:41. Mediathek vorher: 0 Bilder mit den neuen Namen (genaues
Muster; 139 alte `_4k`-Bilder der drei Länder, höchste ID 7723). 92 Bilder, eines nach dem anderen über die
REST-Schnittstelle, **92 von 92 ohne Fehler**, im Mittel 9,3 s je Bild: **Afghanistan IDs 8528–8563, Andorra
8564–8595, Argentinien 8596–8619**, jeweils in der Reihenfolge der Liste. Snippet 94 **aus um 12:21:48**
(nachgelesen: `active` false, Name, Beschreibung und Code gleich, `scope` global, Priorität 10, SHA-256-Anfang
`f4cd57dd56db`; um 12:35:38 noch einmal gelesen, gleich).

**Von aussen geprüft** (`mediathek-pruefen.py`): Afghanistan 36 von 36, Andorra 32 von 32, Argentinien 24 von 24
wie Soll (md5, Name ohne Zähler und ohne `-scaled`, Titel, Alt-Text, Masse, 19 bzw. 20 Zwischengrössen, keine
antwortet falsch). **Echte Adressen gegen `stamm()`:** Afghanistan 27 von 27 Namen an 567 von 567 Adressen,
180 von 180 Nahbild-Adressen bleiben Shop-Bild; Andorra 24 von 24 an 504 von 504, Nahbild 160 von 160;
Argentinien 18 von 18 an 378 von 378, Nahbild 120 von 120.

**Umgehängt (12:24:27–12:24:39),** Pläne in `verdrahten-<slug>.json`:

| Produkt | Galerie | Hauptbild | Varianten | Variantenbild je Farbe (freihängend) |
|---|---|---|---|---|
| afghanistan-hoodie 2566 | 36 | 8528 Worker Blue, Frau | 86 von 86 | Worker Blue 8531, Anthracite 8535, Black 8539, Cotton Pink 8543, Glazed Green 8547, Green Bay 8551, Red 8555, Stargazer 8559, White 8563 |
| andorra-hoodie 3968 | 32 | 8564 Bright Blue, Mann | 72 von 72 | Bright Blue 8567, Anthracite 8571, Black 8575, Cotton Pink 8579, Mid Heather Grey 8583, Red 8587, Viva Yellow 8591, White 8595 |
| argentina-hoodie 1787 | 24 | 8596 Black, Mann | 56 von 56 | Black 8599, Aqua Blue 8603, Cotton Pink 8607, Heather Grey 8611, Red 8615, White 8619 |

**Andorra „Heather Grey“ (abgeschaltete Farbe, 10 private Varianten) ist nicht angefasst:** weiter Bild 4541,
Status `private`. Vorschaubilder nach dem Aufruf der alten Produktseiten: `og-jpg/8528-825-f1.jpg`,
`og-jpg/8564-825-f1.jpg`, `og-jpg/8596-825-f1.jpg` antworten mit 200 `image/jpeg`.

**Nachgemessen:**

- **wp-admin** (`nachher-wp-admin-drei-hoodies.txt`; alle vier um 12:35 noch einmal gelesen): Galerien 36, 36, 32,
  24 = Plan, 0 alte Bilder darin; **308 von 308 Varianten CHF 75 und EUR-Festpreis 69.99, kein Angebotspreis**;
  298 aktive Varianten am neuen Bild, die 10 privaten von Andorra unverändert an 4541; Status, Farben, Grössen
  Zeile für Zeile wie vorher.
- **Öffentlicher Katalog, vier Sprachen** (12:26, `katalog-nachher/`): Bilder = Plan (36, 32, 24), Adressen und
  Alt-Texte wie hochgeladen, Varianten am richtigen Bild 86, 72, 56, `chf` 75, `eur` 69.99, übrige Felder gleich.
  Kategorien: nur das Bild des Hoodies ist neu, **Shirt und Sweater unverändert**; Albanien seit 11:50 unverändert
  (8 von 8).
- **Die alten Bilder liegen weiter in der Mediathek:** 38 von 38, 37 von 37, 32 von 32 — mit Albanien 170 von 170.
- **onefam.ch** (`alle-seiten.py`, `live-nach-allen-vier/`, 12:26–12:27): erster Abruf alt (erwartet), zweiter
  **72 von 72 Produktseiten**, nie `InStock`; neue Hoodie-Bilder je Produkt (de) 36, 36, 32, 24; Länderseiten 12,
  dann **24 von 24**; Übersicht 12 von 12 neue Hauptbilder in allen vier Sprachen. **Schlussmessung 12:33**
  (`live-schluss/`): schon beim ersten Abruf 72 von 72 und 24 von 24; neue Bilder zusammen 328 (200 Stick,
  128 Hoodie) — an Shirt und Sweater fehlt keines.
- **Im Browser, deutsch** (`pruefung-hoodie.mjs`, `live-<slug>-de/` mit Aufnahmen, 12:27–12:32): Afghanistan
  **18 von 18**, Andorra **16 von 16**, Argentinien **12 von 12** Farbansichten wie Soll (1440 und 390 px, jedes
  der vier Bilder angeklickt), Start 2 von 2, Länderkachel 2 von 2, gezeigte schwebende Dateien gleich dem Repo
  54 von 54, 48 von 48, 36 von 36, Überbreite 0 bei 360 und 430 px, CHF 75.00, Fehler 0.
- **Im Browser, übrige Sprachen** (`live-drei-hoodies-<sprache>/`, ohne Aufnahmen, alle drei Hoodies zusammen):
  **en, fr und es je 46 von 46 Farbansichten wie Soll** (18 + 16 + 12), Start 6 von 6, Länderkachel 6 von 6,
  gezeigte schwebende Dateien gleich dem Repo 138 von 138, Überbreite 0 bei 360 und 430 px, CHF 75.00, Fehler 0
  (12:30–12:42). Mit Albanien: 4 Produkte × 4 Sprachen, 256 von 256 Farbansichten.
- **Vorschaubild** (`og:image`) von Produkt- und Länderseite in vier Sprachen: je 8 von 8 wie Soll, 200
  `image/jpeg`; 0 alte `_4k`-Hoodie-Namen im HTML.
- **iPhone-Umgebung** (WebKit, Gerätewerte „iPhone 14“, 12:27–12:28): Afghanistan 9 von 9, Andorra 8 von 8,
  Argentinien 6 von 6 Farben wie Soll, Start 1 von 1, Länderkachel 1 von 1, CHF 75.00, Bild 358 px breit,
  Fehler 0.
- **Selbst angesehen:** jede der 23 Farben am Computer, in Handybreite (Chrome) und in der iPhone-Umgebung (Bögen
  `bogen_computer_…`, `bogen_handy_…`, `bogen_iphone_…` je Land), dazu die drei Länderseiten in beiden Breiten
  (`live-nach-allen-vier/bogen_laenderseiten_drei.jpg`). Überall Modell, Modell, Nahbild, freihängend
  (Afghanistan Frau zuerst, Andorra und Argentinien Mann zuerst, wie in der Liste); kein heller Kasten ausser beim
  Nahbild; die Farbwahl zeigt das freihängende Teil. Mit Albanien sind es 32 von 32 Farben.

**Nicht geprüft:** Warenkorb und Kasse (vor dem 04.01.2027 ist nichts bestellbar) und ein echtes iPhone (nur
WebKit, ohne Safari-Leisten).

**Kontrolle nach dem zweiten Push** (`ed2e0ab..da8ebaf` um 13:18:11, nur `docs/stand.md` und `CLAUDE.md`; Vercel
meldet den Bau um 13:19:20 fertig, 69 s): `/de` 200, `/de/irgendwas` 404, `/de/widerruf` 200; `alle-seiten.py`
(13:24–13:26, `live-nach-push-2/`): **beim ersten und beim zweiten Abruf 72 von 72 Produktseiten und 24 von 24
Länderseiten**, Übersicht 12 von 12 in allen vier Sprachen, nie `InStock`, neue Hoodie-Bilder je Produkt 36, 36,
32, 24. Ob ein Bau live ist, liest man am Status des Commits bei GitHub ab (Eintrag „Vercel“) — die Namen der
Skriptdateien ändern sich bei einem Push ohne Codeänderung nicht.

**Nicht beauftragt, liegt noch da:** Die vier alten Hoodie-Einträge in `lib/shop/kachelbilder.ts` wirken nicht
mehr (das neue Produktbild geht vor) und könnten beim nächsten Aufräumen weg. Die 170 alten Hoodie-Bilder und die
alten Stick-Vorgänger bleiben in der Mediathek, bis Labi sie löschen lässt.

### Am Material gesehen (alle vier Länder, lokal und live) — Labi am 23.12.2026 gemeldet

**Entscheid Labi, 23.12.2026:** Der **Afghanistan-Hoodie in White bleibt eingeschaltet** — auf die Frage, ob die
Farbe abgeschaltet werden soll (Varianten privat, Bilder aus der Galerie), sagte er Nein. Nicht noch einmal
vorschlagen. Gelöscht wird nichts, auch nicht die 170 alten Bilder in der Mediathek. Die drei Bilder, die ich zum
Neumachen empfohlen hatte (Andorra White Frau, Argentinien Black Frau, Andorra Viva Yellow Mann), hat Labi danach
beauftragt („mach zuerst die drei bilder und dann pushen und commit“) — siehe „Nachtrag abends“ weiter unten. Die
Befunde zu diesen drei Bildern in der Liste hier beschreiben den Stand **davor**.


- Red: Vom Motiv sieht man fast nur das Schwarz, das Rot verschwindet im roten Stoff. Black: umgekehrt, das
  Schwarz verschwindet. Beides nennt die Übergabe als bekannt („so käme es auch im Druck“).
- Die Models laufen unten weich aus (angeschnitten), wie bei den Stick-Bildern.
- Live gesehen: Auf Anthracite und Glazed Green ist das Schwarz des Motivs schwach, am freihängenden Teil am
  schwächsten. Das Nahbild von Black zeigt einen dunkelgrauen, nicht tiefschwarzen Stoff. Die Frau trägt die Haare
  je Farbe anders (offen, Pferdeschwanz, Dutt, Locken bei White), der Mann sieht überall gleich aus.
- **Afghanistan:** White — das Weiss des Motivs verschwindet ganz, übrig bleiben einzelne schwarze Stücke, auch im
  Nahbild; das Gesicht ist darauf nicht mehr zu erkennen. Black — das Schwarz verschwindet, das Weiss trägt.
  Cotton Pink — das Weiss hebt sich nur schwach ab. Alle drei nennt die Übergabe. Stargazer, Frau: Hand in der
  Hüfte, Oberkörper leicht gedreht.
- **Andorra:** Red — das Rot verschwindet; Viva Yellow — das Gelb hebt sich kaum ab (beides in der Übergabe). Auf
  Black und Anthracite ist das Blau schwach. **White, Frau: steht kleiner und nach rechts versetzt im Bild** (so
  in der Quelldatei), neben den sieben anderen Farben fällt das auf. Viva Yellow, Mann: im Gehen, Arm
  abgespreizt, Oberkörper gedreht.
- **Argentinien:** White — das Weiss verschwindet, es bleiben Hellblau und die goldene Sonne; Aqua Blue — das
  Hellblau verschwindet; Heather Grey und Cotton Pink — das Weiss ist schwach (alles in der Übergabe). **Black,
  Frau: kleiner im Bild als alle anderen** (bis zu den Knien zu sehen, beide Hände in der Hüfte, ein Bein
  entlastet). Red, Mann: Hand in der Hüfte.
- In allen vier Ländern wechselt die Frisur der Frau von Farbe zu Farbe (offen, Pferdeschwanz, Dutt); der Mann
  sieht jeweils gleich aus. Die Posen mit Hand in der Hüfte und gedrehtem Oberkörper widersprechen den Regeln zur
  Bildproduktion in `CLAUDE.md` („keine Standbein-Posen“, „Brustkorb frontal“) — hier nichts geändert, das ist
  Sache des Material-Chats.

### Nachtrag abends (23.12.2026): drei Modellbilder ersetzt

Auftrag Labi: „mach zuerst die drei bilder und dann pushen und commit“. Die Dateinamen sind gleich geblieben, die Seite
brauchte deshalb nur die sechs neuen Dateien in `public/shop/schwebend/` (Regel, Liste und Tests unverändert).

| Bild | vorher | jetzt |
|---|---|---|
| Andorra Viva Yellow, Mann | im Gehen, Oberkörper 13,4° gedreht, 3,91 px/mm | **neu erzeugt**: frontal, Arme hängen, Drehung −6,1°, 3,89 px/mm, Stofffarbe dE 0,2 (Faktor 1,005 / 1,013 / 0,703) |
| Argentinien Black, Frau | 3,17 px/mm (die anderen fünf 3,92 bis 4,34), Hände in der Hüfte, 22,0° gedreht, Druck sichtbar nur 16,78 cm hoch | **neu erzeugt**: frontal, Arme hängen, Drehung −0,6°, 3,96 px/mm, Druck sichtbar 15,86 × 18,54 cm, dE 1,3 |
| Andorra White, Frau | 3,63 px/mm (die anderen sieben 3,82 bis 4,67), Mitte bei 62,5 % der Breite | **neu gerahmt** (gleiche Aufnahme, 1,138-fach, Wand rechts 252 px fortgesetzt): 4,15 px/mm, Mitte 49,6 %, dE 0,5 (Faktor 0,995 / 1,005 / 0,967) |

- **Kosten:** 2 Aufträge bei Higgsfield = 4 Credits (aus dem Protokoll: 19:58 und 20:00 UTC, je 2 Credits). Das Neurahmen
  kostet nichts.
- **Im Repo:** `OneFam_Andorra_Hoodie_VivaYellow_Mann.webp` md5 `1c0bcd1e…08d5` (122,9 KB), `_k` `9593c287…a328`;
  `OneFam_Argentinien_Hoodie_Black_Frau.webp` `ca1a3ef3…be07` (101,1 KB), `_k` `fa011f1b…73bd`;
  `OneFam_Andorra_Hoodie_White_Frau.webp` `82d558e8…6e3a` (110,4 KB), `_k` `d4daa0c4…7d4e`. Alle 192 Hoodie-Dateien
  im Repo sind gleich der Liste `shop_reihenfolge.json` (dort nur die neun Prüfsummen dieser drei Bilder geändert).
  Tests `schwebebilder.test.ts` und `farbbilder.test.ts` bestanden.
- **Lage in der Reihe** (aus der Deckkraft; oben / Mitte / Breite des Rumpfs, Anteil am Bild): Andorra White Frau
  0,048 / 0,496 / 0,532 (die anderen sieben 0,042–0,051 / 0,483–0,503 / 0,493–0,620; vorher Mitte 0,625, Breite 0,488);
  Andorra Viva Yellow Mann 0,045 / 0,502 / 0,577; Argentinien Black Frau 0,053 / 0,501 / 0,523 (die anderen fünf
  0,041–0,051 / 0,486–0,521 / 0,487–0,554).
- **Geprüft:** Rohbilder ganz und im Ausschnitt (Gesicht gegen die Vorlage, beide Hände, Ösen, Kordeln, Tasche, Bund);
  Druck unter Kordeln und Metallspitzen am Prüfblatt; Freistellung mit `helle_reste.py` (0 Funde bei allen drei),
  „Wandreste im Band“ 0 px bei Gelb und Schwarz; Hände, Köpfe, Armspalten und Bund auf #0A0A0A gross angesehen. Beim
  weissen Hoodie die neue Deckkraft gegen die umgerechnete alte gehalten: 10'348 Pixel Unterschied (0,17 % der Figur),
  alles Kantenstellen, an den vier grössten nachgesehen.
- **Von Hand nachgearbeitet:** Wandreste zwischen Fingern und Daumen und am Ärmelbund (Saat `W`, Splitter `S`, Vieleck
  `V`), bei Gelb fünf Stellen, bei Schwarz drei. Zeilen in `nacharbeit/` und `werkzeuge/handzeilen_daten.py` des
  Freistell-Ordners.
- **Was bleibt:** Im Haar der Frau (Argentinien Black) scheint an zwei Stellen die Wand als heller Glanz zwischen den
  Strähnen durch, wie bei den anderen Bildern mit offenem Haar. An der Hüfte des weissen Hoodies ist die Kante auf rund
  1 Webpixel unruhig (weisser Stoff im Schatten vor heller Wand, 5 Helligkeitsstufen Abstand) — so schon in der alten
  Fassung.
- **Aufgefallen:** **Andorra Black, Mann stand ebenfalls kleiner** als die anderen sieben Männer
  (3,05 px/mm, die anderen 3,70 bis 4,47; Breite des Rumpfs 0,458 statt 0,562 bis 0,694). Labi gemeldet, in der Nacht
  nachgeholt — siehe „Nachtrag nachts“ darunter.
- **Material:** Der Stand davor liegt in beiden Ordnern unter `vor_ersatz_23122026/`. Neu ist
  `modellbilder-hoodie-22122026/werkzeuge/neu_rahmen.py` (gleiche Aufnahme grösser und mittig ausschneiden, Wand am
  Rand fortsetzen, Messpunkte umrechnen); beide `LIESMICH.md` haben einen Nachtrag.
- **Fallen:** `auto_nacharbeit.py` mit `LISTE=<teil>` überschreibt `pruef/haar_offen.tsv` mit nur diesem Teil (vorher
  sichern, danach zusammenführen). `verlauf.py holen` liest die Adressen aus dem Verlauf einer anderen Sitzung — neue
  Rohbilder aus der Antwort des Auftrags selbst laden. Nach dem Neurahmen schätzt die Tiefenkarte die Drehung neu
  (−9,6° → 0,4°), der Druck sitzt trotzdem gleich (sichtbar 15,77 × 18,86 cm statt 15,68 × 18,87 cm).

- **Push und Kontrolle:** `da8ebaf..2b6e0b2` um 21:35:09, Vercel meldete den Bau um 21:36:09 fertig. Die sechs Dateien
  live gleich dem Repo (md5). `alle-seiten.py` 21:36–21:38, beide Abrufe: 72 von 72 Produktseiten, 24 von 24
  Länderseiten, Übersicht 12 von 12, InStock 0. Browser (de): Andorra 16 von 16 Farbansichten, Argentinien 12 von 12,
  Überbreite 0, CHF 75.00; iPhone-Umgebung (WebKit, iPhone 14) 14 von 14 Farben. Die drei Farben am Computer, in
  Handybreite und in der iPhone-Umgebung angesehen.
- **Im Shop umgehängt (21:46, nach Labis Anmeldung):** Die drei Originale (3712 × 4608) einzeln über die Schnittstelle
  hochgeladen, WordPress hat `-1` angehängt: **8620** `OneFam_Andorra_Hoodie_VivaYellow_Mann-1.webp` (2'204'270 Bytes),
  **8621** `OneFam_Andorra_Hoodie_White_Frau-1.webp` (1'460'512), **8622** `OneFam_Argentinien_Hoodie_Black_Frau-1.webp`
  (1'834'586) — alle drei von aussen abgerufen und per md5 gleich der Quelle. Titel und Alt-Text wie bei den alten.
  Galerie andorra-hoodie (3968): Platz 25 8588 → 8620, Platz 30 8593 → 8621; argentina-hoodie (1787): Platz 2
  8597 → 8622. Sonst jede Stelle gleich (32 und 24 Bilder, Hauptbilder 8564 und 8596).
  **Nachgemessen, vorher gleich nachher:** 3968: 82 Varianten × CHF 75, 82 × EUR 69,99, kein Angebotspreis, 72 aktiv,
  10 privat (Bild 4541); 1787: 56 × CHF 75, 56 × EUR 69,99, alle aktiv; Variantenbilder unverändert. Die alten Bilder
  8588, 8593, 8597 liegen weiter in der Mediathek (nicht gelöscht). Snippet 94 war rund eine Minute an und ist wieder
  aus (nachgelesen: inaktiv, 59 Zeichen, SHA-256-Anfang `f4cd57dd56db`).
- **Kontrolle nach dem Umhängen:** Katalog des Shops nennt die drei Namen mit `-1`. `alle-seiten.py` um 21:47 und
  21:52, je zwei Abrufe: 72 von 72, 24 von 24, 12 von 12. Browser (de) um 21:54: Andorra 16 von 16, Argentinien 12 von
  12 Farbansichten, freistehende Dateien gleich dem Repo 48 von 48 und 36 von 36; iPhone-Umgebung 14 von 14. Die
  Aufnahmen der drei Farben sind vor und nach dem Umhängen pixelgleich — die Seite zeigt weiter die freistehende
  Fassung. Plan und Nummern: `docs/privat/shop-snippets/hoodie-bilder-23122026/ersatz-plan-23122026.json` (nur lokal).

### Nachtrag nachts (23.12.2026): Andorra Black Mann neu gerahmt, Haar bei Argentinien Black Frau

Auftrag Labi auf die Frage nach Andorra Black Mann: „ja setz alles um damit alles stimmt“. Wieder nur Dateien unter
gleichem Namen getauscht; keine Credits.

| Bild | vorher | jetzt |
|---|---|---|
| Andorra Black, Mann | 3,049 px/mm, Rumpfbreite 0,458 des Bildes, Drehung −4,0°, Druck sichtbar 15,84 × 18,63 cm | **neu gerahmt** (gleiche Aufnahme, 1,275-fach, Ausschnitt x 400,5–3250,7 / y 78,0–3642,0, kein Rand ergänzt): 3,949 px/mm, Drehung −2,1°, Druck auf Stoff 15,95 × 19,43 cm, sichtbar 15,88 × 18,76 cm, Oberkante 8,0 cm, dE 0,5 |
| Argentinien Black, Frau | rechte Locke: dunkle Löcher neben hellem Glanz | Modellbild gleich, **nur Freistellung**: die Stelle bleibt deckend, beide Locken haben Glanz ohne Löcher (750 Pixel geändert, Kasten x 2297–2328 / y 1122–1209) |

- **Lage in der Reihe der acht Andorra-Männer** (oben / Mitte / Rumpfbreite): Black jetzt 0,046 / 0,497 / 0,616; die
  anderen sieben 0,035–0,048 / 0,459–0,505 / 0,562–0,694.
- **Andorra Black Mann, Freistellung:** gegen die umgerechnete alte Deckkraft 1'257 Pixel Unterschied über 0,5
  (0,017 % der Figur), sieben Flecken bis 58 px. Danach zwei Haar-Vielecke (`M`) am Lockensaum beider Kopfseiten, rechts
  bis ans Ohrläppchen: Zwischen den Locken stand Wand als weisse Flecken, durch die Vergrösserung deutlicher als vorher.
  5'426 Pixel weniger deckend, keiner deckender; Ohren und Gesicht unverändert. `auslauf.tsv` 0,860 → 0,895.
  `helle_reste.py`: 1 Fund (x 2318 / y 4020), angesehen: heller Saum der Hosentasche, keine Wand. „Wandreste im Band“ 0 px.
- **Argentinien Black Frau, verworfen:** Zuerst zwei `M`-Vielecke über die Locken. Die Haar-Regel öffnete dann jede
  Wandstelle, im Webbild standen dunkle Kratzer mitten im Haar — schlechter als der Glanz. Zurückgenommen, stattdessen
  ein `G`-Vieleck (bleibt deckend) im Innern der rechten Locke. **`M` taugt für den Saum vor der Wand, nicht für das
  Innere einer Locke.**
- **Andorra White Frau, Kante:** im Webbild vierfach vergrössert angesehen, sauber. Nicht angefasst.
- **Im Repo:** `OneFam_Andorra_Hoodie_Black_Mann.webp` md5 `0ace3a5b…a051` (114'772 Bytes), `_k` `39cbccd2…b4a5`;
  `OneFam_Argentinien_Hoodie_Black_Frau.webp` `fa54705c…f56a` (103'388 Bytes), `_k` `364007e8…859d`. 192 von 192
  Hoodie-Dateien gleich der Liste (dort fünf Prüfsummen geändert: Andorra Black Mann alle drei, Argentinien Black Frau
  nur die zwei schwebenden). Tests `schwebebilder.test.ts` und `farbbilder.test.ts` bestanden.
- **Für den Shop:** Nur Andorra Black Mann braucht ein neues Original (md5 `762b9f5d…831d`, 2'093'064 Bytes);
  das Original von Argentinien Black Frau (8622) ist gleich geblieben.
- **Material:** Stand davor in beiden Ordnern unter `vor_ersatz_23122026/`; beide `LIESMICH.md` haben einen „Nachtrag
  nachts“. `messen.py eintragen` löscht `stoff_gain` — bei derselben Aufnahme den alten Faktor wieder eintragen
  (ohne dE 4,0, mit 0,5). Belege nur lokal: `docs/privat/shop-snippets/hoodie-bilder-23122026/ersatz-belege/`
  (`reihe_an_mann_nachts.jpg`, `andorra_black_mann_alt_neu.jpg`, `…_locken_alt_neu.jpg`, `…_locken_verworfen.jpg`).

- **Push und Kontrolle (nachts):** `2b6e0b2..06a1a9c` um 22:15:29, Vercel meldete den Bau um 22:17:42 fertig. Die vier
  Dateien live gleich dem Repo (md5). `alle-seiten.py` 22:17–22:19, beide Abrufe: 72 von 72 Produktseiten, 24 von 24
  Länderseiten, Übersicht 12 von 12, InStock 0.
- **Im Shop umgehängt (22:20, Labi war noch angemeldet):** Original von Andorra Black Mann (3712 × 4608, 2'093'064 Bytes)
  über die Schnittstelle hochgeladen: **8623** `OneFam_Andorra_Hoodie_Black_Mann-1.webp`, von aussen abgerufen und per
  md5 gleich der Quelle (`762b9f5d…831d`), Titel und Alt-Text wie beim alten. Galerie andorra-hoodie (3968): nur
  Platz 9 geändert, 8572 → 8623 (32 Bilder, Hauptbild 8564). **Vorher gleich nachher:** 82 Varianten × CHF 75,
  82 × EUR 69,99, kein Angebotspreis, 72 aktiv, 10 privat; Variantenbilder und jede Variante einzeln gleich. Das alte
  Bild 8572 liegt weiter in der Mediathek. Snippet 94 war rund eine Minute an und ist wieder aus (inaktiv, 59 Zeichen,
  SHA-256-Anfang `f4cd57dd56db`). An argentina-hoodie (1787) im Shop nichts geändert.
- **Kontrolle nach dem Umhängen:** Katalog des Shops nennt den Namen mit `-1`. `alle-seiten.py` um 22:21 und 22:26, je
  zwei Abrufe: 72 von 72, 24 von 24, 12 von 12. Browser (de) 22:22–22:25, Andorra und Argentinien: 28 von 28
  Farbansichten wie Soll, Start 4 von 4, Länderkachel 4 von 4, freistehende Dateien gleich dem Repo 84 von 84,
  Überbreite 0, CHF 75.00. iPhone-Umgebung (WebKit 27.2, iPhone 14): 14 von 14 Farben. Beide Farben am Computer, in
  Handybreite und in der iPhone-Umgebung angesehen (`ersatz-belege/live_nachts_*.jpg`).
- **Nicht geprüft:** Warenkorb und Kasse (vor dem 04.01.2027 nichts bestellbar), echtes iPhone.

### Dabei gefunden: woher der alte Katalogstand nach einem Bau kommt

Der offene Punkt vom 20.12. („englische Produktseiten zeigen nach einem Deploy zuerst einen alten Katalogstand“)
liess sich **lokal nachstellen:** Der erste Abruf nach `npm run build` zeigte bei 8 Produktseiten (7 deutsche,
1 französische) noch die Galerie von vor dem Stick-Umbau. In `.next/cache/fetch-cache` lagen Katalogantworten
eines älteren Baus (Dateien vom 20. und 21.12.); der Bau nimmt sie für die vorab erzeugten Seiten, der erste
Abruf holt sie neu, der zweite stimmt. Ohne diesen Ordner gebaut, stimmt schon der erste Abruf. **Nicht behoben**
— auf Vercel liegt der Speicher nicht in diesem Ordner. Weiter gilt: nach jedem Push alle Seiten zweimal abrufen.

### Fallen von heute

- **Hochladen über „Medien hochladen“ (`media-new.php`, plupload) lehnte heute drei von vier Bildern ab:** „konnte
  nicht verarbeitet werden. Das Bild ist möglicherweise beschädigt“ — bei den drei grossen (3712 × 4608), das
  Nahbild im selben Paket ging durch. Die Dateien sind in Ordnung (im Browser dieselbe Prüfsumme wie auf der Platte,
  lesbar, 3712 × 4608; die Stick-Bilder vom 20.12. haben denselben Aufbau). Ursache nicht gefunden. **Was ging:
  jede Datei einzeln über die REST-Schnittstelle** (`POST /wp/v2/media` mit `file`, `title`, `alt_text` über
  `wp.apiFetch`, eine nach der anderen, rund 9 s je Bild) — 35 von 35 ohne Fehler, Titel und Alt-Text sitzen
  gleich. Die drei abgelehnten Versuche haben nichts hinterlassen (IDs 8490–8492 gibt es nicht, kein Name mit
  Zähler).
- **`wpApiSettings` gibt es auf `media-new.php` nicht**, `wp.apiFetch` schon.
- **Der EUR-Festpreis einer Variante kommt über `wc/v3` als Objekt, nicht als Zeichenkette** (`meta_data`,
  Schlüssel mit `regular_price_wmcp`). Wer blind `JSON.parse` darauf anwendet, liest „[object Object]“ und hält
  den Preis für kaputt. Erst den Typ prüfen.
- **Mehrere Chrome ohne Fenster nebeneinander gehen**, wenn jeder sein eigenes Profil und seinen eigenen Port hat
  (`pruefung-hoodie.mjs` legt beides je Lauf an) — sie bremsen sich aber: drei Hoodies in einer Sprache brauchten
  rund vier Minuten.

- **Wer lokal mit vorgespielten Katalogantworten baut (`fetch-ersatz.cjs`), löscht danach
  `.next/cache/fetch-cache`** — sonst trägt der nächste Bau die erfundenen Antworten weiter.
- Der rohe Vergleich „Bildadressen im HTML, in Reihenfolge“ taugt nicht: Die Seitendaten kommen in wechselnder
  Reihenfolge. Die Galerie je Farbe aus den Seitendaten lesen (`"farben":[…]`, erster Treffer mit `bilder`).

## 📄 21.12.2026 (abends): Erklär-PDF „So fliesst das Geld“ — nur lokal

**Anlass:** Labi am 21.12.2026: „eine PDF machen, so Visualisierung, wie der Cashflow, wie das Finanzielle bei
OneFam funktioniert für jemanden, der es nicht checkt.“ Vorher zur Warteliste: Produkt, Farbe und Grösse werden
dort **nicht** abgefragt („dann lassen wir so wie es ist“).

**Wo:** `docs/privat/finanzen-erklaert-21122026/` (nicht im Repo, weil Einkaufspreise und Marge darin stehen):
`OneFam-So-fliesst-das-Geld.pdf` (seit Fassung 4 elf Seiten A4), `bauen.mjs` (rechnet jede Zahl und druckt über Chrome),
`zahlen.json` (Ergebnis der Rechnung), `farben-pruefen.mjs`. Ändert sich ein Preis, eine Staffel oder der Kurs:
oben in `bauen.mjs` unter EINGABEN ändern, neu bauen, Seiten ansehen.

**Inhalt:** Weg des Geldes an einem Hoodie in die Schweiz · Ablauf der Runde 1 · Aufteilung je Empfänger ·
derselbe Hoodie nach Deutschland und die Wirkung der Stückzahl · Pool und laufende Kosten · was noch fehlt.

**Dabei aufgefallen, vor dem 04.01.2027 zu klären:**

1. **`product_costs` trägt noch die Kosten von Shirt-King** (Migration `0010`/`0011`). Der Pool würde in der
   ersten Runde mit den alten Herstellkosten und der alten Versandstaffel rechnen, nicht mit Druckstoff und
   eigenem Porto. Braucht eine neue Migration (steht schon weiter unten als Punkt, hier wieder sichtbar gemacht).
2. **Deutschland bringt je Hoodie deutlich weniger Marge als die Schweiz**, weil im Euro-Preis 19 % Umsatzsteuer
   stecken und der Euro-Preis tiefer liegt. Zahlen nur lokal in `zahlen.json`.
3. **Das Angebot von Druckstoff gilt bis 27.12.2026.** Danach stimmen die Stückpreise nur, wenn es verlängert wird.
4. **Nicht eingerechnet, weil ohne Preis:** Anlieferung nach Basel mit Verzollung, Verpackung, Rücksendungen.

**Fassung 2 (21.12.2026, spät; Labi im Material-Chat: „alles besser berechnen … realistischer darstellen“):**
jetzt sieben Seiten. Neu eingerechnet: Anlieferung vom Hersteller (Paketpreis aus dem Angebot, Zahl der Pakete
geschätzt), Verpackung (Schätzung aus dem Bericht vom 11.12.), Sweater und Shirt, Italien als Beispiel für die übrige
EU, die laufenden Kosten (Stand 01.09.2026) gegen eine ganze Runde samt der Stückzahl, ab der sie sich trägt, und die
Vorkasse samt deutscher Steuer. Berichtigt: Die Ware kommt komplett nach Rheinfelden (Entscheid 17.11.2026), den
Schweizer Teil führt OneFam selbst ein. Punkt 4 oben ist damit bis auf Rücksendungen erledigt. Die letzte Seite
nennt, was unsicher bleibt: Nachfrage (Warteliste 12.12.), Angebot läuft am 27.12. ab, Anmeldung Konstanz,
Verpackung nicht bestellt. Die erste Fassung des Skripts liegt in
`docs/privat/sicherungen/finanzen-erklaert-21122026-fassung1/`. Kopien des PDF: `~/Downloads` und iCloud-Downloads.

**Fassung 3 (21.12.2026, spät; Labi: auch Versand aus Deutschland, alle Teile, 25/50/100):** zehn Seiten. Hoodie, Sweater
und Shirt je für Schweiz, Deutschland und Italien bei 25, 50 und 100 Stück, dazu Vorkasse und Ergebnis der Runde, auch
für alle drei zusammen mit 10 % Rabatt (nur auf die Stückpreise). Fassung 2 liegt in
`docs/privat/sicherungen/finanzen-erklaert-21122026-fassung2/`.

**Fassung 4 (21.12.2026, nachts; Labi: „was hat es mit italien aufsich ich tue dort ja nichts hin schicken“, dann
„tu alle länder in die berechung mit rein und auch in die pdf also die länder die ich beliefere“):** elf Seiten.
„Beispiel Italien“ las sich, als ginge Ware nach Italien; gemeint war ein Kunde in einem anderen EU-Land. Jetzt sind
**alle 19 Lieferländer** gerechnet und im PDF: Seite 3 eine Zeile je Land, Seiten 4 bis 6 je Teil in drei Wegen
(Schweiz und Liechtenstein · Deutschland · übrige EU mit einer Zeile je Steuersatz), Seite 9 die Runde für die
16 übrigen EU-Länder. Seite 8 sagt zuerst, woher das Minus kommt (Labi: „warum mach ich minus geschäft das macht ja
garkeinen sinn“): Kein einzelner Verkauf macht Verlust, das Minus sind die laufenden Kosten von vier Monaten gegen
eine kleine Runde, und fast alles davon sind die KI-Werkzeuge, die voll bei OneFam stehen. Fassung 3 (zehn Seiten)
liegt in `docs/privat/sicherungen/finanzen-erklaert-21122026-fassung3/`. Kopien des PDF in `~/Downloads` und
iCloud-Downloads sind ersetzt.

- **Lieferländer, live am Katalog gemessen (21.12.2026):** AT BE CH CZ DE DK EE ES FI FR HR IT LI LT LU LV NL PL PT.
- **Steuersätze der 16 übrigen EU-Länder, geprüft am 21.12.2026** an der EU-Seite „VAT rules and rates“ („last checked
  13/07/2026“) und an PwC Tax Summaries (je Land geprüft zwischen 24.04. und 25.11.2026), beide gleich, keine Änderung
  zum 01.01.2027 angekündigt: LU 17 · AT, FR 20 · BE, CZ, ES, LT, LV, NL 21 · IT 22 · PL, PT 23 · EE 24 · DK, HR 25 ·
  FI 25,5. **Annahme, nicht je Land nachgeprüft:** Kleidung für Erwachsene fällt überall unter den Regelsatz.
- **Warum der Satz des Kundenlandes gilt** (Labi: „warum musss ich die steuersätze der anderen länder beachten“):
  Fernverkauf nach § 3c UStG, ohne die Grenze von 10'000 €, weil OneFam in keinem EU-Land sitzt; gemeldet über OSS.
  Steht in `docs/behoerden-mwst-zoll.md` (Konstanz, 10.11.2026: „EU-Kunden über OSS“). Die OSS-Anmeldung ist offen.
- **Liechtenstein ist wie die Schweiz gerechnet** (Schweizer Zollgebiet, gleiche Sätze, Inlandtarif der Post).
- **Innerhalb der übrigen EU ändert nur der Steuersatz etwas:** Versand, Porto, Gebühr und Hersteller sind in allen
  16 Ländern gleich. Das Skript prüft das und bricht ab, wenn es nicht mehr stimmt.
- **Nicht geprüft:** ob einzelne EU-Länder für Verpackungen eine eigene Registrierung verlangen (wie LUCID in
  Deutschland). Kosten dafür sind nirgends eingerechnet.

**Vergleich Shirt-King gegen Druckstoff (22.12.2026; Labi: „warum mache ich überhaupt verlust das darf doch
eigentlich nicht sein“ und „liegt es am teueren einfkauf … wäre es mit shirtking günstigerr und überall gewinn?“):**
gerechnet für alle 19 Länder, nur lokal: `docs/privat/finanzen-erklaert-21122026/vergleich-shirt-king.mjs` und
`vergleich-shirt-king.txt` (liest `zahlen.json`; Shirt-King aus Migration `0010` und `0012`). In Worten, Zahlen nur dort:

- **An keinem Verkauf entsteht Verlust, bei keinem der beiden Hersteller.** Das Minus im PDF ist die ganze Runde gegen
  die laufenden Kosten von vier Monaten.
- **Shirt-King wäre je Teil deutlich günstiger**, in der EU bliebe das Zwei- bis Dreifache. Der Stückpreis selbst macht beim Hoodie
  nur gut ein Drittel des Abstands aus und liegt bei 100 Stück nur noch wenig höher; der Rest sind die Siebe (einmalig,
  auf wenige Teile verteilt), die eigene Verpackung, das eigene Porto und die Anlieferung (am Hoodie nach Deutschland
  nachgerechnet, die fünf Posten ergeben den Abstand auf den Cent).
- **Auch mit Shirt-King trägt sich eine Runde nicht von selbst:** Die laufenden Kosten brauchen weiter eine
  Mindestzahl an Verkäufen, nur eine kleinere.
- **Kein gleiches Produkt:** Shirt-King druckt DTG (Hoodie in DTG wollte Labi nicht; Bilder im Shop zeigen seit
  20.12.2026 Stick), verschickt ohne eigene Verpackung, und Kunden in der Schweiz und in Liechtenstein zahlten die
  Einfuhr an der Tür — der Shop verspricht seit 06.12.2026 „kein Zoll“. PodOS ist getrennt, das Konto wird geschlossen.
- **Nebenbefund:** In keinem Land deckt die Versandpauschale des Kunden Porto und Verpackung ganz.

**Preisrecherche (22.12.2026; Labi: „was könnte ich wirklich für die teile verlangen … mit versand port und dem
produkt selbst“):** vier Recherchen plus ein zweiter Durchlauf für die Schweiz, zusammengefasst in
`docs/privat/reports/Preise für Hoodie Sweater und Shirt.md` (Notizen mit allen Quellen in
`docs/privat/research_notes/Preise für Hoodie Sweater und Shirt/`). Was bei welchem Preis bleibt, rechnet
`docs/privat/finanzen-erklaert-21122026/preis-szenarien.mjs` (nimmt den Rechenteil von `bauen.mjs`, Ausgabe `.txt` daneben).
**An den Preisen im Shop ist nichts geändert; die gültigen stehen weiter in CLAUDE.md.**

- **Gelesene Regelpreise, Schweiz (nur sechs Marken geprüft):** Hoodie Edelvetica 84.90, Colorful Standard 89, Tarzan 98,
  Armedangels 129, Pegador bei Breuninger 80 bis 90 · Sweater Alprausch 59.95, Tarzan 89 bis 98, Pegador 70 bis 80 ·
  T-Shirt Tarzan 29 bis 59, Edelvetica 49.90, Pegador 40 bis 50. Versand: Tarzan 9.00, Edelvetica 6.90, Armedangels 5.45;
  gratis ab 120 bis 150. NIKIN (79.90) nur aus Suchtreffern, nicht geprüft.
- **Deutschland (zehn Marken geprüft):** Hoodie Päfjes 69,90, Pegador 69,95 bis 79,95, Hafendieb 79, Colorful Standard 80,
  LFDY 85 bis 89, Armedangels 99,90 · Sweater 54,90 bis 89,90 · T-Shirt 29 bis 39,95. Versand meist 4,90 bis 5,90 €,
  Österreich 7,95 bis 8,90 €.
- **Herkunfts-Marken:** Illyrian Bloodline (Albanien) regulär Hoodie 69,90 bis 99,90 €, Sweater 69,90 bis 79,90 €, T-Shirt
  44,90 bis 64,90 €, aber fast alles dauerhaft in Aktion; Daily Paper 119,95 / 99,95 / 59,95 €.
- **Preisniveau Kleidung und Schuhe (Eurostat 2024, EU = 100):** Schweiz 138,7, Deutschland 101,2.
- **Nicht belegt:** Marktplätze und Verbands-Shops (nicht abrufbar), Aufpreis für Stickerei, Wirkung von Vorbestellung und
  Wartezeit, wie viele Kunden bei höherem Preis abspringen, eigene Preise für die übrige EU.
- **Empfehlung an Labi (sein Entscheid, nichts umgesetzt):** eine Stufe höher — CHF 85 / 75 / 45 und 79,99 / 69,99 / 39,95 €;
  Versand Schweiz CHF 9 und übrige EU 15 € lassen, Deutschland 5,90 € möglich. Der Bericht der Recherche schlug für die
  übrige EU 12,90 € vor; nachgerechnet kippt damit die kleinste Runde im Land mit dem höchsten Steuersatz ins Minus,
  deshalb im Bericht berichtigt. Ebenfalls berichtigt: Der Bericht hatte die Restbeträge für Deutschland und EU als Euro
  bezeichnet, die Rechnung führt sie in Franken.
- **Wer die Preise ändert, zieht nach:** EUR-Festpreise je Variation, Snippet 11 (feste Zeichenketten), CLAUDE.md,
  `docs/REGEL-preise.md` und `bauen.mjs`.

**⚠️ Fehler beim Sichern, behoben (21.12.2026, 23:33 bis 23:56):** Ich wollte die Zehn-Seiten-Fassung sichern und habe
dafür `…-fassung2/` genommen. Den Ordner gab es schon: Die Material-Sitzung hatte dort um 22:48:44 die
Sieben-Seiten-Fassung gesichert (`bauen.mjs`, `zahlen.json`). Mein `cp -p` hat beide überschrieben. Zurückgeholt aus
den Bausteinen dieser Sitzung (Zwischenordner `072428563262`: `teil-a.mjs`, `teil-c.mjs`, `teil-e.mjs`, `flick.py`,
`flick2.py`) und `…-fassung1/bauen.mjs`, zusammengesetzt mit demselben Befehl wie damals. **Nachweis:** dieselben
Zeilennummern wie im Protokoll von damals (243, 251); der Bau gibt dieselben Zahlen aus und hat sieben Seiten; und
wendet man auf den Nachbau die Änderungen der Fassung 3 an (`um.py`, `f3.py`), kommt Byte für Byte die echte Fassung 3
heraus (md5 `a93ed7107e4e0b6b11367000ee2cb0fc`). Dieser letzte Vergleich deckt die Seiten 1 und 3 bis 5 der
Sieben-Seiten-Fassung nicht ab, weil Fassung 3 sie ganz ersetzt; dort stützt sich der Nachbau auf die Bausteine.
`…-fassung2/` enthält jetzt den Nachbau samt PDF (Zeitstempel 23:56 statt 22:48), `…-fassung3/` die Zehn-Seiten-Fassung.
**Regel daraus:** vor dem Sichern nachsehen, ob der Zielordner schon existiert, und `cp -n` nehmen.

## 🖼️ 21.12.2026: Fenster der Warteliste zeigt das Zeichen gross

**Anlass:** Labi am 21.12.2026: Wer auf der Übersicht ein Land antippt, bekommt das Fenster mit dem E-Mail-Feld,
„aber sieht nicht nochmal das Motiv in der richtigen Grösse … Es geht irgendwie so unter. Und auf dem Handy ist
es sowieso dann schwierig zu sehen.“ Im Fenster stand bisher nur Text, kein Bild.

**Geändert:** nur `components/shop/LaenderWand.tsx` (Begründung im Kopfkommentar). Keine neuen Texte, keine
neuen Bilder — das Fenster nimmt die grosse Kachel `public/shop/zeichen/<id>.webp`, die auch die Seite des
Landes zeigt, und den vorhandenen Bildtext `shop_laender.wunsch_bild_alt`.

| | vorher (live) | neu (lokal) |
|---|---|---|
| Handy 390 × 664 | Fenster 352 × 489, kein Bild | Fenster 352 × 648, Bild oben: Ausschnitt 192 × 240, um 1,3 vergrössert |
| Bildschirm 1440 × 900 | Fenster 480 × 462, kein Bild | Fenster 864 × 474, Bild links 360 × 416 (ganz, ohne Vergrösserung) |

- **Am Handy gibt nur das Bild nach.** Es nimmt, was an Höhe übrig bleibt (höchstens 19rem, mindestens 9.5rem).
  E-Mail-Feld und Knopf sind in allen gemessenen Fällen ohne Scrollen zu sehen.
- **Warum 1,3 am Handy geht:** Das Gesicht sitzt in allen 250 Kacheln zwischen 19,5 und 78 % der Breite und
  zwischen 20,4 und 79,2 % der Höhe (am Garn jeder Datei gemessen). Bei 1,3 bleiben 11,5–88,5 % sichtbar.
- **Die grosse Kachel lädt erst beim Öffnen** (144–247 KB); bis dahin steht die kleine aus der Wand dahinter.
- **Nach dem Eintrag entfällt der Satz „Trag dich ein …“.** Mit ihm scrollte das Fenster am Handy um 63 px,
  der letzte Link war abgeschnitten. Das ist die einzige Änderung am Inhalt.
- **„Bald verfügbar“ (Logo White, Logo Pink)** zeigt im Fenster das Kartenbild aus dem Shop.

**Gemessen (lokal, Chrome ohne Fenster, 30 Fälle):**

| Fall | Bildausschnitt | scrollt | Knopf unten / Fenster unten |
|---|---|---|---|
| de 390 × 664 Schweiz | 192 × 240 | 0 | 603 / 656 |
| de 375 × 553 Schweiz | 122 × 152 | 23 px | 515 / 545 |
| de 360 × 640 Schweiz | 154 × 192 | 0 | 579 / 632 |
| de 430 × 750 Schweiz | 243 × 304 | 0 | 678 / 731 |
| fr 390 × 664 Suisse | 176 × 220 | 0 | 603 / 656 |
| es 390 × 664 Suiza | 163 × 204 | 0 | 587 / 656 |
| en 390 × 664 Switzerland | 192 × 240 | 0 | 603 / 656 |
| de 390 × 664 Südgeorgien und die Südlichen Sandwichinseln | 122 × 152 | 16 px | 619 / 656 |
| fr 390 × 664 Géorgie du Sud-et-les Îles Sandwich du Sud | 122 × 152 | 36 px | 639 / 656 |
| es 390 × 664 República Democrática del Congo | 122 × 152 | 8 px | 595 / 656 |
| en 390 × 664 Saint Helena and Ascension and Tristan da Cunha | 122 × 152 | 52 px | 655 / 656 |
| de 768 × 1024 Schweiz | 289 × 416 | 0 | 680 / 749 |
| de 1024 × 768 und 1440 × 900 Schweiz | 360 × 416 | 0 | 552 / 621 und 618 / 687 |
| de 1440 × 900 Südgeorgien … | 360 × 468 | 0 | 648 / 713 |
| de 844 × 390 (Handy quer) | 314 × 416 | 100 px | 413 / 382 — Knopf erst nach Scrollen |
| nach dem Eintrag, 390 × 664: de / fr / es / en | 138 × 173 / 142 × 177 / 142 × 177 / 191 × 239 | 0 | — |
| nach dem Eintrag, de 375 × 553 | 122 × 152 | 90 px | — |
| nach dem Eintrag, de 1440 × 900 | 360 × 416 | 0 | — |

- **Tastatur (1440 und 390 px):** Tab läuft Schliessen → „Mehr über die Schweiz“ → E-Mail → Knopf → Schliessen;
  Escape schliesst; Klick auf den dunklen Rand schliesst. Beim Öffnen liegt der Fokus auf dem Fenster selbst.
- **Seite nie breiter als der Bildschirm** (alle Fälle). `npx tsc --noEmit` sauber, `npm run lint` ohne Fehler
  (sechs bekannte `<img>`-Hinweise), `npm run build` ok.
- **Der Zustand „eingetragen“ ist ohne echten Eintrag gemessen:** `fetch` war in der Seite ersetzt, die Adresse
  der Warteliste zusätzlich im Netz gesperrt. An den Shop ging nichts.

**Fallen:**
- **Eine ovale Maske blendet die Enden der Brauen aus.** Erste Fassung: `radial-gradient(ellipse closest-side …)`
  — die äusseren Brauen wurden blasser. Jetzt zwei Masken ineinander, eine je Richtung, je 8 % Auslauf.
- **Ohne Sprachpräfix entscheidet im Test die Browsersprache des Rechners.** `/shop-by-country` kam zweimal auf
  Deutsch bzw. Spanisch statt Englisch; das Messskript setzt jetzt das Cookie `NEXT_LOCALE`.

- **Bau ohne Schalter** (`NEXT_PUBLIC_SHOP_AUF_ONEFAM=0`, Port 3018): `/de` 200 · `/de/irgendwas` 404 ·
  `/de/shop-by-country` 404 · `/de/switzerland` 404 · `/de/albania` 404 · `/de/widerruf` 200 · `/fr` 200.
  Der Bau ohne Zwischenspeicher meldet „Compiled with warnings“ — das ist der Hinweis von
  `@supabase/supabase-js` zur Edge-Laufzeit, er kommt auch ohne diese Änderung. `.next` steht danach ohne Schalter.

**In WebKit geprüft (Labi: „teste doch mal selber mit dem iPhone“):** Auf dem Mac ist kein Xcode, also kein
iPhone-Simulator (`xcrun simctl` fehlt). Genommen ist WebKit 27.2 über Playwright — die Browser-Maschine von
Safari — mit den Gerätewerten des iPhones (Bildschirm, Pixeldichte, Kennung, Berührung statt Maus).

| Gerät | Bildschirm | Kachel in der Wand | Bild im Fenster | scrollt | Feld oben–unten / Knopf unten / Fenster unten |
|---|---|---|---|---|---|
| iPhone SE (3. Gen.) | 375 × 667 | 106 × 133 | 194 × 243 | 0 | 492–542 / 606 / 659 |
| iPhone 13 mini | 375 × 629 | 106 × 133 | 164 × 205 | 0 | 454–504 / 568 / 621 |
| iPhone 14 | 390 × 664 | 111 × 139 | 192 × 240 | 0 | 489–539 / 603 / 656 |
| iPhone 15 Pro | 393 × 659 | 112 × 140 | 188 × 235 | 0 | 484–534 / 598 / 651 |
| iPhone 15 Pro Max | 430 × 739 | 125 × 156 | 243 × 304 | 0 | 559–609 / 673 / 726 |
| iPhone 14 quer | 750 × 340 | 226 × 283 | 122 × 152 | 212 px | 377–427 / 491 / 332 — Feld erst nach Scrollen |
| iPad mini | 768 × 1024 | 165 × 206 | 289 × 416 (zwei Spalten) | 0 | 566–616 / 680 / 749 |
| iPhone 14, fr / es / en | 390 × 664 | 111 × 139 | 176 × 220 / 163 × 204 / 192 × 240 | 0 | Knopf 603 / 587 / 603, Fenster 656 |
| iPhone 14, Südgeorgien … | 390 × 664 | 111 × 139 | 122 × 152 | 16 px | 481–531 / 619 / 656 |
| iPhone 14, Belgien · Logo White | 390 × 664 | 111 × 139 · 169 × 211 | 192 × 240 | 0 | 489–539 / 603 / 656 |

- **Ablauf mit Berührung (iPhone SE, iPhone 14 de und fr):** Kachel antippen → Fenster offen; Feld antippen →
  Fokus im Feld, Zoom bleibt 1; tippen, absenden → „eingetragen“ ohne Scrollen (Bild 141 × 176 / 138 × 173 /
  142 × 177, letzter Link unten 633 / 630 / 630 bei Fenster 659 / 656 / 656); Kreuz schliesst; neu geöffnet ist
  das Feld leer; Tipp auf den dunklen Rand schliesst. Keine Skriptfehler. An den Shop ging nichts.
- **Schrift im E-Mail-Feld 16 px** — darunter zoomt Safari auf dem iPhone beim Antippen in die Seite.
- **⚠️ Fund in WebKit, den Chrome nicht zeigt: ein blauer Fokusrahmen um das ganze Fenster.** Beim Öffnen liegt
  der Fokus auf `<dialog>` selbst, WebKit zeichnet `outline: auto 3px`. **Das ist heute schon live so**
  (onefam.ch, iPhone 14 und Safari am Mac: `:focus-visible` wahr, Umriss `auto 3px`). Behoben mit `outline-none`
  am Fenster; danach Umriss `none`, Knöpfe und Feld behalten ihren Rahmen.
- **Was diese Umgebung nicht hat:** die Bildschirmtastatur und die Leisten von Safari. Beides braucht ein echtes
  iPhone oder Xcode (App Store, Labis Anmeldung).

**Freigabe:** Labi am 21.12.2026: „ok alles klar alles umsetzen und puschen life pushen auch bei pink motiv
main logo motiv etc“. Verstanden als: dasselbe auch für die Karten der Signature-Reihe.
- **Logo White und Logo Pink** („Bald verfügbar“) öffnen das Fenster und zeigen darin ihr Kartenbild gross
  (in WebKit gemessen: iPhone 14 Ausschnitt 192 × 240, Bildschirm 1440 px 360 × 416, kein Scrollen, kein Umriss).
  Logo Pink zeigt das pinke Zeichen, Logo White das Foto des Paars — so wie die Karte selbst.
- **Logo Black und OneFam Logo** haben Produkte; ihre Karten sind Links auf `/de/logo-black` und
  `/de/onefam-logo`, dort gibt es kein Fenster. Nicht angefasst.
- **Alle 250 Länder haben ihre grosse und ihre kleine Kachel** (Kennungen aus `lib/shop/laender.ts` gegen die
  Dateien geprüft: 0 fehlen, 0 überzählig; gross 144 176–247 232 Bytes, im Mittel 193 371).

### Live-Kontrolle nach dem Push

`git push origin main` um 18:50:55, `0b11c00..6b13910` (drei Commits: `0006303` Stand der Vormittagsarbeit,
`1205c57` Fenster, `6b13910` Stand). Neuer Bau live um 18:52:05 (64 s).

- **Vor dem Push, Bau ohne Schalter:** `/de` 200 · `/de/irgendwas` 404 · `/de/shop-by-country` 404 ·
  `/de/switzerland` 404 · `/de/albania` 404 · `/de/produkt/albania-hoodie` 404 · `/de/warenkorb` 404 ·
  `/de/kasse` 404 · `/api/shop/warenkorb` 404 · `/de/widerruf` 200 · `/de/datenschutz` 200 · `/fr` 200 · `/es` 200.
- **Live:** `/de` 200 · `/de/irgendwas` 404 · `/de/shop-by-country` 200 · `/de/switzerland` 200 · `/de/albania` 200 ·
  `/de/widerruf` 200 · `/fr` 200 · `/es` 200 · `/` 307.
- **`alle-seiten.py`:** 72 von 72 Produktseiten beim 1. und 2. Abruf wie der Katalog, 0 `InStock`; 24 von 24
  Kollektionsseiten; vier Übersichten mit 8 von 8 Stick-Hauptbildern.
- **Bilder aller Länder live:** 500 Adressen abgefragt (250 grosse, 250 kleine Kacheln), 500 mit 200, Grösse und
  Typ bei allen wie die Datei im Repo.
- **WebKit, live:** dieselben Werte wie lokal in allen 13 Fällen (Tabelle oben), keine Skriptfehler; Ablauf mit
  Berührung auf iPhone SE, iPhone 14 de und fr bis „eingetragen“ ohne Scrollen; Logo White und Logo Pink zeigen
  ihr Kartenbild (192 × 240 am iPhone 14, 360 × 416 bei 1440 px); **Umriss des Fensters `none`** auf iPhone 14 und
  in Safari am Mac (vorher `auto 3px`).
- **Chrome, live:** 390 × 664 de Bild 192 × 240, Knopf 603 / Fenster 656; fr Bild 176 × 220; 1440 × 900 Fenster
  864 × 474, Bild 360 × 416; Tab läuft Schliessen → Link → E-Mail → Knopf → Schliessen, Escape und Klick auf
  den Rand schliessen.

**Offen:** Nicht geprüft ist die Bildschirmtastatur auf einem echten iPhone. Handy quer bleibt eng. Die Seite des Landes (`WunschLand.tsx`) ist nicht angefasst — dort steht
das Zeichen schon gross, das E-Mail-Feld aber ganz unten ohne Bild daneben.

Skript, Messwerte und alle Bilder nur lokal: `docs/privat/fenster-zeichen-21122026/`
(`vergleich-vorher-nachher.png` zeigt heute und neu nebeneinander; `webkit/iphone.mjs` ist die iPhone-Prüfung,
`webkit/iphone-webkit-vergleich.png` ihr Bild). WebKit liegt in `~/Library/Caches/ms-playwright` (312 MB).

## ♿ 21.12.2026: Vier Fehler aus der Designkritik behoben — Fusslinks, Handymenü, Ländersuche, Sprung zum Versand

**Anlass:** Labi legte eine Designkritik vor (`OneFam-Designcheck.md`, 20 Befunde F1–F20, nur Deutsch geprüft; Kopie
nur lokal in `docs/privat/designkritik-21122026/`). Vier Befunde sind Fehler ohne Gestaltungsentscheid; Labi am
21.12.2026: „ja, behebe die vier fehler und pushe sie gleich“. **Die übrigen 16 sind nicht angefasst** (Liste unten).

| Befund | Datei | was |
|---|---|---|
| F2 Fusslinks | `components/SiteFooter.tsx` | Die fünf Links der Spalte „Seiten“ (`#hero`, `#about`, `#werte`, `#philosophie`, `#faq`) hängen jetzt an `homePath(locale)` — wie im Kopf (`Nav.tsx`). Die Texte in `messages/` sind unverändert. |
| F16 Handymenü | `components/Nav.tsx` | Geschlossen ist der Überzug `inert`. Öffnen setzt den Fokus auf „Schliessen“, Kreuz und Escape (neu) bringen ihn zum Menüknopf zurück; der Menüknopf trägt `aria-expanded`. Ein Klick auf einen Menüpunkt holt den Fokus bewusst **nicht** zurück. |
| F12 Ländersuche | `components/shop/LaenderWand.tsx`, `app/[locale]/shop-by-country/page.tsx` | Neues Feld `auch` (Namen der übrigen Sprachen, ohne Doppelte); `trifft` vergleicht sie mit. Gezeigt wird weiter nur der Name der Seitensprache. |
| F18 Sprung | `components/shop/ProduktAnsicht.tsx` | `zeigeReiter` setzt den Fokus auf den gewählten Reiter (gilt für „zzgl. Versand“ und „Grössentabelle“) und holt ihn am schmalen Handy in die Leiste. |

### Gemessen — vorher an der Live-Seite, nachher am lokalen Bau (Chrome ohne Fenster, Zeitzone Zürich)

- **F2, HTML, 4 Sprachen × 8 Seiten mit Fusszeile** (Start, Übersicht, Albanien, Schweiz, Albanien-Hoodie, Warenkorb,
  Widerruf, Kasse): vorher **32 von 32 Seiten mit fünf nackten Sprungmarken**, nachher **0 von 32** (`/de#faq`,
  `/fr#faq`, `/es#faq`, englisch `/#faq`). `/join` hat keine Fusszeile, die Rechtstexte haben eine ohne diese Links.
- **F2, geklickt:** vorher `/de/shop-by-country#faq`, Ziel nicht auf der Seite (5 von 5). Nachher bei 1440 px 6 von 6
  am Ziel (Ziel 64 px unter dem Rand, `#hero` bei 0), bei 390 px 7 von 7 (56 px): de 2, fr 1, es 1, en 3. Auf der
  Startseite selbst bleibt es ein Sprung ohne Neuladen. **Die Seite scrollt weich: Das Ziel steht erst nach 2 bis
  6 s** — wer früher misst, sieht 4 000 bis 8 000 px und hält es für einen Fehler.
- **F16, 390 und 360 px, `/de` und `/de/shop-by-country`:** vorher nicht `inert`, **14 von 76 Tab-Schritten** im
  unsichtbaren Menü (die sieben Einträge, im Lauf zweimal). Nachher `inert`, **0 von 62** (Start) und **0 von 104**
  (Übersicht). Eingabetaste auf dem Menüknopf: Menü offen, Fokus auf „Menü schliessen“, sechsmal Tab erreicht die
  übrigen sechs Einträge; Escape und Kreuz: Menü zu, Fokus auf „Menü öffnen“. Menüpunkte „Shop“ und „Häufige
  Fragen“ führen weiter wie vorher (`/de/shop-by-country`, `/de#faq` bei 56 px). Seite nie breiter als der Bildschirm.
- **F12:** deutsche Seite vorher „Suisse“, „Suiza“, „Alemania“, „Allemagne“, „Espagne“, „États-Unis“ je kein
  Treffer; nachher Schweiz, Schweiz, Deutschland, Deutschland, Spanien, Vereinigte Staaten (+ Amerikanische
  Jungferninseln). „Albanie“ → Albanien (unter „Jetzt verfügbar“). Französische Seite „Schweiz“ → Suisse, spanische
  „Schweiz“ → Suiza, englische „Schweiz“/„Suisse“/„Suiza“ → Switzerland (vorher je kein Treffer). **„Svizzera“
  findet weiter nichts — Italienisch gibt es auf der Seite nicht.** Mehr Beifang bei kurzen Eingaben: „al“ 29 → 35
  Länder, „land“ 34 → 35. Leere Suche unverändert (24 sichtbar, vier verfügbar).
  `/de/shop-by-country`: 332 720 → 341 552 Bytes (+8 832).
- **F18, Albanien-Hoodie, 1440 / 390 / 360 px:** vorher blieb der Fokus auf „zzgl. Versand“, das nächste Tab ging
  auf „Bild 1 von 7“ (oben). Nachher Fokus auf `reiter-versand`, gewählt, Feld sichtbar, Reiter 96 px unter dem
  Rand und ganz in der Leiste; das nächste Tab geht auf „Versandübersicht“ im Text. **„Grössentabelle“ nicht
  gemessen:** Der Knopf steht bei der Grössenwahl, und die gibt es vor dem Start der Runde nicht (dieselbe Funktion).
- **Bau:** `tsc` sauber, Lint ohne Fehler (die bekannten sechs Hinweise zu `<img>`). Bau **ohne** Schalter:
  `/de` 200 · `/de/irgendwas` 404 · `/de/produkt/albania-hoodie` 404 · `/de/shop-by-country` 404 · `/de/albania`
  404 · `/de/warenkorb` 404 · `/de/kasse` 404 · `/api/shop/warenkorb` 404 · `/de/widerruf` 200 · `/de/datenschutz`
  200; Fusslinks dort ebenfalls mit Startseite davor.

Skripte und Ausgaben nur lokal: `docs/privat/designkritik-21122026/` (`fuss.py <basis>` = Fusslinks im HTML,
`probe.mjs <basis>` = alle vier im Browser, `probe-fusslinks.mjs` = Fusslinks geklickt bei 390 px,
`probe-menuepunkte-fusslinks.mjs` = Menüpunkte und Fusslinks mit langer Wartezeit).

### Live-Kontrolle nach dem Push (21.12., 16:53, `2546b24..0b11c00`; neuer Bau live um 16:54:56, nach 73 s)

- **`alle-seiten.py`:** 72 von 72 Produktseiten **schon beim ersten Abruf** wie der Katalog, beim zweiten ebenso;
  nie `InStock`; 24 von 24 Kollektionsseiten, vier Übersichten mit den acht Stick-Hauptbildern. Am Shop war seit
  dem letzten Bau nichts geändert — der alte Katalogstand kam nicht zurück.
- **F2:** 40 Seiten abgerufen, alle 200; **32 von 32 mit Fusszeile tragen die fünf Links mit Startseite davor, 0
  nackte.** Geklickt bei 1440 und 390 px je 3 von 3 am Ziel (64 / 56 px; nach 1 s noch 265 bis 6 150 px, nach 3 s da).
- **F16 (390 und 360 px, `/de` und Übersicht):** `inert`, 0 von 62 und 0 von 104 Tab-Schritten im Menü;
  Eingabetaste öffnet, Fokus auf „Menü schliessen“; Escape und Kreuz schliessen, Fokus auf „Menü öffnen“.
  Menüpunkt „Häufige Fragen“ → `/de#faq` bei 56 px. **Menüpunkt „Shop“ von der Startseite: Die Adresse wechselte
  erst zwischen 6 und 9 s** (von `/de/albania` aus zwischen 1 und 3 s; lokal 2,5 bis 4 s). Einen Vorher-Wert über
  3 s hinaus gibt es nicht (dort stand vorher wie nachher noch `/de`) — **nicht untersucht**, ob das am Chrome
  ohne Fenster liegt oder ob die Übersicht von der Startseite aus wirklich so lange braucht.
- **F12:** dieselben Treffer wie lokal (Suisse, Suiza → Schweiz usw., „Svizzera“ nichts); `/de/shop-by-country`
  340 925 Bytes (vorher 332 720).
- **F18:** 1440 / 390 / 360 px Fokus auf `reiter-versand`, Reiter 96 px unter dem Rand, nächstes Tab
  „Versandübersicht“.
- `/de` 200 · `/de/irgendwas` 404 · `/de/widerruf` 200.

Ausgaben: `live-vorher.txt`, `live-nachher.txt`, `live-nachher-fuss.txt`, `live-nachher-menuepunkte-fusslinks.txt`,
`alle-seiten-nach-push.txt` im selben Ordner. **Dieser Absatz ist lokal und noch nicht gepusht.**

**Fallen dabei:**

- Die Eingabetaste über das Fernsteuer-Protokoll löst nur mit `text: '\r'` einen Klick aus; ohne das „geht“ kein
  Knopf, und die Prüfung meldet einen Fehler, den es nicht gibt.
- Vor dem Klick mit Koordinaten sofort scrollen (`behavior: 'instant'`) — sonst trifft der Klick daneben.
- Hydration abwarten (am Menüknopf hängt `__reactProps…`), nicht eine feste Pause.
- Der Lauf blieb zweimal stehen, während der Mac schlief. `sende` braucht eine Zeitgrenze, der Lauf auch.

### Nicht angefasst — Entscheide bei Labi

- **Schon bekannt:** F8 (Signature-Bilder im hellen Kasten, offen seit 22.11.).
- **Gegen frühere Entscheide:** F9 (Tragebild statt Zeichen; Labi wählte am 22.11. das Zeichen gross), F15 (Gold
  statt Markenverlauf; der Verlauf ist die eine Quelle für „Join the Fam“), F3 (55 % Abdunkelung des Videos ist
  Absicht), F17 (Video läuft mit Absicht auch bei reduzierter Bewegung — eine Pausentaste wäre trotzdem richtig).
- **Vor dem 04.01.2027 sinnvoll:** F1 (Starttermin beim Preis und auf der Kachel; nur das Datum aus dem Shop
  zeigen, keinen fünften Ort für die Bedingungen schaffen), F4 (Preiszeile der Kollektion steht neben dem Hoodie-Bild).
- **Hauptidee Porträt:** gut, aber kein „Zürich, Tirana“ unter einem KI-Modell — das wäre eine erfundene Biografie.
- **Nicht nachgemessen:** die Pixelwerte der Kritik (989 px bis zum Vorbestellhinweis, über 10 000 px Startseite,
  Kontrast 4,4 zu 1, Grössentabelle bis XL), F5–F7, F10, F11, F13, F14, F19, F20.
- F18 „Rückweg anbieten“ ist nicht gebaut (bräuchte einen neuen Text in vier Sprachen); Umschalt+Tab führt zurück.

## 🧵 20.12.2026: Stick-Bilder für Shirt und Sweater — alle acht Produkte sind live und in jeder Farbe geprüft

**Auftrag (Labi, 20.12.2026):** die 200 neuen Stick-Bilder (Shirt und Sweater für Albanien, Afghanistan, Andorra,
Argentinien) in Shop und Seite einbauen, schwebend auf Schwarz; zuerst nur den Albanien-Sweater, Bilder zeigen,
**auf Labis Ja warten**, dann die übrigen sieben. Hochladen und Livestellen freigegeben. Material und Reihenfolge:
`~/Projekte/onefam-material/mockups/modellbilder-stick-09122026/` (`UEBERGABE-web.md`, `shop_reihenfolge.json`),
schwebende Fassungen: `…/schwebend-stick-17122026/`.

**✅ Wo es steht (20.12., nachts): fertig.** Labi hat am 20.12. Ja gesagt („ja, die übrigen sieben auch und
pushen“). Die Seite ist gepusht (`8cb993b..0846855`, darin die Bildadressen der Produktdaten), **alle acht Produkte
sind im Shop umgehängt und auf onefam.ch in vier Sprachen live**, jede der 50 Farben ist gemessen und angesehen
(Abschnitt „Die übrigen sieben Produkte live“ unten).

**Nachtrag 20.12., 21 Uhr — Schlussprüfung:** Der Material-Chat hat 11 Bilder korrigiert (Stoff, Form, Weiss).
**Im Shop und auf der Seite sind sie ersetzt, live und nachgemessen** (Push `0846855..d46f451` nach Labis Ja).
Alles dazu im Abschnitt „Schlussprüfung: 11 Bilder ersetzt“ unten. Lokal und noch nicht gepusht: nur der Absatz
„Zweiter Push“ dort.

**Nachtrag 20.12., 23:30 Uhr — Fleckenkorrektur:** Der Material-Chat hat die Stoffflecken am Argentinien-Sweater
der Frau herausgenommen (Aqua Blue, Mindful Blue, Red, Black). **Im Shop und auf der Seite sind die vier Bilder
ersetzt, live und nachgemessen** (Shop: neue IDs 8485–8488; Seite: Push `12d06fd..8eee267` nach Labis Ja). Alles
dazu im Absatz „Fleckenkorrektur eingebaut“ unten. Lokal und noch nicht gepusht: nur der Absatz „Live-Kontrolle
nach dem Push“ dort.

### Reihenfolge — damit live nie ein neues Bild im hellen Kasten steht

1. **Seite zuerst pushen** (kennt die neuen Namen, bevor der Shop sie liefert). ← erledigt
2. Bilder in die Mediathek laden (unsichtbar). ← erledigt: 200 von 200
3. Echte Adressen gegen `stamm()` prüfen. ← erledigt: 150 von 150 freistehenden Namen an 3 000 Adressen
4. Erst dann Galerie, Produktbild und Variantenbilder umhängen. ← erledigt für alle acht

**Nie Schritt 4 vor Schritt 1:** Die Live-Seite von heute erkennt `_Stick` nicht (heller Kasten), findet Schwarz
nicht (`_Black_` statt `_schwarz_`, die vier Bilder hingen dann an jeder Farbe) und stellt das freihängende Teil
nach vorn.

### Was an der Seite geändert ist (lokal)

| Datei | was |
|---|---|
| `public/shop/schwebend/` | 300 neue Dateien (150 × gross 1200 × 1490, 150 × klein 240 × 298, alle mit Durchsichtigkeit; md5 gleich dem Material), zusammen 15,8 MB; Ordner jetzt 344 Dateien |
| `lib/shop/schwebebilder.ts` | 150 Namen dazu (172 im Ganzen); `stamm()` erkennt `_Stick` samt Zähler, `-scaled`, Grösse; `istStickBild()`; die 50 Nahbilder stehen bewusst nicht in der Liste |
| `lib/shop/farbbilder.ts` (neu) | Regel „welches Bild gehört zu welcher Farbe“ aus `katalog.ts` herausgezogen und geändert: **Reihenfolge der Galerie im Shop** statt „Variantenbild vorn“; Schwarz als `schwarz` **und** `Black`; neu das **Musterbild** je Farbe (= Variantenbild, das freihängende Teil) |
| `lib/shop/katalog.ts`, `typen.ts` | benutzt die Regel; `Farbe.muster`; **Kachelbild der Länderseite: ein Stick-Produktbild des Shops geht dem Eintrag in `kachelbilder.ts` vor** |
| `components/shop/ProduktAnsicht.tsx`, Produktseite (Schema) | Farbwahl und Produktdaten nehmen das Musterbild statt des ersten Galeriebildes |
| `lib/shop/schwebebilder.test.ts`, `farbbilder.test.ts` (neu) | 23 und 15 Prüfungen, in `CLAUDE.md` unter Befehle |

**Entscheidungen dabei (die Übergabe überliess sie mir; Labi sieht sie an den Bildern):**

- **Variantenbild bleibt das freihängende Teil** der Farbe (wie im Runbook). Daran hängen Farbwahl, Warenkorb und
  Bestellmail. Die Galerie je Farbe beginnt trotzdem mit dem Modell (Modell, Modell, Nahbild, freihängend), weil
  jetzt die Galerie-Reihenfolge des Shops gilt.
- **Alte Bilder werden nur aus den Galerien genommen, nicht gelöscht** (wie am 06.12. bei den Shirts).
- **Alt-Texte** nach dem bisherigen Muster, deutsch: „Albanien Sweater Eco Heather – Mann frontal / Frau frontal /
  Stick Nahaufnahme / freihängend“.
- **Kachel der Länderseite** zeigt bei Shirt und Sweater künftig das Hauptbild des Produkts (laut Übergabe das
  Modell in der Farbe mit dem am besten sichtbaren Stick). Dank der Regel in `katalog.ts` schaltet jedes Produkt
  mit dem Umhängen im Shop um — **für die übrigen sieben Produkte ist kein weiterer Push nötig.**

### Gemessen

- **Neue Regel gegen die alte, am Katalog von heute:** 18 Produkte, 128 Farben — bei allen steht das Variantenbild
  ohnehin vorn, **0 Abweichungen**.
- **Lokaler Bau gegen live** (`/de/produkt/…`, Galerien aus den Seitendaten gelesen): 18 von 18 gleich,
  128 Farben, 586 Bilder; Musterbild = erstes Bild bei allen (heutiger Stand). 6 Kollektionsseiten und
  `/de/shop-by-country` (257 Bilder) gleich.
- **Bau ohne Schalter:** `/de/irgendwas` 404, `/de/produkt/albania-sweater` 404, `/de` 200, `/de/widerruf` 200.
  `tsc` sauber, Lint ohne Fehler.
- **Abgleich Material:** `shop_reihenfolge.json` 200 Bilder, 0 fehlen, keine doppelten Namen; 50 Farben, je Produkt
  dieselben wie im Shop (Albanien Shirt 6 / Sweater 10, Afghanistan 6 / 9, Andorra 3 / 7, Argentinien 2 / 7);
  150 freistehende Namen, jeder mit grosser und kleiner Datei.

### PodOS und Variantenbilder (vor dem Hochladen geprüft)

Es gibt keine Synchronisierung mehr: **kein PodOS-Plugin** (13 aktive, dieselben wie am 08.11.), **ein Webhook**
(Nr. 4, an onefam.ch), **ein REST-Schlüssel** (nur Lesen, „Claude Code lokal“). Nichts überschreibt Variantenbilder.

### Albanien-Sweater (2722): hochgeladen

- **Vorher:** 70 Galeriebilder (erstes `…_Sweater_schwarz_Freihaengend_4k-1`, ID 7095), 94 Varianten, alle
  veröffentlicht, alle CHF 65; Variantenbild je Farbe das freihängende 4k-Bild. Vollständig abgelegt:
  `docs/privat/shop-snippets/stick-bilder-20122026/katalog-vorher/` (alle acht Produkte, Katalog vom 20.12.).
- **Hochgeladen:** 40 Bilder, **IDs 8250–8289** (8285–8289 = Eco Heather ×4 und Aloe Mann; **neun davon am Abend
  ersetzt, jetzt 8290–8298, siehe Nachtrag**), Ordner `2026/12`,
  Namen unverändert (kein Zähler, kein `-scaled`), Modell und freihängend 3712 × 4608, Nahbild 1600 × 2000;
  gross `-825x1024` (Nahbild `-819x1024`), klein `-300x300`. **Alle 40 Originale md5-gleich mit dem Material**,
  Titel = Dateiname, Alt-Texte wie oben. In der Mediathek vorher 0 Treffer für `_Stick`, jetzt 40.
- **Snippet 94** (volle Auflösung) war dafür an und ist **wieder aus** — beides per REST nachgelesen.
- **`stamm()` an den echten Adressen:** 30 von 30 freistehenden treffen (gross, klein, Original), die 10 Nahbilder
  bleiben Shop-Bild.
- **Zuordnung und Umhängeplan:** `…/stick-bilder-20122026/hochgeladen-albania-sweater.json` und
  `verdrahten-albania-sweater.json` (Galerie neu 40 IDs in Reihenfolge, Variantenbild je Farbe, alte Galerie).

### Lokale Vorschau (Katalogantwort des Sweaters durch den künftigen Stand ersetzt)

Start mit Eco Heather; je Farbe Mann, Frau, Nahbild, freihängend; Farbwahl zeigt zehnmal das freihängende Teil;
Kachel auf `/de/albania` zeigt Eco Heather, Mann; die anderen 17 Produkte unverändert. Gemessen bei 1440 und 390 px
in allen zehn Farben: Hauptbild, Leiste und Farbwahl wie Soll, kein kaputtes Bild, Seite nicht breiter als der
Bildschirm (auch 360 und 430 px). Bilder: `…/stick-bilder-20122026/vorschau-lokal-albania-sweater/`
(`bogen_1–5.jpg` = alle 40 Galeriebilder, `desk_*`, `mob_*`, `land_*`).

### Nachtrag 20.12. abends: Stofffarbe an 54 Modellbildern korrigiert, drei Farbfelder geändert

**Anlass:** In der Galerie stehen Model und freihängendes Teil nebeneinander, dieselbe Farbe sah verschieden aus.
Meine Messung (schwebende Fassung, Kasten 45–55 % Breite, 58–66 % Höhe, Median der deckenden Pixel) über alle
50 Farben: freihängend im Mittel 9,5 Punkte heller als die Models (Licht, in Ordnung), deutlich darüber z. B.
Albanien Sweater Anthracite (Models 63 / 61, freihängend 83) und Mindful Blue. Der Material-Chat hat daraufhin
**54 Modellbilder umgefärbt** (nur Stoff; Massstab ist das freihängende Teil, Ziel 0,86 × dessen Helligkeit) und
die schwebenden Fassungen neu gebaut. Alles dazu: `~/Projekte/onefam-material/mockups/modellbilder-stick-09122026/KORREKTUR-20122026.md`.

**Hier gemacht:**

- **Seite:** 108 schwebende Dateien ersetzt (Commit `826e3d7`). Gegen die Prüfliste: 108 von 108 md5 gleich; alle
  300 Stick-Dateien im Repo gleich dem Material; Ordner weiter 344 Dateien, Namen und Grössen gleich.
- **Selbst nachgesehen** (alt gegen neu, alle 54): Deckkraft fast gleich (höchstens 824 von 1,79 Mio. Pixeln anders,
  Andorra Sweater Heather Grey Mann — die Kante ist dort glatter), im Kopfbereich höchstens 445 Pixel über der
  Rauschschwelle. Stoff danach z. B. Albanien Sweater Anthracite Mann 63, 63, 63 → 75, 77, 79; Green Bay Mann
  92, 112, 107 → 96, 123, 116; Andorra Mindful Blue Mann 53, 96, 133 → 44, 107, 158. Vorher-nachher-Blätter:
  `docs/privat/shop-snippets/stick-bilder-20122026/alb_1.jpg`, `alb_2.jpg`, `haupt.jpg`.
  **Black liest sich an den Models jetzt kühler** (31, 37, 40 statt neutral 33, 33, 35) — so wie das freihängende Teil.
- **Mediathek:** Neun Modellbilder des Albanien-Sweaters lagen noch in der alten Farbe. Mit Labis Ja endgültig
  gelöscht (8253, 8254, 8257, 8258, 8265, 8266, 8269, 8270, 8289; vorher geprüft: heute hochgeladen, an kein
  Produkt und keine der 94 Varianten gehängt) und neu hochgeladen: **8290 Aloe Mann, 8291 Anthracite Frau,
  8292 Anthracite Mann, 8293 Black Frau, 8294 Black Mann, 8295 French Navy Frau, 8296 French Navy Mann,
  8297 Green Bay Frau, 8298 Green Bay Mann.** Namen gleich (kein Zähler), 3712 × 4608, Titel und Alt-Texte wie
  vorher; von aussen gemessen: Original md5 gleich der Prüfliste (9 von 9), `-825x1024` und `-300x300` je 200,
  Stoff in der 825er-Fassung in der neuen Farbe. In der Mediathek wieder 40 Treffer für `_Stick`. Snippet 94 an
  und wieder aus. Umhängeplan und Zuordnung sind nachgeführt (`verdrahten-…` und `hochgeladen-albania-sweater.json`).
- **Die lokale Vorschau von mittags** (`vorschau-lokal-albania-sweater/`) zeigt bei Anthracite, Green Bay, Black,
  French Navy und Aloe (Mann) noch die alte Stofffarbe.

**Farbfelder (Labi, 20.12.2026):** Green Bay `#9CABA0` → `#66827C`, Aqua Blue `#77BBE2` → `#47BDE5`, Mindful Blue
`#496DA0` → `#2E6EA3` — der Ton des echten Teils (Packshot) statt des Technikbilds. Geändert an beiden Stellen:

- `docs/RUNBOOK-laenderlauf.md`, 3a (Tabelle und Absatz „Ausnahme von der Quellenregel“).
- **Snippet 23** über REST: vorher Länge 12 385 und Zeichen für Zeichen gleich dem Abzug vom 05.12.
  (`alle-05122026/snippet-023.php` = Sicherung); jeder alte Wert stand genau einmal; nachher Länge 12 385,
  13 Zeichen anders, aktiv, kein Fehler. Abzug nachher: `stick-bilder-20122026/snippet-023-nach-20122026.php`.
  Auf der alten Produktseite gemessen (`/produkt/albania-sweater/?of_alt=1`, `/produkt/andorra-sweater/?of_alt=1`):
  Green Bay `#66827C`, Mindful Blue `#2E6EA3`, Aqua Blue `#47BDE5`, alle anderen Kreise unverändert.
- **onefam.ch hat keine Farbkreise** — die Farbwahl zeigt dort das freihängende Teil. Die Werte stehen im Repo
  nur im Runbook.

**Für die sieben anderen Produkte** liegen die korrigierten Modellbilder schon im Material — beim Hochladen der
160 Bilder kommt also gleich die richtige Fassung. Vier Hauptbilder sind unter den geänderten (Andorra Sweater
Mindful Blue Mann, Afghanistan und Argentinien Sweater Red Mann, Argentinien Shirt Black Frau).

### Albanien-Sweater live (20.12., spät)

- **Push** `8cb993b..c422d56` nach Labis Ja; nach 80 s live. Alle 300 Stick-Dateien von onefam.ch geholt: md5 gleich
  dem Repo (300 von 300). Vor dem Umhängen live: 18 Produkte, 128 Farben, 586 Bilder, kein Stick-Bild — wie vorher.
- **Umgehängt** (wp-admin, `wp.apiFetch`): `PUT /wc/v3/products/2722` mit 40 Bildern, `POST …/variations/batch`
  mit 94 Varianten. Vor dem Schreiben geprüft: alle 40 IDs sind Anhänge mit dem erwarteten Namen. **Nachher,
  eingeloggt gemessen:** Galerie 40 in Planreihenfolge, erstes Bild 8285, 0 alte Bilder in Galerie und Varianten,
  94 von 94 Varianten am freihängenden Bild ihrer Farbe, **94 × CHF 65 und 94 × EUR-Festpreis 59,99 unverändert**,
  alle veröffentlicht. Die 70 alten Bilder liegen weiter in der Mediathek.
- **Katalog ausgeloggt** (`…/katalog/albania-sweater?lang=de` **mit Cookie `ofl=de`** — ohne antwortet er 409):
  40 Bilder in Planreihenfolge, 94 Varianten mit richtigem Bild, `chf` 65 und `eur` 59.99 an allen, Farben, Grössen,
  Text und alles an den Varianten ausser dem Bild gleich wie vorher (`katalog-nachher-albania-sweater.json`).
- **Vorschaubild:** alte Produktseite einmal aufgerufen, `og-jpg/8285-825-f1.jpg` antwortet 200 als JPEG — **vor**
  dem ersten Neuaufbau der Seite auf onefam.ch (die Prüfung dort gilt einen Tag).
- **onefam.ch:** nach 220 s neu. `de` und `en` sofort, `fr`, `es` und `/fr/albania` erst beim zweiten Aufruf (die
  erste Anfrage nach Ablauf bekommt noch die alte Fassung). In allen vier Sprachen: 10 von 10 Farben mit Mann, Frau,
  Nahbild, freihängend; 30 Bilder schweben, 10 Nahbilder kommen vom Shop; Start Eco Heather; Musterbild das
  freihängende Teil; kein `_4k` mehr. 220 Bildadressen, alle 200. Länderseite: Kachel „Eco Heather, Mann“ in vier
  Sprachen. Alle Produkte zusammen: 18, 128 Farben, 556 Bilder (586 − 70 + 40), nur dieser eine mit Stick-Bildern.
  Produktdaten: 10 Bilder, zehnmal das freihängende Teil, `OutOfStock` (Runde noch nicht offen), nie `InStock`.
- **Aufnahmen live** (Chrome ohne Fenster, Zeitzone Zürich): zehn Farben bei 1440 und 390 px, dazu 360 und 430 px
  — Hauptbild, Leiste und Farbwahl 20 von 20 wie Soll, Überbreite überall 0, kein kaputtes Bild. Jede Farbe selbst
  angesehen. Ablage: `docs/privat/shop-snippets/stick-bilder-20122026/live-albania-sweater/` (`bogen_1–5.jpg` Galerie,
  `handy_1–2.jpg` Handy, `desk_*`, `mob_*`, `land_*`).
- **Nicht zeigbar:** der Warenkorb (bis 04.01.2027 gesperrt) und die EUR-Ansicht (das IP-Land lässt sich live nicht
  vorspielen; der Katalog liefert 59.99 an allen 94).
- **Dabei gefunden, lokal behoben, noch nicht gepusht:** In den strukturierten Daten stand bei jedem schwebenden Bild
  nur der Pfad (`/shop/schwebend/…`) statt der vollen Adresse — schon seit 22.11., bei Produkt- und Länderseiten.
  `lib/schema.ts` (`bildAdresse`) setzt jetzt die Domain davor; lokal gemessen: Albanien-Sweater 10 von 10,
  Hoodie 9 von 9, Länderseite 3 von 3 mit Domain. Bau ohne Schalter: `/de/irgendwas` 404.

### Die übrigen sieben Produkte live (20.12., nachts)

- **Push** `c422d56..0846855` nach Labis Ja (Bildadressen der Produktdaten, Stand). Live gemessen: Albanien-Sweater
  10 Bilder in den Produktdaten, alle mit Domain; `/de` 200, `/de/irgendwas` 404.
- **Hochgeladen:** 160 Bilder in 25 Paketen (212,3 MB, grösstes Bild 3,13 MB), Snippet 94 an und wieder aus
  (nachgeprüft: aus, Code, Name, Beschreibung, `global`, Priorität 10 gleich). Dauer 513 s, 0 Fehler. **IDs 8299–8458**,
  120 × 3712 × 4608 und 40 × 1600 × 2000, Ordner `2026/12`, kein Name mit Zähler. Von aussen: Mediathek `_Stick` =
  200, keine doppelten Namen, **md5 des Originals gleich der Quelle bei 160 von 160**, Titel und Alt-Text 160 von 160
  (`hochgeladen-sieben-produkte.json`). Alle 54 farbkorrigierten Modellbilder kamen aus der korrigierten Fassung.
- **`stamm()` nachgezählt** (Auftrag Punkt 3) an den echten Adressen aller 200 Bilder, Original und jede
  Zwischengrösse: **150 von 150 freistehenden Namen treffen an 3 000 Adressen**, gross und klein, jede Zieldatei
  liegt im Repo; die 50 Nahbilder (950 Adressen) bleiben unverändert; 0 Fehler, kein Name trifft nicht.
- **Vorher gesichert:** Galerie und Variantenbild je Farbe der sieben Produkte (`vorher-sieben-produkte.json`),
  Katalog vorher (`katalog-vorher/`).
- **Umgehängt** (wp-admin, `wp.apiFetch`), je Produkt Galerie, sofort die alte Produktseite (Vorschaubild), dann die
  Varianten: albania-shirt 3168 (24 Bilder, 56 Varianten), afghanistan-shirt 3786 (24, 58), afghanistan-sweater 2668
  (36, 86), andorra-shirt 3108 (12, 30), andorra-sweater 3888 (28, 66), argentina-shirt 2985 (8, 20),
  argentina-sweater 1963 (28, 66). Hauptbilder: Albanien Shirt White Frau, Afghanistan Shirt Green Bay Frau,
  Afghanistan Sweater Red Mann, Andorra Shirt Anthracite Frau, Andorra Sweater Mindful Blue Mann, Argentinien Shirt
  Black Frau, Argentinien Sweater Red Mann. **Auch die abgeschalteten Grössen (4XL, 5XL) der aktiven Farben haben
  das neue Bild; die Varianten abgeschalteter Farben (154 im Ganzen) sind unberührt** — für sie gibt es kein neues
  Bild, wer eine solche Farbe einschaltet, braucht erst Bilder.
- **Nachher, eingeloggt gemessen:** bei allen sieben Galerie in Planreihenfolge, 0 alte Bilder in der Galerie,
  0 aktive Varianten mit altem Bild; Varianten am freihängenden Bild ihrer Farbe 56/58/86/30/66/20/66 von
  ebenso vielen; **Preis, EUR-Festpreis, Status und Attribute an allen 536 Varianten gleich wie vorher**
  (Shirts 308 × CHF 40 und 34,95; Sweater 228 × CHF 65 und 59,99; private bleiben privat).
- **Katalog ausgeloggt** (mit Cookie `ofl`): je Produkt Bilder in Planreihenfolge, Alt-Texte gleich, jede aktive
  Variante am richtigen Bild (48/48/86/24/66/16/66), `chf` 40 bzw. 65 und `eur` 34.95 bzw. 59.99, alle übrigen
  Felder gleich wie vorher; `en`, `fr`, `es` dieselbe Reihenfolge (`katalog-nachher/`). Katalog im Ganzen:
  18 Produkte, 128 Farben, 1 152 Varianten, 428 Bilder, davon 200 Stick-Bilder; acht Produkte nur mit Stick-Bildern.
- **Vorschaubilder:** `og-jpg/8300, 8323, 8347, 8383, 8395, 8423, 8431-825-f1.jpg` antworten 200 als JPEG, erzeugt
  vor dem ersten Neuaufbau der Seite.
- **onefam.ch live** (rund 5 Minuten nach dem Umhängen; die erste Anfrage nach Ablauf bekommt noch die alte
  Fassung): **32 von 32 Produktseiten** (8 Produkte × 4 Sprachen) zeigen jedes Planbild, freistehende lokal,
  Nahbild vom Shop, kein altes Bild, nie `InStock`, kein Bild ohne Domain; **16 von 16 Länderseiten** mit den
  neuen Kacheln für Shirt und Sweater; die Übersicht zeigt die acht Hauptbilder.
- **Schlussprüfung (Auftrag Punkt 6), Chrome ohne Fenster, Zeitzone Zürich:** 8 Produkte, 50 Farben, je Farbe am
  Computer (1440) und am Handy (390) Hauptbild, Vorschauleiste und Farbwahl gegen den Plan: **100 von 100 wie
  Soll**; alle 200 Galeriebilder einzeln angeklickt: 150 schweben, 50 Nahbilder rechteckig vom Shop; Überbreite 0
  bei 360, 390 und 430 px an allen acht; kein kaputtes Bild; kein Bild ohne `_Stick` in Hauptbild, Leiste oder
  Farbwahl; Preis CHF 40.00 bzw. 65.00; Länderkacheln 8 von 8. **Jede Farbe selbst angesehen** (Galerie und
  Handy): kein heller Kasten ausser dem Nahbild, Stofffarbe passt zur gewählten Farbe, überall der kleine Stick.
  Ablage: `docs/privat/shop-snippets/stick-bilder-20122026/schluss-alle-acht/` (`galerie_<produkt>_<n>.jpg`,
  `handy_<produkt>_<n>.jpg`, `laender_computer.jpg`, `laender_handy.jpg`, `befund.json`).
- **Aufgeräumt:** Chrome ohne Fenster beendet, wp-admin-Tab geschlossen, Snippet 94 aus.

### Am Material gesehen, Labi gemeldet (20.12., nachts) — im Material-Chat korrigiert, siehe „Schlussprüfung“ unten

- **Argentinien Sweater, Frau:** Der Stoff wirkt wolkig, deutlich in Aqua Blue und Mindful Blue, schwächer in Red
  und Black; am Mann ist er glatt.
- **Weiss auf Weiss:** Am weissen Afghanistan-Shirt und -Sweater sieht man vom Stick fast nur das schwarze Garn
  (wie Rot auf Rot bei Albanien — echtes Stickergebnis).
- **Mindful Blue freihängend** (Afghanistan, Andorra, Argentinien Sweater) hat eine andere Form als die übrigen
  Farben: Ärmel hängen gerade herab statt schräg.
- **Weiss an den Models** liegt bei 224–239 (Stoffmitte), das freihängende Teil bei 238–239: am dunkelsten der
  Argentinien-Sweater (225 / 224) und der Andorra-Sweater (228 / 226).

### Schlussprüfung: 11 Bilder ersetzt (20.12., 21 Uhr)

**Auftrag (Labi über den Material-Chat: „umsetzen und einbauen“):** 11 korrigierte Bilder in Shop und Seite
ersetzen, je Bild drei Dateien (Original 3712 × 4608, schwebend 1200 × 1490 und 240 × 298), Namen und Grössen
gleich. Was geändert ist und die Messwerte dazu:
`~/Projekte/onefam-material/mockups/modellbilder-stick-09122026/KORREKTUR-SCHLUSSPRUEFUNG-20122026.md`.

- **Stoff geglättet:** Argentinien Sweater, Frau, alle sieben Farben (Aqua Blue, Mindful Blue, Red, Black,
  Cotton Pink, Heather Grey, White).
- **Form:** Mindful Blue freihängend bei Afghanistan, Andorra, Argentinien — Umriss jetzt wie Aqua Blue.
- **Weiss:** Argentinien Sweater White, Mann, aufgehellt (im Messkasten 225 → 235).
- **Bewusst nicht geändert:** Andorra Sweater White (Mann, Frau), Argentinien Sweater White Frau im Ton, Weiss auf
  Weiss bei Afghanistan, Rot auf Rot bei Albanien.

**Vor dem Einbau geprüft:** 33 von 33 md5 gleich der Liste des Material-Chats. Alle 11 selbst angesehen, alt neben
neu auf `#0A0A0A` (`…/schlusspruefung-korrektur/paar_1–6.jpg`): Gesicht, Hände, Haare, Hose und Stick gleich, nur
Stoff, Form und Weiss anders. Grössen und Durchsichtigkeit der 22 schwebenden Dateien wie vorher.

**Seite (live seit 20.12., 21:13):** 22 Dateien in `public/shop/schwebend/` ersetzt (Commit `76422fd`). Alle 300 Stick-Dateien im Repo gleich
dem Material, Ordner weiter 344 Dateien, beide Bild-Tests bestanden. Die alten 22 liegen in
`…/schlusspruefung-korrektur/schwebend-vorher/`. **Cache:** Die Seite liefert diese Dateien ohne Umweg über die
Bildverkleinerung aus (`unoptimized`), mit `cache-control: public, max-age=0, must-revalidate` und der md5 als
`etag` — jeder Browser fragt bei jedem Aufruf nach und bekommt nach dem Push die neue Datei. Ein neuer Name ist
nicht nötig.

**Shop (fertig):** Die 11 Originale sind ersetzt, **Namen ohne Zähler, neue IDs 8470–8480.**

| Bild | ID alt | ID neu |
|---|---|---|
| Argentinien Sweater Black Frau | 8440 | 8470 |
| Argentinien Sweater Aqua Blue Frau | 8436 | 8471 |
| Argentinien Sweater Cotton Pink Frau | 8444 | 8472 |
| Argentinien Sweater Heather Grey Frau | 8448 | 8473 |
| Argentinien Sweater Mindful Blue Frau | 8453 | 8474 |
| Argentinien Sweater Red Frau | 8432 | 8475 |
| Argentinien Sweater White Frau | 8456 | 8476 |
| Argentinien Sweater White Mann | 8455 | 8477 |
| Afghanistan Sweater Mindful Blue freihängend | 8375 | 8478 |
| Andorra Sweater Mindful Blue freihängend | 8398 | 8479 |
| Argentinien Sweater Mindful Blue freihängend | 8454 | 8480 |

- **Weg, ohne Lücke für Besucher:** neu hochladen (WordPress hängt `-1` an, weil der Name belegt ist; IDs
  8459–8469) → Galerie und Varianten darauf umhängen → die 11 alten endgültig löschen → nochmals hochladen (Name
  jetzt frei, IDs 8470–8480) → umhängen → die 11 Zwischenkopien löschen. `stamm()` trifft auch Namen mit Zähler
  (33 von 33 Adressen nachgerechnet), die Seite zeigte also in jedem Zwischenschritt ein Bild.
- **Vor dem Löschen geprüft:** Jedes der 11 alten Originale liegt md5-gleich im Material
  (`vor_stoffglaettung_20122026/`, `vor_weiss_20122026/`, `vor_form_20122026/`); alle 42 Produkte und 3 124
  Varianten durchsucht: 0 hängen noch an einer alten ID.
- **Umgehängt:** argentina-sweater 1963 (9 Galeriebilder, 10 Varianten Mindful Blue), afghanistan-sweater 2668
  (1, 10), andorra-sweater 3888 (1, 10). Hauptbilder unverändert (8431, 8347, 8395).
- **Nachher, eingeloggt gemessen:** Galerien in derselben Reihenfolge wie vorher (28 / 36 / 28), 0 alte und 0
  Zwischen-IDs in Galerie und Varianten, Variantenbild wie Soll 66 / 86 / 76, **Preis (CHF 65), EUR-Festpreis
  (59,99), Status und Attribute an allen 228 Varianten gleich wie vorher** (Andorra: 10 private bleiben privat und
  ohne eigenes Bild). Mediathek: 200 Treffer für `_Stick`, kein Name mit Zähler, keiner doppelt, kein `-scaled`.
  Titel und Alt-Texte wie vorher. Snippet 94 an und wieder aus (nachgelesen: aus, Code, Name, Beschreibung,
  `global`, Priorität 10 gleich).
- **Von aussen gemessen:** Original md5 gleich der Liste bei 11 von 11, `-825x1024` und `-300x300` je 200; die
  Adressen mit `-1` antworten nicht mehr mit einem Bild. Katalog ausgeloggt (Cookie `ofl`), drei Produkte × vier
  Sprachen: Bildadressen und Alt-Texte Zeichen für Zeichen wie vorher, nur die 11 IDs neu; jede aktive Variante
  am richtigen Bild (66 / 86 / 66), `chf` 65 und `eur` 59.99, alle übrigen Felder gleich.
- **Das alte fünfte Bild** (`nahbilder-stick-10122026/ausschnitt_alt/`, 50 Bilder, gleiche Namen wie die
  heutigen Nahbilder) **wird nirgends benutzt:** Die 50 Nahbilder im Shop sind md5-gleich der heutigen Fassung
  (50 von 50), keines gleich `ausschnitt_alt`; im Repo liegt kein Nahbild.
- **Keine KI-Kennzeichnung** hinzugefügt — weder im Bild noch in Titel, Alt-Text oder Beschriftung.

**Live-Kontrolle nach dem Push** (Push 21:12, neue Fassung nach 75 s):

- **Dateien:** alle 344 Dateien aus `public/shop/schwebend/` von onefam.ch geholt, ohne Cache-Umgehung: 344 von 344
  gleich dem Repo; die 22 ersetzten gleich dem Material, `etag` = md5, `max-age=0, must-revalidate`.
- **Im Browser** (`…/schlusspruefung-korrektur/live-pruefung.mjs`, eigenes Chrome ohne Fenster, frisches Profil,
  Zeitzone Zürich; Profilordner über `PROFIL_ORT` in einen beschreibbaren Ordner legen): Argentinien-Sweater in
  allen sieben Farben und Mindful Blue bei Afghanistan und Andorra, am Computer (1440) und am Handy (390), jedes
  der vier Galeriebilder angeklickt. **18 von 18 Farbansichten wie Soll** (Hauptbild, Leiste, Farbwahl), 54
  gezeigte schwebende Dateien vom Browser geholt: 54 von 54 gleich dem Repo, kein kaputtes Bild, Überbreite 0,
  Preis CHF 65.00. Probelauf vor dem Push zum Vergleich: genau die 22 ersetzten Dateien anders, alles übrige gleich.
- **Selbst angesehen** (`…/live-nach-push/blatt_frau_1–2.jpg`, `blatt_mindful.jpg`, `blatt_handy_1–2.jpg`,
  `stoff_MindfulBlue.jpg`, `stoff_AquaBlue.jpg`): Frau in allen sieben Farben mit dem glatteren Stoff, Mann in
  Weiss heller, Mindful Blue freihängend bei allen drei Ländern in der Form der übrigen Farben, auch in der
  Farbwahl; am Handy dasselbe. **Was man noch sieht:** Am Mindful-Blue-Sweater der Frau bleiben am unteren Bauch
  einige kleine dunklere Punkte, bei Aqua Blue zwei, drei schwache — deutlich weniger als vorher, aber nicht so
  glatt wie am Mann. Labi gemeldet.
- **Alle Shop-Seiten in vier Sprachen** (`…/schlusspruefung-korrektur/alle-seiten.py`): 18 Produkte × 4 Sprachen
  gegen den Katalog des Shops, dazu 6 Kollektionen × 4 und die Übersicht × 4. Beim zweiten Abruf: **72 von 72
  Produktseiten zeigen genau die Bilder des Katalogs**, nie `InStock`; 24 von 24 Kollektionsseiten und alle vier
  Übersichten mit den acht Stick-Hauptbildern.

**⚠️ Dabei gefunden — gilt für jeden Push:** Beim **ersten** Abruf nach dem Deploy zeigten **sieben englische
Produktseiten noch die Galerie von vor dem Stick-Umbau** (alte `_4k`-Bilder im hellen Kasten): afghanistan-sweater,
andorra-sweater, afghanistan-shirt, albania-shirt, albania-sweater, andorra-shirt, argentina-shirt. Der zweite
Abruf war bei allen richtig, und `de`, `fr`, `es` waren schon beim ersten richtig. Die Seiten werden beim Bauen
vorab erzeugt (`generateStaticParams`, alle Sprachen × alle Produkte) — offenbar aus zwischengespeicherten
Katalogantworten eines älteren Baus; warum nur Englisch, ist **nicht geklärt** und nicht behoben. **Bis dahin: nach
jedem Push `alle-seiten.py` laufen lassen** — der erste Abruf stösst das Neurechnen an, der zweite prüft.

**Zweiter Push (20.12., 21:24, `d46f451..12d06fd`, nur dieser Stand; Labi: „ja, pushen und danach alle Seiten
abrufen“):** neuer Bau nach 53 s live. `alle-seiten.py` gleich danach: **72 von 72 Produktseiten schon beim ersten
Abruf wie der Katalog**, 24 von 24 Kollektionsseiten, vier Übersichten mit den acht Stick-Hauptbildern, nie
`InStock`; 344 von 344 schwebenden Dateien gleich dem Repo; `/de` 200, `/de/irgendwas` 404, `/de/widerruf` 200.
**Der alte Stand kam diesmal nicht zurück** — zwischen den beiden Bauten hatte sich am Shop nichts geändert. Das
passt zur Vermutung (vorab erzeugte Seiten tragen den Katalog des vorigen Baus), erklärt aber weiter nicht, warum
beim ersten Push nur Englisch betroffen war. **Zu erwarten ist es also nach einem Push, vor dem am Shop Bilder
oder Texte geändert wurden.**

**Nachkorrektur Stoffflecken (20.12., 22 Uhr) — Labi: „wir lassen sie korrigieren“. Liegt beim Material-Chat.**
Am Argentinien-Sweater der Frau nachgemessen (nur gelesen; `…/schlusspruefung-korrektur/flecken-nachkorrektur/`,
`flecken_messen.py`, `stellen_pruefen.py`, `karte_zehn.jpg`):

- Die Flecken sitzen in Aqua Blue, Mindful Blue, Red und Black **an denselben Stellen** (gemeinsames Grundbild):
  Gleichlauf der Helligkeitsabweichung am Rumpf Red/Black 0,86, Mindful Blue/Black 0,75, Mindful Blue/Red 0,72,
  Aqua Blue gegen die drei 0,43 bis 0,50; Cotton Pink, Heather Grey, White laufen nicht mit (−0,20 bis 0,17).
- Zehn feste Stellen, 35 bis 55 cm unter der Kragennaht, 1,2 bis 3,3 cm gross. Heute über 6 % dunkler als die
  Umgebung: 23 von 40 Werten (Aqua Blue 2 von 10, höchstens 10,4 %; Mindful Blue 7 von 10, bis 26,5 %; Red 4 von
  10, bis 16,1 %; Black 10 von 10, bis 29,4 %). Am freien Rumpf des Mannes: 4 bis 8 %.
- Die Stoffglättung hat Aqua Blue gut erreicht (vorher 9,8 bis 16,7 %), Mindful Blue und Black kaum; Stelle 9 ist
  dort unverändert. Vermutung, nicht geprüft: der Schutz für tiefe Schatten in `stoff_glaetten.py`.
- Treffer am ganzen Rumpf (über 4 % dunkler, 0,9 bis 5 cm, nicht länglich, höchstens 20 % tief), Frau vor der
  Glättung → jetzt | Mann: Aqua Blue 17 → 4 | 4 · Mindful Blue 24 → 6 | 11 · Red 22 → 8 | 6 · Black 16 → 13 | 13 ·
  Cotton Pink 2 → 0 | 5 · Heather Grey 27 → 3 | 14 · White 7 → 1 | 5. Beim Mann sitzen die tiefen Treffer an
  Ärmeln und Bündchen (Arme vor dem Bauch) — **die Trefferzahl allein taugt deshalb nicht als Abnahme**, die zehn
  Stellen schon.

Der Auftrag an den Material-Chat steht in `…/flecken-nachkorrektur/PROMPT-material-chat.md`: Mindful Blue und Aqua
Blue, Red und Black gleich mit; Ziel höchstens 6 % an den zehn Stellen; je Bild wieder 3 Dateien mit gleichen
Namen. **Kommen die Bilder zurück: md5 prüfen, selbst ansehen, `stellen_pruefen.py`, dann derselbe Weg wie oben
(doppelter Tausch im Shop, 2 Dateien je Bild ins Repo, Push nach Frage, `live-pruefung.mjs` und `alle-seiten.py`).**

**Fleckenkorrektur eingebaut (20.12., 23 Uhr) — Labi: „Die korrigierten Bilder sind zurück, bitte einbauen“.**
Vier Bilder, je drei Dateien, Namen und Grössen gleich. Bericht des Material-Chats:
`~/Projekte/onefam-material/mockups/modellbilder-stick-09122026/KORREKTUR-FLECKEN-20122026.md`.

- **Vor dem Einbau geprüft:** 12 von 12 md5 gleich der Liste; die Sicherungen (`vor_fleckenkorrektur_20122026/`)
  sind md5-gleich dem Stand, der live war (12 von 12).
- **Zehn Stellen nachgemessen** (`stellen_pruefen.py`, unverändert): **0 von 40 über 6 %** (vorher 23). Höchstwert
  je Farbe: Aqua Blue 2,1 · Mindful Blue 3,4 · Red 2,6 · Black 5,4. Je Stelle 1 bis 10, in % dunkler als die
  Umgebung: Aqua Blue 1,5 · 1,2 · 1,2 · 1,4 · 1,3 · 1,8 · −1,4 · 1,9 · 2,1 · 2,0 — Mindful Blue 2,2 · 1,8 · 1,1 ·
  0,8 · 1,8 · 2,0 · −5,9 · 3,4 · 2,8 · −1,5 — Red 1,9 · 1,9 · 1,2 · 1,7 · 1,3 · 1,4 · 1,6 · 2,1 · 2,6 · 0,7 —
  Black 2,9 · 2,2 · 1,7 · 3,1 · 3,3 · 2,8 · 4,0 · 4,1 · 5,4 · 2,4. (Negativ = heller als das Umfeld; bei Mindful
  Blue Stelle 7 liegt der echte Armschatten im Umfeld, am Bild ist dort kein heller Hof.)
- **Alt gegen Neu am Original gemessen** (`vor_fleckenkorrektur_20122026/` gegen `fertig/`): Änderungen über 12
  von 255 nur am Bauch (Kasten Aqua Blue x 1102–2263 y 2627–4490, Mindful Blue x 1226–2245 y 2593–4388, Red
  x 1115–2347 y 2700–4353, Black x 1194–2331 y 3419–4343), fast nur Aufhellung (Aqua Blue 24 602 heller / 98
  dunkler, Mindful Blue 65 352 / 2, Red 51 488 / 23, Black 2 997 / 1). Oberhalb y 2400 (Gesicht, Haare, Stick):
  Aqua Blue, Red und Black bitgleich (Abweichung 0), Mindful Blue höchstens 11 (Kodierrauschen, P99,9 = 3).
- **Schwebende Fassungen:** Deckkraft in beiden Grössen ohne Abweichung (0 bei 8 von 8), Farbe nur am Bauch anders.
- **Selbst angesehen bei 100 %**, alt über neu und mit angehobenem Kontrast (`…/flecken-nachkorrektur/einbau/`,
  `bauch_<Farbe>_1–2_…jpg`, `kontrast_…jpg`, `schwebend_…jpg`): Flecken in allen vier Farben weg, kein Hof, keine
  Kante, Fasern und Maschen wie vorher. **Was bleibt:** direkt über der Bündchennaht ein schmaler dunklerer
  Schatten, bei Red links und rechts etwas fleckig, bei Aqua Blue am Ansatz der Zugfalte
  (`saum_Red_AquaBlue_alt-neu.jpg`). Der Material-Chat hat ihn bewusst als echten Schatten stehen lassen; in
  Shop-Grösse fällt er nicht auf.

**Shop (fertig):** derselbe doppelte Tausch wie bei der Schlussprüfung, nur Produkt 1963 (argentina-sweater).

| Bild | Platz | ID alt | Zwischenkopie | ID neu | md5 live |
|---|---|---|---|---|---|
| Argentinien Sweater Red Frau | 1 | 8475 | 8484 | 8487 | `796bb6993506fd0ddf3403c66aad537f` |
| Argentinien Sweater Aqua Blue Frau | 5 | 8471 | 8482 | 8486 | `539f7fac65471d291f2eb072f624ab48` |
| Argentinien Sweater Black Frau | 9 | 8470 | 8483 | 8488 | `c9ca09cd8d5b06715faa0cac972478c8` |
| Argentinien Sweater Mindful Blue Frau | 21 | 8474 | 8481 | 8485 | `ec913d85fe5bdf5953bf6b3ddcac8c8c` |

- **Vorher festgehalten:** `…/einbau/vorher-wp-admin.txt`, `katalog-vorher/` (vier Sprachen), `schwebend-vorher/`.
  Keine Variante hing an einem der vier Bilder; vor jedem Löschen alle 42 Produkte und 3 124 Varianten durchsucht:
  0 Treffer.
- **Nachher, eingeloggt gemessen:** Galerie in derselben Reihenfolge (28 Bilder, Hauptbild 8431), Alt-Texte 28 von
  28 gleich, 66 von 66 Varianten mit Bild, Preis (CHF 65), EUR-Festpreis (59,99), Status und Attributen wie vorher.
  Die vier Anhänge: 3712 × 4608, Titel und Alt-Text wie vorher, 20 Zwischengrössen. Mediathek: 200 Treffer für
  `_Stick`, kein Name mit Zähler, keiner doppelt. Die acht alten und Zwischen-IDs gibt es nicht mehr. Snippet 94 an
  und wieder aus (nachgelesen: aus, Name, Beschreibung, Code, `global`, Priorität 10 gleich).
- **Von aussen gemessen:** Original md5 gleich der Liste bei 4 von 4; `-825x1024` und `-300x300` antworten mit 200
  und sind bei 8 von 8 neu (kein Cache mit altem Bild); die Adressen mit `-1` antworten mit 302 statt eines Bildes.
  Katalog ausgeloggt in vier Sprachen: gleich bis auf die vier IDs und den Zeitstempel, Adressen und Alt-Texte
  aller 28 Bilder gleich, 66 Varianten, `chf` 65, `eur` 59.99.
- **Gelöscht:** die vier alten Originale und die vier Zwischenkopien, endgültig. Jedes alte Original liegt
  md5-gleich in `…/argentinien/vor_fleckenkorrektur_20122026/`.
- Die Produktseite auf onefam.ch nennt für diese vier Bilder nur die schwebenden Dateien, keine Shop-Adresse.

**Seite (live seit 20.12., 23:28):** 8 Dateien in `public/shop/schwebend/` ersetzt (Commit `c15c086`), md5 gleich
der Liste bei 8 von 8. Alle 300 Stick-Dateien im Repo gleich dem Material, Ordner weiter 344 Dateien, beide
Bild-Tests bestanden. Probelauf vor dem Push: live genau diese 8 Dateien anders, 46 übrige gleich; 72 von 72
Produktseiten wie der Katalog.

**Live-Kontrolle nach dem Push** (Labi: „ja, pushen und danach live kontrollieren“; Push 23:27,
`12d06fd..8eee267`, neue Fassung nach 59 s):

- **Alle Shop-Seiten** (`alle-seiten.py`, gleich nach dem Bau): **72 von 72 Produktseiten schon beim ersten Abruf
  wie der Katalog**, beim zweiten ebenso, nie `InStock`; 24 von 24 Kollektionsseiten, vier Übersichten mit den acht
  Stick-Hauptbildern. Der alte Stand auf den englischen Seiten kam nicht — obwohl vor diesem Push am Shop Bilder
  getauscht wurden (nur IDs, Adressen gleich). Die Vermutung von oben ist damit weder bestätigt noch widerlegt.
- **Dateien:** 344 von 344 aus `public/shop/schwebend/` live gleich dem Repo (ohne Cache-Umgehung); die 8
  ersetzten gleich dem Material, `etag` = md5, `max-age=0, must-revalidate`. `/de` 200, `/de/irgendwas` 404,
  `/de/widerruf` 200.
- **Im Browser, Deutsch** (`live-pruefung.mjs`, Ausgabe `…/einbau/live-nach-push/`): Argentinien-Sweater in allen
  sieben Farben und Mindful Blue bei Afghanistan und Andorra, Computer (1440) und Handy (390), jedes der vier
  Galeriebilder angeklickt: **18 von 18 Farbansichten wie Soll**, 54 von 54 gezeigte schwebende Dateien gleich dem
  Repo, kein kaputtes Bild, Überbreite 0, Preis CHF 65.00.
- **Im Browser, Englisch, Französisch, Spanisch** (neu: `--sprache <de|en|fr|es>` und `--nur <slug>`; Englisch
  ohne Präfix mit Cookie `NEXT_LOCALE=en`; Ausgabe `…/einbau/live-nach-push-en|fr|es/`): Argentinien-Sweater, alle
  sieben Farben, Computer und Handy: je **14 von 14 Farbansichten wie Soll**, je 42 von 42 Dateien gleich dem Repo,
  Preis CHF 65.00, Seitensprache `en` / `fr` / `es`.
- **Selbst angesehen** (`…/live-nach-push/blatt_computer_frau.jpg`, `blatt_handy_frau.jpg`): Frau in Red, Aqua
  Blue, Black und Mindful Blue ohne Flecken am Bauch, Gesicht, Stick, Hände und Hose wie vorher, Leiste in der
  Reihenfolge Mann, Frau, Nahbild, freihängend, Farbwahl vollständig.

Ablage: `docs/privat/shop-snippets/stick-bilder-20122026/schlusspruefung-korrektur/flecken-nachkorrektur/einbau/`
(`ersetzt.json` = Zuordnung alt → neu mit md5 vorher und nachher, auch der Zwischengrössen). In
`hochgeladen-sieben-produkte.json` stehen die neuen IDs, die vorige je Bild im Feld
`ersetzt_fleckenkorrektur_20122026_alte_id`. Keine KI-Kennzeichnung hinzugefügt.

Ablage: `docs/privat/shop-snippets/stick-bilder-20122026/schlusspruefung-korrektur/` (`ersetzt.json` = Zuordnung
alt → neu mit md5 und Sicherung, `vorher-wp-admin.txt`, `katalog-vorher/`, `katalog-nachher/`). In
`hochgeladen-sieben-produkte.json` stehen die neuen IDs, die alte je Bild im Feld `ersetzt_20122026_alte_id`.

**Fallen:**

- Eine gelöschte Bildadresse im Shop antwortet nicht mit 404, sondern mit 302 (Snippet 118 leitet auf onefam.ch).
- `javascript_tool` gibt eine Zeile nicht zurück, wenn sie nach Cookie oder Abfrage aussieht (Snippet-Code mit
  `=`): Dann nur Länge und Merkmale zurückgeben.
- Chrome ohne Fenster startet aus der Sitzung nicht, wenn das Profil im System-Zwischenordner liegt — Profil in
  den Zwischenordner der Sitzung legen.
- Klicks vor dem Fertigladen der Seite verpuffen: klicken, prüfen, nötigenfalls nochmals klicken.

### Als Nächstes (nichts davon ist beauftragt)

1. Mit jedem Push `alle-seiten.py` laufen lassen (siehe Warnung oben). Die Fleckenkorrektur ist live und
   kontrolliert; am Material bleibt nur der schmale Schatten direkt über der Bündchennaht (Red, Aqua Blue), Labi
   gemeldet.
   Offen: klären, warum englische Produktseiten nach einem Deploy zuerst einen alten Katalogstand zeigen.
2. Kann, muss nicht: die acht Einträge für Shirt und Sweater in `kachelbilder.ts` wirken nicht mehr (das
   Stick-Produktbild geht vor), ebenso die 14 alten Albanien-Namen in `schwebebilder.ts` (28 Dateien). **Stehen
   lassen, solange ein Zurückstellen auf die alten Bilder denkbar ist** (`vorher-sieben-produkte.json`).
3. Die Hoodie-Kacheln von Afghanistan, Andorra und Argentinien stehen weiter im hellen Kasten (alte Bilder, nicht
   Teil dieses Auftrags) — neben den schwebenden Kacheln fällt das jetzt auf.
4. Modelgrössen und Stickmasse aus `UEBERGABE-web.md` stehen noch nicht in den Produkttexten.
5. Die alten Bilder liegen weiter in der Mediathek (nicht gelöscht; einige hängen noch an abgeschalteten Farben).

### Was ich am Material gesehen habe — erledigt am 20.12. abends (Nachtrag unten)

- Anthracite und Black: Model und freihängendes Teil lagen sichtbar auseinander. Nachgemessen traf das
  freihängende Teil die Sollfarbe, die Models waren zu dunkel. Im Material-Chat korrigiert.
- Red (Albanien): Vom Stick sieht man fast nur das schwarze Garn. **Das Bild zeigt das echte Stickergebnis richtig**
  (rotes Garn nur ΔE 11,3 vom roten Stoff). Labi, 20.12.: so lassen; über ein anderes Garn entscheidet er am
  gestickten Sweater von Druckstoff.

### Fallen von heute

- **`file_upload` (Claude in Chrome) nimmt nur Dateien aus Ordnern der Sitzung** — nicht aus `onefam-material`.
  Aus dem Zwischenordner der Sitzung geht es. **Höchstens 10,4 MB je Aufruf, und mehrere Aufrufe in einem
  `browser_batch` zählen zusammen** (dann kommt gar nichts an, auch das erste Paket nicht). Also: Pakete unter
  9,3 MB, jedes als eigener Aufruf, danach `input.files` zählen.
- `javascript_tool` schneidet Zeichenketten bei 1 000 Zeichen ab — Listen als Feld kurzer Zeilen zurückgeben.
- Tempo: 40 Bilder in rund 4 Minuten 40 (WordPress rechnet je Bild 19 Grössen).
- **Der Warenkorb lässt sich bis 04.01.2027 nicht füllen** (Runde „geplant“) — das Warenkorbbild kann man nur
  herleiten: Variantenbild → kleine freistehende Fassung des freihängenden Teils.
- Der Push wurde von der Sicherheitsprüfung der Sitzung angehalten, obwohl der Auftrag ihn freigibt — er braucht
  Labis Bestätigung im Dialog.
- **Genau 200 Treffer in der Mediathek:** `per_page=100` und „weiter, solange 100 kommen“ fragt Seite 3 ab und
  bekommt 400 `rest_post_invalid_page_number`. Nach `X-WP-TotalPages` blättern.
- **Eine Variante ohne eigenes Bild zeigt in `wc/v3` (Liste) das Produktbild.** Die zehn privaten
  Anthracite-Varianten des Andorra-Sweaters „wechselten“ so von 7665 auf 8395, ohne berührt zu sein
  (`context=edit` zeigt `image: null`).
- 160 Bilder laden: zwei Uploads nebeneinander, Pakete nach und nach anhängen, während schon geladen wird —
  513 s statt rund 19 Minuten. Die Schlussprüfung mit Aufnahmen aller 50 Farben braucht über 20 Minuten
  (im Hintergrund laufen lassen).

## 📦 12.12.2026: Versand und Rückgabe in den Produktdaten (live seit Push `b314cf3..a4e9af3`)

**Labi am 12.12.2026:** „ja, bau Versand und Rückgabe in die Produktdaten ein“. Anlass: eine Spam-Mail (SV Firm,
07.12.) bot „besser bei Google und ChatGPT gefunden werden“ an; das Offene davon war genau dieser Punkt (Search
Console 19.11.: Hinweis „shippingDetails“ und „hasMerchantReturnPolicy fehlen“ auf allen 21 Händlereinträgen).

**Geändert:** nur `lib/schema.ts` — jedes Angebot (`offers`) trägt jetzt `shippingDetails` und
`hasMerchantReturnPolicy`, je für genau seine Lieferländer (`eligibleRegion`):

| Angebot | Versand | Rückgabe |
|---|---|---|
| CHF (CH, LI) | CHF 9 → CH, LI | CH: `MerchantReturnNotPermitted` · LI: 14 Tage, Kunde zahlt Rücksendung, volle Erstattung, zurück nach CH (Basel) |
| EUR (17 EU-Länder) | 7 € → DE · 15 € → AT BE CZ DK EE ES FI FR HR IT LT LU LV NL PL PT | 14 Tage, Kunde zahlt Rücksendung, volle Erstattung, zurück nach DE (Rheinfelden) |

Quelle jeder Angabe: Rückgabe- und Widerrufsrichtlinie des Shops (live gelesen am 12.12.2026: „14 Tage ab …
Besitz“, „Sie tragen die unmittelbaren Kosten der Rücksendung“, Erstattung „einschliesslich der Lieferkosten“,
Rücksendeadressen Basel und Rheinfelden, Schweiz ohne Widerruf), Versandzonen 2–6. **Bewusst ohne Lieferzeit**
(`deliveryTime`): sie hängt am Ende der Vorbestellrunde, nicht am Bestelltag. Ein Land ausserhalb der EU, das
der Shop dazunimmt, bekommt keine Angabe, bis in `lib/schema.ts` eine Gruppe dafür steht.

**Lokal gemessen** (Produktionsbau, `next start`): **72 von 72 Produktseiten** (18 × 4 Sprachen) mit beiden
Angaben, Länder von Versand und Rückgabe je deckungsgleich mit `eligibleRegion`, 0 Fehler. `tsc` 0, Lint 0. Bau
ohne Schalter: `/de` 200 · `/de/irgendwas` 404 · `/de/produkt/albania-hoodie` 404 · `/de/shop-by-country` 404 ·
`/de/widerruf` 200 · `/de/datenschutz` 200.

**Live gemessen** (ausgeloggt, ohne Query-Parameter, 90 s nach dem Push, von Labi freigegeben: „ja“): **72 von 72**
Produktseiten mit beiden Angaben, 0 Fehler; Stichprobe `/fr/produkt/albania-sweater` wie oben in der Tabelle.
Mitgepusht wurde der ältere Commit `d14a08c` (nur diese Datei).

**Lieferdatum für Vorbestellungen (12.12.2026, Labi: „bau das Lieferdatum für Vorbestellungen schon mal ein“):**
Bei `PreOrder` trägt jedes Angebot `availabilityStarts` = Liefertermin der Runde, Mitternacht Zürich mit Versatz
(Runde 1: `2027-04-25T00:00:00+02:00`). Das Merchant Center liest daraus sein Pflichtfeld `availability_date`; ohne
es erscheint eine Vorbestellung dort nicht. Weiter als ein Jahr voraus: keine Angabe. `lib/schema.ts`
(`lieferdatumFuerGoogle`), `app/[locale]/produkt/[slug]/page.tsx`. Geprüft mit 14 Fällen (Sommer-/Winterzeit,
beide Umstellungstage, 365/367 Tage, Vergangenheit, kaputtes Datum, OutOfStock ohne Datum): alle bestanden.
Lokal 72 von 72 Produktseiten fehlerfrei, `availabilityStarts` heute auf keiner (alles OutOfStock bis 04.01.2027).
**Merchant Center:** weder unter josefgnther@gmail.com noch unter dem zweiten Google-Konto ein Konto (12.12.2026).

**Nachfrage nach Land, gemessen 12.12.2026** (Frage: weltweit versenden?): Warteliste `/join` (Supabase) **2 Einträge**,
beide Status `alt` (August und September 2026), ohne Länderwunsch, ohne Sprache, 0 bestätigt. Länder-Warteliste im
Shop (Snippet 18, `/waitlist/count` für alle 250 Länder): **0 bestätigte Einträge**. Vercel Web Analytics ist nicht
eingeschaltet — Besucherländer gibt es nicht. Ergebnis: keine Grundlage, um Länder über EU, CH, LI hinaus zu wählen.
**Supabase** antwortete um ~19:30 auf jede Abfrage mit Schlüssel mit **526** (ohne Schlüssel 401); nach Labis
Anmeldung im Dashboard: Status „Unhealthy“, aber nur **Realtime** gestört (nutzt nur das geparkte
`ReisezielVoting`), Datenbank, PostgREST, Auth gesund — danach Abfrage 200. Ursache nicht geklärt. Angekündigte
Wartung bei Supabase: **15.12.2026, 15:15–16:15**. Das Projekt hat **keine Sicherungen** (kostenloser Plan).

**Vercel Web Analytics seit 12.12.2026** (Labi: „schalte Web Analytics ein und push“): im Vercel-Projekt
eingeschaltet (Stufe Hobby, kostenlos, 50 000 Ereignisse im Monat, **30 Tage Verlauf**), Baustein
`components/Reichweite.tsx` im Wurzel-Layout. Schneidet jeden Adresszusatz ab (Tokens in `/join/bestaetigen`,
`/auth/callback`, Bestellnummer auf `/danke`), misst `/admin`, `/mein-bereich`, `/auth`, `/login`,
`/join/bestaetigen` nicht und **gar nichts bei «Global Privacy Control» oder «Do Not Track»**. `middleware.ts`
lässt `/_vercel/…` und den zufälligen Messpfad (`NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH`) an next-intl vorbei —
sonst würden sie zu `/de/_vercel/…` und antworteten 404. Am ausgelieferten Skript nachgelesen: **kein Cookie,
schreibt nichts**, liest aber bei jedem gemessenen Aufruf den leeren localStorage-Eintrag `__va_attribution`
(nicht, wenn `beforeSend` null liefert). **Rechtlich offen, von Labi bewusst so entschieden (12.12.2026):** nach
§ 25 TDDDG kann schon dieses Lesen einwilligungspflichtig sein; Alternative wäre eine eigene Zählung auf dem
Server ohne Skript. **Nie `identify()` einbauen** — dann schriebe das Skript eine Kennung aufs Gerät.
Datenschutzerklärung in vier Sprachen nachgezogen: Ziffer 4 (Standort), 5 (neuer Absatz Reichweitenmessung,
„keine Analyse-Tools“ gestrichen), 11 (lit. f), 12 (USA), 13 (Hashwert 24 h, Zahlen einen Monat). Verzeichnis der
Verarbeitungstätigkeiten Nr. 10 ergänzt, PDF neu erzeugt (nur lokal, `docs/privat/vertraege/`) — **die
EU-Vertreterin braucht die neue Fassung.** Abfragen: Vercel-MCP `aggregate_pageviews` mit `by: ["country"]`.
**Live gemessen 12.12.2026 nach Push `2d07397..15eac08`** (90 s bis live): Vercel vergibt den zufälligen Messpfad
`/cb8c2fcefad1a16a/` (Skript 200, `…/view` 200) — `/_vercel/insights/script.js` antwortet ebenfalls 200. Labis
Chrome sendet **Do Not Track** → kein Messaufruf (richtig). Mit im Tab abgeschaltetem Signal: Wechsel auf
`/de/agb?probe=geheim123#abschnitt` sendete `{"o":"https://onefam.ch/de/agb","dp":"/[locale]/agb"}` — Zusatz und
Anker weg, kein Referrer; Wechsel auf `/login?next=…` sendete nichts; `__va_attribution` blieb leer. Datenschutz
live in DE/FR/ES 200, EN unter `/datenschutz`. Die Abfrage über den Vercel-MCP antwortete direkt danach noch
„Web Analytics not found“ — später erneut versuchen.

**Datenbank-Sicherung seit 12.12.2026** (Labi: „richte die regelmässige Sicherung der Datenbank ein“). Supabase
sichert im kostenlosen Plan nichts. `tools/datenbank-sichern.mjs` holt über den Service-Schlüssel aus `.env.local`
**jede Tabelle, die PostgREST kennt** (Liste je Lauf frisch, neue Tabellen sind automatisch dabei) und **alle Konten**
(`/auth/v1/admin/users`), schreibt `docs/privat/sicherungen/datenbank-<Datum>_<Zeit>.json.gz` (Rechte 600, Ordner 700),
liest die Datei zur Gegenprobe wieder ein und löscht danach Sicherungen **älter als 30 Tage** (nie die neueste) —
die Frist steht so in Ziffer 13 der Datenschutzerklärung. Bei 526 und Netzfehlern vier Versuche mit 30 s Pause.
Läuft über launchd `~/Library/LaunchAgents/ch.onefam.datenbank-sicherung.plist`: **täglich 03:30** (schläft der Mac,
beim Aufwachen) **und bei jeder Anmeldung**; war der Mac aus, fällt die Nachtsicherung aus. Fehler: Zeile `FEHLER` in
`docs/privat/sicherungen/protokoll.log` und eine macOS-Mitteilung (der Fehlerweg ist nicht ausgelöst worden).
Erster Lauf von Hand und erster Lauf über launchd am 12.12.2026: **18 Tabellen, 107 Zeilen, 5 Konten, 3,9 KB**,
Zählung deckt sich mit `Content-Range` der Schnittstelle (u. a. product_costs 42, shipping_costs 44, waitlist 2).
Nicht gesichert: der Aufbau (steht in `supabase/migrations/`) und die Länder-Warteliste (liegt im Shop, WordPress).
- Prüfen: `node tools/datenbank-sichern.mjs --pruefen <datei>` · Abschalten: `launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/ch.onefam.datenbank-sicherung.plist`
- **Zurückspielen — nie geübt, nur im Notfall:** (1) Aufbau: Migrationen `0001`–`0018` der Reihe nach im SQL-Editor.
  (2) Konten zuerst, mit **derselben `id`** über `POST /auth/v1/admin/users` (`email_confirm: true`) — sonst passen
  `profiles`, `entries` usw. nicht mehr. (3) Tabellen über `POST /rest/v1/<tabelle>` mit dem Service-Schlüssel.
  **Achtung `pool_ledger`:** ein Trigger bucht jede Zeile auf `pool_state.amount_chf` — `pool_state` danach mit dem
  gesicherten Wert überschreiben, sonst steht der Pool doppelt da. (4) Zählung gegen `--pruefen` halten.

**EU-Vertreterin (12.12.2026):** Labi erkannte den Begriff nicht wieder — gemeint ist die Angehörige, die er am
06.12.2026 selbst bestimmt hat (siehe weiter unten). Er bringt die Unterlagen selbst vorbei: Druckmappe
`docs/privat/vertraege/Mappe_EU-Vertreterin_zum_Drucken_2026-12-12.pdf` (9 Seiten: Begleitzettel, Bestellung
zweifach, Verzeichnis Stand 12.12.2026). **Offen: beide Exemplare der Bestellung von beiden unterschrieben, eines
zurück zu Labi.** In Meldungen an Labi die Person mit ihrer Beziehung zu ihm nennen, nicht nur „die Vertreterin“.

**Bing Webmaster Tools, eingerichtet am 12.12.2026** (Labi mit Google angemeldet, Konto der Search Console;
Bing hat nur Lesezugriff auf die Search Console): `https://onefam.ch/` aus der Search Console übernommen, damit
ohne eigene Bestätigung; Rolle Administrator. Sitemaps kamen beim Übernehmen keine mit (0), deshalb
`https://onefam.ch/sitemap.xml` von Hand eingereicht — Meldung „successfully submitted“, Status „Processing“.
**Nicht** eingereicht: `shop.onefam.ch/onefam-sitemap.xml` — die Kundenseiten des alten Shops leiten seit 24.11.2026
auf onefam.ch um (Snippet 118). Möglich als Nächstes: IndexNow (braucht eine Schlüsseldatei auf onefam.ch, also
einen Push).

**Search Console, 12.12.2026** (Händlereinträge, Stand der Daten 11.12.26): **17 gültig, 0 ungültig**. Hinweise:
„hasMerchantReturnPolicy fehlt“ 17, „shippingDetails fehlt“ 17, „validFrom fehlt“ 8, „Keine globale Kennzeichnung
(GTIN oder Marke)“ 8. Für die ersten beiden **„Fehlerbehebung überprüfen“ gestartet** (Startdatum 12.12.26,
Google meldet das Ergebnis per Mail, meist nach einigen Tagen). Die anderen zwei bewusst nicht: `validFrom`
ist freiwillig, und eine GTIN haben eigene Produkte nicht (die Marke steht seit 19.11. drin).

**IndexNow, eingerichtet am 12.12.2026** (Labi: „mach IndexNow auch gleich“): Schlüssel in `lib/indexnow.ts`,
Datei `public/<schluessel>.txt`, Pfad in `DATEIEN_OHNE_SPRACHE` (`i18n/routing.ts`) — ohne den Eintrag leitete die
Middleware die Datei live mit **307** auf eine Sprachfassung um (gemessen vor dem Push). Melden mit
`tools/indexnow-melden.mjs`; das Skript prüft vorher, dass die Datei live stimmt. Lokal gemessen: Schlüsseldatei
200 mit genau dem Schlüssel (auch mit deutscher Browsersprache), `robots.txt`, `llms.txt`, Sitemap, `/de`,
`/fr/produkt/albania-hoodie` 200, `/de/irgendwas` 404; ohne Schalter dieselben 404/200 wie oben, Schlüsseldatei 200.
`tsc` 0, Lint 0. Probelauf vor dem Push: Abbruch „Schlüssel ist nicht live“ — richtig.
**Live** (Push `a4e9af3..3ccd265`): Schlüsseldatei nach 160 s 200 und richtig; `robots.txt`, `llms.txt`, Sitemap, `/de`,
`/fr/produkt/albania-hoodie` 200, `/de/irgendwas` 404, Produktdaten 72 von 72. **Erste Meldung** aller 1104 Adressen
der Sitemap: **403 `SiteVerificationNotCompleted`** (Bing prüft den Schlüssel beim ersten Mal selbst) — kein Fehler,
warten. Zwei Minuten später, 19:02: **200 angenommen**, 1104 Adressen. Ab jetzt nur geänderte Adressen melden.

**Offen:** Ergebnis der zwei Prüfungen abwarten; bei Bing in ein paar Tagen nachsehen, ob die Sitemap gelesen
ist (Spalte „URLs discovered“).

## 🌍 06.12.2026 (20:25, live seit 20:34): Ländertexte für 250 Länder in vier Sprachen, Shop-Seiten für Suchmaschinen geöffnet

**Labi am 06.12.2026:** „was dieses Land ausmacht … auf alle Länder übernehmen. Aber bitte tu nicht irgendwie so
Copy-Paste und einfallslos, sondern wirklich, was dieses Land ausmacht, was man wirklich über die sagt, belegte
Sachen … Und ich würde dann sagen, auch auf dem Shop oder auf der Website sollte alles SEO angepasst sein.“

**Live seit 06.12.2026, 20:34** (Push `a513151..1ee16dd`, von Labi freigegeben: „ja push“). Danach live gemessen
und die Übersetzungen gegengelesen — siehe „Nach dem Push“ unten. **Die Korrekturen aus dem Gegenlesen sind seit
06.12.2026, 20:55 live** (zweiter Push `1ee16dd..b314cf3` um 20:54, von Labi freigegeben: „ja push“). Jede
Freigabe galt für einen Push; vor dem nächsten wieder fragen.

### Was jetzt gilt

- **Ländertexte im Repo:** `content/laendertexte/{de,en,fr,es}.json`, je **250 Länder**, je sieben Felder (`fuer`,
  `motiv`, `sagt`, `detail`, `zeichen`, `fuer_wen`, `schluss`). Grössen (live, nach dem Gegenlesen): de 326 108 ·
  en 319 441 · fr 358 873 · es 322 981 Bytes. Gelesen nur serverseitig (`lib/shop/laendertexte.ts`). Snippet 68 und 70 im Shop sind nur noch
  Rückfall für die Logo-Linien.
- **Jede Länderadresse antwortet** (`/de/switzerland`, `/kosovo`, `/fr/turkey` …): mit Produkten als Kollektion
  (Albanien, Afghanistan, Andorra, Argentinien), sonst als Seite „noch nicht bestellbar“ mit Text, Zeichenbild und
  Warteliste (`components/shop/WunschLand.tsx`).
- **Übersicht „Nach Land shoppen“:** jede der 250 Kacheln ist ein Link auf ihre Länderseite und steht im HTML;
  das Fenster mit der Warteliste bleibt, darin neu „Mehr über <Land>“.
- **Suchmaschinen:** Länderübersicht, Länderseiten und Produktseiten sind nicht mehr auf „noindex“, haben eigene
  Titel und Beschreibungen (`lib/shop/seoTexte.ts`, Muster in `messages/*.json` → `shop_seo`), kanonische Adresse,
  Sprachverweise (en, de, fr, es, x-default), Brotkrumen und Produktdaten als JSON-LD (`lib/schema.ts`) und stehen
  in der Sitemap. `llms.txt` nennt den Shop auf onefam.ch.
- **Wonach gesucht wird** (an den Suchvorschlägen von Google abgelesen): immer „Land + Kleidungsstück“ —
  „albanien hoodie“, „albanien pullover“, „albania flag hoodie“, „sweat albanie“, „sudadera argentina“. Deshalb
  steht das vorn im Titel. **Nicht** benutzt: Trikot, Nationalmannschaft, Fanartikel (wer das sucht, will ein
  Fussballtrikot, und die Wörter gehören den Verbänden), Urlaub, Reisen (andere Suchabsicht).

### Wie die Texte entstanden sind

Arbeitsordner nur lokal: `docs/privat/laendertexte/`. Ablauf: Schreiber je Ländergruppe (`AUFTRAG-de.md`, Vorlage
sind die elf Bestandstexte) → unabhängige Prüfer mit Websuche (`AUFTRAG-pruefung.md`, Ergebnis in
`pruefung/<gruppe>.json`) → Annahme (`angenommen.json`) und Handkorrekturen (`korrekturen-hand.json`) →
`zusammenfuehren.py` → `final-de/` → Übersetzer je Sprache und Gruppe (`AUFTRAG-uebersetzung.md`) →
`pruefe-uebersetzung.py` → `zusammenfuehren-sprachen.py`.

- Prüfung der 239 neuen deutschen Texte: **266 Befunde** (zu stark 80 · Farbe 41 · Sprache 37 · unbelegt 29 ·
  heikel 27 · falsch 25 · nicht eigen 25 · Wort 2), **234 Angaben mit Quelle bestätigt**. 251 Vorschläge der Prüfer
  übernommen, die übrigen und weitere Stellen von Hand: **55 Handkorrekturen**.
- Die elf Bestandstexte gegengelesen. Berichtigt: **Albanien** („Sprache, die mit keiner verwandt ist“ war falsch —
  Albanisch ist ein eigener Zweig der indoeuropäischen Sprachen), **Brasilien** („ein Wort, das keine andere
  Sprache hat“ war zu stark), **Anguilla** („gewinnt“ — Sprachregel), **Antigua** (Doppelung). **Snippet 68 im Shop
  trägt noch den alten Albanien-Satz** — er wird nicht mehr gezeigt, solange die Seite den Repo-Text hat.
- Übersetzung: 30 Aufträge (3 Sprachen × 10 Gruppen), jede Gruppe im Prüfskript mit 0 Fehlern. Anrede: en „you“,
  fr „vous“ (Mehrzahl), es „vosotros“ — wie die Bestandstexte, auch für Lateinamerika. Von Hand nachgebessert:
  Burkina Faso fr („pays des hommes intègres“), Katar fr („bordeaux“), Litauen (Vergleich mit dem Wort der
  jeweiligen Sprache: fire, feu, fuego), Costa Rica („kleiner als Irland“ statt Bayern), Belgien und Schweiz es,
  Syrien es, Haiti es (Rufe ohne ¿ ¡), São Tomé (XVI), zwei englische Stellen mit „draw“.
- Wortprüfung über alle 250 Länder je Sprache (Glück, Gewinn, Preis als Auszeichnung, Los, Trikot und ihre
  Entsprechungen): **0 Treffer** in de, en, es; fr 1 Treffer „prix de la mariée“ (Brautpreis, kein Wort der
  Auszeichnung — bleibt). Kein „ß“, kein gerades Anführungszeichen, alle vier Dateien in gleicher Reihenfolge.

### Gemessen (lokal, Bau mit `NEXT_PUBLIC_SHOP_AUF_ONEFAM=1`, `next start` auf Port 3111, 20:20)

- **Alle 250 Länderadressen × 4 Sprachen = 1000 Abrufe: 1000 × Status 200, 0 Fehler.** Geprüft je Seite: Titel,
  Beschreibung ≤ 160, kanonische Adresse, kein noindex (Meta und Kopfzeile), fünf Sprachverweise, h1, der
  Einstiegssatz des Landes in der richtigen Sprache, kein `InStock`. 16 Kollektionsseiten, 984 Wartelisten-Seiten.
- Titel: 43 bis 95 Zeichen, je Sprache 250 verschiedene. **255 von 1000 über 60 Zeichen** (lange Ländernamen, vor
  allem fr und es; vor dem Weglassen der Marke bei langen Titeln waren es 591). Beschreibung: 92 bis 158 Zeichen.
- **Beschreibung mit eigenem Satz des Landes:** de 247 · en 249 · fr 222 · es 242 von je 250 (mit nur einer
  Fassung des Pflichtteils: 174 · 156 · 94 · 189).
- **Sitemap: 1104 Adressen, 640 343 Bytes**, keine doppelt, jede mit fünf Sprachverweisen (Länder und Linien
  1008, Produkte 72, Übersicht 4, feste Seiten 20). Vorher 366 Adressen.
- Übersicht: in jeder der vier Sprachen **250 Links auf Länderseiten** (326 508 bis 333 036 Bytes).
- Produktseiten: `OutOfStock` (Runde 1 ist „geplant“, Start 04.01.2027), Angebote CHF 75.00 / 65.00 / 40.00 für
  CH und LI, EUR 69.99 / 59.99 / 34.95 für die EU. `/fr/produkt/albania-shirt`: 2XS bis 3XL, 6 Farben.
- Handybreite 360 / 375 / 393 / 430 px (Chrome ohne Fenster über das Fernsteuer-Protokoll): `/de/switzerland`,
  `/de/shop-by-country`, `/fr/south-georgia`, `/es/saint-vincent-and-the-grenadines`,
  `/es/british-indian-ocean-territory` — **kein Überlauf**.
- **Gegenprobe ohne Schalter** (`NEXT_PUBLIC_SHOP_AUF_ONEFAM=0`, Port 3112): `/de/irgendwas`, `/irgendwas`,
  `/de/switzerland`, `/de/albania`, `/de/shop-by-country`, `/de/produkt/albania-hoodie`, `/de/warenkorb`,
  `/api/shop/katalog` → **404**; `/de`, `/de/widerruf`, `/llms.txt`, `/sitemap.xml` → 200; Sitemap 20 Adressen,
  keine Shop-Adresse; `llms.txt` nennt wieder shop.onefam.ch.
- `npx tsc --noEmit` ohne Meldung, `npm run lint` ohne Fehler (nur die bekannten `<img>`-Hinweise).

### Nach dem Push (06.12.2026, 20:34 bis 20:50): live gemessen, Übersetzungen gegengelesen

**Live, ausgeloggt, https://onefam.ch:**

- 20:36:50, zwei Minuten nach dem Push: `/de/switzerland` 200 (96 321 B) · `/kosovo` 307 → `/de/kosovo` (Schweizer
  IP, Spracherkennung) · `/fr/turkey` 200 (99 542 B) · `/es/brazil` 200 (96 022 B) · `/de/albania` 200 (108 098 B) ·
  `/de/shop-by-country` 200 (331 239 B) · `/de/produkt/albania-hoodie` 200 (152 862 B) · `/sitemap.xml` 200,
  **1104 Adressen, 640 343 Bytes** · `/llms.txt` 200 (1979 B) · `/robots.txt` 200 (137 B) · `/de/irgendwas` 404.
- **Alle 250 Länder × 4 Sprachen live (fertig 20:44): 1000 × Status 200, 0 Fehler** (dieselbe Prüfung wie lokal: Titel,
  Beschreibung, kanonische Adresse, kein noindex, fünf Sprachverweise, h1, Einstiegssatz, kein `InStock`).
  16 Kollektionsseiten, 984 Wartelisten-Seiten. Titel 43 bis 95 Zeichen, 255 über 60, je Sprache 250 verschiedene.
  Beschreibung 92 bis 158. Eigener Satz des Landes: de 247 · en 249 · fr 222 · es 242. **Deckt sich in jeder Zahl
  mit der lokalen Messung.** Englisch von einer Schweizer IP nur mit Cookie `NEXT_LOCALE=en` messbar.

**Übersetzungen gegengelesen** (im Bericht vor dem Push stand: nur per Skript und in Stichproben geprüft):
30 unabhängige Lektoren, je Sprache und Ländergruppe einer, haben **alle 250 Länder in en, fr und es** gegen das
Deutsche gelesen (`docs/privat/laendertexte/AUFTRAG-pruefung-uebersetzung.md`, Befunde in
`pruefung-uebersetzung/<sprache>-<gruppe>.json`, 33 Dateien). Kein Muttersprachler aus Fleisch und Blut — das bleibt
die Grenze dieser Prüfung.

| | Befunde | davon „fehler“ | „stil“ | übernommen | von Hand gefasst | abgelehnt | geänderte Felder | Länder |
|---|---|---|---|---|---|---|---|---|
| en | 83 | 21 | 62 | 75 | 7 | 1 | 211 | 168 |
| fr | 180 | 66 | 114 | 166 | 12 | 2 | 187 | 117 |
| es | 123 | 67 | 56 | 115 | 8 | 0 | 126 | 86 |

- **Kein Befund betraf eine falsche Tatsache oder ein verbotenes Wort.** Sinnfehler waren selten: fr Bulgarien
  („hochement de tête“ = Nicken statt Kopfschütteln), fr Jordanien („sur terre“ = auf der Erde statt an Land),
  es Monaco („apenas dos“ statt gut zwei Kilometer), es Namibia („menos poblada“ statt dünner besiedelt), es Irland
  („un par de cervezas“ statt ein Bier), en Luxemburg („at the office“ statt bei der Behörde), en VAE (Bezug
  verdreht). Deutsche Reste: fr Antarktis („Überwinterer“), fr Kurdistan („kurmandschi“).
- **Rund 80 Befunde waren nur Gross-/Kleinschreibung:** Sprachnamen stehen im Französischen und Spanischen klein
  (wolof, lingala, kiswahili), im Spanischen auch Völkernamen (los tuareg, los yoruba). Danach in allen Gruppen
  nachgezogen (Gambia, Belize es; Papiamento, Jèrriais fr). **Bleiben gross, weil Eigennamen in eigener
  Schreibung:** Kwéyòl, Kreyòl, Patwa, Lëtzebuergesch, Munegascu, CHamoru, Llanito, Dhivehi.
- **„Lachen“ ist in allen Sprachen „laugh / rire / risa“** — bei Afghanistan und Albanien stand „smile / sourire /
  sonrisa“ (aus den alten Bestandstexten). „Besa“ steht überall gross.
- **Abgelehnt mit Grund:** fr China („Tu as déjà mangé ?“ bleibt — ein zitierter Gruss, keine Anrede), fr Tokelau
  und Samoa („aux Samoa“ ist richtiges Französisch), en Liechtenstein („twice removed from the sea“ bleibt).
- **Eigener Fund über die Lektorate hinaus:** Im Englischen stand „bei euch“ **166-mal wörtlich als „with you“**
  („nobody eats alone with you“, „nobody who grew up with you“) — das liest sich als „zusammen mit dir“. An
  **161 Stellen ersetzt** (123 nach Regel: „where you come from, …“, beim zweiten Mal im Feld „among you, …“;
  38 von Hand), 5 bleiben, weil dort wirklich „mit dir“ gemeint ist. Werkzeug: `en-bei-euch.py`.
- Danach: jede der 33 Gruppendateien im Prüfskript **0 Fehler**; Enddateien: je 250 Länder, gleiche Reihenfolge,
  sieben Felder, kein gerades Anführungszeichen, kein „ß“; Wortprüfung en 0 · es 0 · fr 1 („prix de la mariée“).
- **Bau mit den korrigierten Texten:** ohne Schalter exit 0 und `/de/irgendwas`, `/irgendwas`, `/de/switzerland`,
  `/de/albania`, `/de/shop-by-country`, `/de/produkt/albania-hoodie`, `/de/warenkorb`, `/api/shop/katalog` → 404,
  `/de`, `/de/widerruf`, `/sitemap.xml` → 200; mit Schalter exit 0.
- **Mit den korrigierten Texten lokal nachgemessen** (neuer Bau mit Schalter, Port 3111, 20:47): wieder
  **1000 × Status 200, 0 Fehler**, 16 Kollektion, 984 Warteliste, Titel 43 bis 95, 255 über 60, Beschreibung
  92 bis 158, eigener Satz de 247 · en 249 · fr 222 · es 242. `/albania` (en): „… The double eagle sits inside the
  laugh. For everyone who never has to explain Besa.“

**Zweiter Push, live nachgemessen** (ausgeloggt, https://onefam.ch): Push 20:54:28, neuer Text live um 20:55:44
(`/albania` englisch: „… explain Besa.“). Danach **alle 250 Länder × 4 Sprachen: 1000 × Status 200, 0 Fehler**
(fertig 21:02), 16 Kollektion, 984 Warteliste, Titel 43 bis 95, 255 über 60, Beschreibung 92 bis 158, eigener Satz
de 247 · en 249 · fr 222 · es 242. Acht korrigierte Stellen wortgleich mit dem Repo auf der Live-Seite: `/georgia`
und `/mexico` (sagt, „where you come from“), `/fr/jordan` (fuer, „terres émergées“), `/fr/senegal` (fuer_wen,
„wolof“), `/es/monaco` (sagt, „algo más de dos“), `/es/gambia` (fuer_wen, klein), `/fr/antarctica` (detail,
„hivernant“), `/afghanistan` (motiv, „A laugh“). Sitemap 1104 Adressen, 640 343 Bytes; `/de/irgendwas` 404.

**Heikle Gebiete selbst gelesen** (deutsch, alle sieben Felder): Westsahara, Nordkorea, Zypern, Taiwan, Palästina,
Israel, Kurdistan, Kosovo, Serbien, Russland, Ukraine, China, Iran, Myanmar, Hongkong, Afghanistan, Syrien,
Saudi-Arabien, Irak. **Keiner nimmt Stellung** zu Status, Grenzen, Krieg oder Religion; alle bleiben bei Alltag,
Sprache, Essen, Bräuchen. Das ist mein Urteil, kein Ersatz für Labis eigenes Lesen bei den Ländern, die er kennt.

Werkzeuge im Arbeitsordner: `lektorat.py zeige|nimm <sprache>` (Befunde ansehen und übernehmen),
`lektorat-abgelehnt.json`, `lektorat-hand.json`, `voll.py` (Deutsch, alt, neu nebeneinander), `en-bei-euch.py`.
Der Stand vor dem Lektorat liegt in `en.vor-lektorat/`, `fr.vor-lektorat/`, `es.vor-lektorat/`.

### Geänderte Dateien

Zweiter Push (20:54): `content/laendertexte/{en,fr,es}.json` (ein Commit je Sprache), `docs/stand.md`.

Neu: `content/laendertexte/{de,en,fr,es}.json`, `lib/shop/laendertexte.ts`, `lib/shop/seoTexte.ts`,
`lib/shop/warteliste.ts`, `components/shop/WunschLand.tsx`.
Geändert: `app/[locale]/[kategorie]/page.tsx`, `app/[locale]/produkt/[slug]/page.tsx`,
`app/[locale]/shop-by-country/page.tsx`, `app/sitemap.ts`, `components/shop/LaenderWand.tsx`,
`components/shop/WartelisteEintrag.tsx`, `lib/llms.ts`, `lib/schema.ts`, `lib/seo.ts`, `lib/shop/katalog.ts`,
`lib/shop/typen.ts`, `messages/{de,en,fr,es}.json` (`shop_seo` neu; `shop_laender`: `intro`, `wunsch_stand`,
`wunsch_bild_alt`, `mehr_land`), `CLAUDE.md`, `docs/stand.md`.

### Fallen

- **Die Sitemap braucht den Katalog.** Antwortet der Shop nicht, ist nicht zu wissen, welche Länder Produkte
  haben; dann fehlen die 984 Wartelisten-Seiten in der Sitemap, bis er wieder antwortet (alle fünf Minuten neu).
- **Beim Messen im Browser trägt das Sprach-Cookie weiter.** Nach einem Besuch auf `/es/…` zeigt die Adresse ohne
  Präfix Spanisch (Umleitung über das Cookie). Englisch misst man ohne Cookies.
- **Von einer Schweizer IP leitet die Adresse ohne Präfix live auf `/de/…`** (307, Spracherkennung über den
  Vercel-Länderkopf). Englisch live messen: Cookie `NEXT_LOCALE=en` mitgeben. Lokal gibt es den Länderkopf nicht.
- **„bei euch“ nie als „with you“ ins Englische.** Es heisst dort „zusammen mit dir“. Richtig: „where you come
  from“, „among you“, „in your country“, „for you“ — je nach Satz.
- **Ein Lektorat übernimmt man nicht blind.** Von 386 Vorschlägen waren 30 schlechter als der Text oder hatten den
  deutschen Satz anders verstanden (Sint Maarten: „alle gemeint“ sind die Leute, nicht die vier Sprachen).
- **Das Prüfskript der Übersetzungen ist mit Absicht zu streng:** Es trifft im Spanischen auch „ganado“ (Vieh),
  weil es auf „gan…“ sucht. Umschreiben statt Ausnahme.
- **Wer einen Ländertext ändert, ändert ihn in allen vier Dateien** und lässt danach
  `python3 docs/privat/laendertexte/pruefe-uebersetzung.py <sprache> <gruppe>` laufen, wenn er über die
  Gruppendateien geht. Direkt in `content/laendertexte/` geändert: Form mit einem kurzen Skript prüfen (gleiche
  Kennungen, sieben Felder, nichts leer).

### Offen — Labi entscheidet

1. ~~Push und damit Freigabe für Google~~ — **Labi am 06.12.2026: „ja push“.** Offen bleibt, was nur Labi kann:
   Sitemap in der Google Search Console und bei Bing einreichen.
2. ~~Motive, die nicht die heutige amtliche Flagge zeigen~~ — **entschieden, Labi am 06.12.2026: „ja so
   lassen.“** Syrien (Flagge bis Dezember 2024), Kirgisistan (Flagge vor Dezember 2023), Afghanistan und Nordirland
   (Ulster-Banner) bleiben, wie sie sind. Der Text beschreibt das Bild, nicht die amtliche Flagge.
3. **Örtliche oder inoffizielle Flaggen:** Französisch-Guayana, St. Pierre und Miquelon, Guadeloupe, Martinique,
   Neukaledonien, Karibische Niederlande.
4. **Flaggen mit religiöser Schrift** (Saudi-Arabien, Irak, Iran) auf Kleidung — für manche Träger heikel.
   Markiert, nicht entschieden.
5. **Heikle Gebiete:** Westsahara, Nordkorea, Zypern, Kosovo, Taiwan, Palästina — die Texte bleiben beim Alltag und
   nehmen keine Stellung (am 06.12.2026 nach dem Push alle selbst gelesen, dazu 13 weitere, siehe oben). Labi liest
   die Länder, die er kennt.
6. **Kennungen in den Adressen:** `bolivien`, `surinam`, `new-guinea` (statt bolivia, suriname, papua-new-guinea).
   **Seit 20:34 live und in der Sitemap** — ändern nur noch mit 301-Weiterleitung von der alten Adresse.
9. ~~Push der Korrekturen aus dem Gegenlesen~~ — **Labi am 06.12.2026: „ja push“**, live seit 20:55.
7. **Im alten Shop** (nur Vorschlag, nichts geändert): Snippet 118 leitet pauschal mit 302 auf die Übersicht —
   besser gezielt mit 301 auf die passende Seite von onefam.ch; Snippet 70 nennt „Sweater“ statt der Suchwörter;
   Snippet 68 trägt den alten Albanien-Satz.
8. Grössenname „2XS“ (Shirt) gegen „XXS“ (Hoodie, Sweater) im Katalog — uneinheitlich.

## 👕 06.12.2026 (19:25): Shirt nur bis 3XL, sieben Farben abgeschaltet

**Labi am 06.12.2026:** „shirt bis 3xl dann halt so ausschreiben und im shop anpassen und überall wo nogtwendig.
die farben die es nicht gibt rausnehmen.“ Damit ist der Widerspruch aus dem Abschnitt darunter entschieden.

### Was jetzt gilt

| Shirt | Varianten vorher → aktiv | Farben, die bleiben | abgeschaltete Farben | Galeriebilder vorher → jetzt |
|---|---|---|---|---|
| `albania-shirt` 3168 | 82 → **48** (34 aus) | Aloe, Anthracite, Black, Glazed Green, Green Bay, White | Cool Heather Grey, Cotton Pink, Red | 63 → 42 |
| `afghanistan-shirt` 3786 | 84 → **48** (36 aus) | Anthracite, Black, Glazed Green, Green Bay, White, Worker Blue | Cotton Pink, Mindful Blue, Red | 45 → 30 |
| `andorra-shirt` 3108 | 80 → **24** (56 aus) | Anthracite, Black, Worker Blue | Aqua Blue, Cool Heather Grey, Cotton Pink, Mid Heather Grey, Mindful Blue, Red | 46 → 13 |
| `argentina-shirt` 2985 | 62 → **16** (46 aus) | Black, White | Aqua Blue, Cool Heather Grey, Cotton Pink, Mindful Blue, Red | 37 → 12 |
| `logo-black-shirt` 928 | 62 → **24** (38 aus) | Aloe, Anthracite, White | Cool Heather Grey, Cotton Pink, Red, Spectra Yellow | 9 → 5 |
| `onefam-logo-shirt` 665 | 84 → **40** (44 aus) | Anthracite, Black, Stargazer, White, Worker Blue | Cool Heather Grey, Cotton Pink, Mindful Blue, Red | 11 → 7 |

Jede verbleibende Farbe hat acht Grössen (2XS bis 3XL). Zusammen **254 Varianten abgeschaltet, 200 aktiv, 102 Bilder
aus den Galerien genommen.** Hoodies und Sweater sind unverändert (alle ihre Farben gibt es beim Cruiser 2.0 und
Changer 2.0, beide bis 5XL).

**Abgeschaltet, nicht gelöscht** — das ist meine Wahl, weil es sich zurücknehmen lässt: Die 254 Varianten stehen auf
„privat“ (in wp-admin: Haken „Aktiviert“ weg) und behalten Preis und EUR-Festpreis. Gelöschte Varianten müsste man
neu anlegen, und dabei fehlt der EUR-Festpreis (Fehlerbild 82,50). Die Bilder sind nur aus der Galerie genommen, die
Dateien liegen weiter in der Mediathek. Welche Varianten und Bilder es waren, steht nur lokal:
`docs/privat/shop-snippets/shirts-plan-06122026.json` (Plan) und `shirts-vorher-06122026.json` (vollständiger
Stand davor: jede Variante mit Status, Farbe, Grösse, Preisen, Bild; jede Galerie in ihrer Reihenfolge).

**Warum die Bilder mit herausmussten:** `lib/shop/katalog.ts` hängt jedes Galeriebild, das zu keiner angebotenen
Farbe gehört, an **jede** Farbe hinten an („ohneFarbe“). Ohne das Herausnehmen stünden beim Albanien-Shirt 21 Bilder
von roten, rosa und grauen Shirts hinter jeder anderen Farbe.

**Was bewusst blieb:** Die Attribute der Produkte nennen weiter alle Werte (5XL, Red …) — die abgeschalteten
Varianten hängen daran; die Store API zeigt diese Liste, Kunden sehen sie nicht. Snippet 119 zählt in der Gruppe
`shirt_sweater` weiter 176 Varianten (darunter 34 abgeschaltete); kaufbar werden sie dadurch nicht, die Kaufsperre
macht aus „nicht kaufbar“ nie „kaufbar“. Snippet 11 (Startseite des alten Shops, nicht mehr erreichbar) und
Snippet 23 (alte Produktseite) führen noch eine Grössenliste bis 5XL.

### Texte

| Snippet | was | vorher → nachher (Zeichen) |
|---|---|---|
| **70** Ländertexte | 14 Sätze je Sprache: „… unisex von XXS bis 5XL, das Shirt bis 3XL.“ (en „the T-shirt up to 3XL“, fr „le t-shirt jusqu’au 3XL“, es „la camiseta hasta 3XL“) | `88d3f8d011e7` → `fbb5ca70438f` (19 402 → 20 852) |
| **65** Meta-Beschreibung der alten Produktseite | Grösse je Teil: Shirt „XXS bis 3XL“, sonst „bis 5XL“ (erkannt am Slug-Ende `-shirt`) | `363dc0895ae4` → `04f1d4c3dede` (8 424 → 8 744) |

Beide vor dem Schreiben mit dem Export vom 05.12. verglichen (gleiche Prüfsumme), danach `code_error` leer, aktiv,
Geltungsbereich unverändert. Bauskript: `docs/privat/shop-snippets/paket_shirt_3xl_bauen-06122026.py`.
Snippet 61, 62 und 68 (Grössentabelle, Details, „XXS bis 3XL“) stehen seit dem Abschnitt darunter richtig.

### Gemessen

- **wc/v3 im eingeloggten wp-admin, alle 454 Shirt-Varianten:** CHF 40 und EUR-Festpreis 34.95 bei **allen**, vor und
  nach dem Eingriff; ausser dem Status hat sich an keiner Variante etwas geändert (Farbe, Grösse, Preise, Bild: 0
  Abweichungen). Keine falsch abgeschaltete, keine vergessene.
- **Katalog, ausgeloggt** (19:22): 18 Produkte × 4 Sprachen = **72 von 72 wie Soll** — Shirts mit 8 Grössen, ohne
  4XL/5XL, ohne die sieben Farben, kein Bild einer abgeschalteten Farbe, jedes Variantenbild in der Galerie; Hoodies
  und Sweater mit unveränderter Variantenzahl und 10 Grössen; Preise 40/34,95 · 65/59,99 · 75/69,99.
- **Ländertexte:** 6 Kategorien × 4 Sprachen = **24 von 24** mit dem neuen Satz.
- **Store API:** 18 Produkte, 0 kaufbar; Shirt-Varianten 48 · 48 · 24 · 16 · 24 · 40.
- **Vorbestellung:** 200, Runde 1, 04.01.–28.02.2027, Gruppen `hoodie` (84) und `shirt_sweater` (176), je „geplant“.
- **Meta-Beschreibung** (eingeloggt, `?of_alt=1`): Albanien-Shirt „Grössen XXS bis 3XL“, Hoodie und Sweater „bis 5XL“.
- **Vergleich** (`tools/shop-vergleich-messen.py`, 119 Adressen gegen die Messung von 19:07): alle 119 mit gleichem
  Status; anders sind die 24 Shirt-Seiten (Albanien de 41 505 → 28 959 Bytes, Andorra 35 184 → 14 325), 8 Kategorien,
  die Store API (304 555 → 215 575) und 4 Seiten von onefam.ch.
- **onefam.ch live, ausgeloggt** (19:24, zweiter Durchgang): **24 von 24** Shirt-Seiten ohne 4XL/5XL und ohne die
  sieben Farben; **48 von 48** Hoodie- und Sweater-Seiten weiter mit 5XL; **24 von 24** Länderseiten mit dem neuen
  Satz. Gegenprobe: Dasselbe Muster schlägt beim Albanien-Hoodie an (Cotton Pink, Red, 5XL) — es trifft das Richtige.
  Albanien-Shirt zeigt Aloe, Anthracite, Black, Glazed Green, Green Bay, White.

### Offen bei Labi

1. **Druckstoff hat bisher nur Schwarz angeboten.** Ob es die verbleibenden Farben dort gibt, ist nicht bestätigt —
   vor dem 04.01.2027 klären, sonst weitere Farben abschalten.
2. „GOTS-zertifiziert“ in den Texten: gilt für die Rohware des Herstellers (siehe Abschnitt darunter).
3. Push von `CLAUDE.md` und diesem Stand (nur Doku).

## 📦 06.12.2026 (19 Uhr): Rücksendeadresse in Deutschland, Produktangaben nach Stanley/Stella

**Labi am 06.12.2026 (Antwort auf die drei offenen Punkte unten):** „ich verpacke und verschicke selbst.
rücksendeungen aus eu gehen an die deutsche adresse. die produktbeschreibeung musst du aus den original tielen
nehmen von den herstellern also stynly stella … dort findest du die aktuellen prodkukte cruiser 2.0 und so weiter
und dort gibt auch druckstoff an welche grössen sie haben von den modellen“.

### Was jetzt gilt

| | |
|---|---|
| Packen und Versand | Labi selbst — **kein neuer Empfänger von Kundendaten**, Datenschutz Ziffer 6 („versenden wir selbst“) stimmte schon |
| Rücksendung aus der EU | **OneFam, c/o N. Bajrami, Werderstrasse 34, 79618 Rheinfelden (Baden), Deutschland** — kein Zoll |
| Rücksendung aus Liechtenstein | weiter Basel (Schweizer Zollgebiet) |
| Hoodie | Stanley/Stella **Cruiser 2.0, STSU177** — 350 g/m², Relaxed Medium Fit, XXS–5XL (unverändert das Modell) |
| Sweater | Stanley/Stella **Changer 2.0, STSU178** — 350 g/m², Relaxed Medium Fit, XXS–5XL (unverändert das Modell) |
| Shirt | **neu Sparker 2.0, STTU171** statt Creator 2.0 (STTU169): **215** statt 180 g/m², Relaxed Fit, kardiert statt gekämmt, **nur XXS–3XL** |

„Die deutsche Adresse“ ist **meine Lesart**: Es gibt im Projekt genau eine (`EU_VERTRETUNG` in `lib/schema.ts`).
Die Belehrung nennt **beide** Adressen, wie es das
amtliche Muster vorsieht („an uns oder an …“); der praktische Hinweis darunter sagt, welche man nimmt.

**Quellen der Produktangaben:** Produktblätter des Herstellers in
`~/Projekte/onefam-material/produkte/stanley-stella/` (`STSU177_`, `STSU178_`, `STTU171_Produktblatt.pdf`; das Blatt
zum Cruiser am 06.12.2026 von der Seite des Herstellers geholt). Modelle laut Angebot Druckstoff AG20202888 vom
27.11.2026. GOTS, OEKO-TEX und Fair Wear stehen auf allen drei Blättern; Herkunft Bangladesch (Weben, Färben, Nähen).

| | Sparker 2.0 (Shirt) | Changer 2.0 (Sweater) und Cruiser 2.0 (Hoodie) |
|---|---|---|
| Grössen | XXS XS S M L XL 2XL 3XL | XXS XS S M L XL 2XL 3XL 4XL 5XL |
| Halbe Brustweite | 47,5 · 49,5 · 51,5 · 55,5 · 58,5 · 61,5 · 65,5 · 69,5 | 51 · 53 · 55 · 59 · 62 · 65 · 69 · 73 · 78 · 83 |
| Rückenlänge | 64 · 67 · 71 · 75 · 77 · 79 · 81 · 83 | 64 · 67 · 71 · 74 · 76 · 78 · 80 · 82 · 84 · 85 |
| Ärmellänge | 20 · 21 · 22,5 · 24 · 24,5 · 25 · 25,5 · 26 | 58,5 · 60,5 · 64,5 · 66,5 · 68,5 · 69 · 69,5 · 69,5 · 69,5 · 69,5 |
| Stoff | 100 % Bio-Baumwolle, ringgesponnen, kardiert, locker gestrickter Single Jersey, 215 g/m² | 100 % Bio-Baumwolle, ringgesponnen, gekämmt, innen angeraut, 350 g/m² |

Der Satz „Bei melierten Farben: 80/20 …“ ist gestrichen: Laut Blatt weicht nur **Heather Haze** ab (80/20, GRS statt
GOTS), und diese Farbe führt kein Produkt im Shop.

### ⚠️ Widerspruch — am selben Abend entschieden, siehe Abschnitt darüber

**Stand 19:25: Shirt bis 3XL, die sieben Farben abgeschaltet, Snippet 70 und 65 nachgezogen.** Was folgt, ist der
Befund davor.

- **Druckstoff** (27.11.2026): „Bei der Farbe schwarz sind alle Artikel von XXS bis 5XL verfügbar“.
  **Der Hersteller** führt den Sparker 2.0 nur **XXS–3XL** (Produktblatt und Produktseite; für 4XL und 5XL gibt es
  keine Masse). Ich habe beim Shirt den Hersteller genommen: Text „XXS bis 3XL“, Grössentabelle mit acht Spalten.
- **Der Shop führt beim Shirt weiter 4XL und 5XL** (alle sechs Shirt-Produkte, zehn Grössen) — an den Varianten ist
  nichts geändert. Text und Auswahl widersprechen sich also, bis das entschieden ist. Bestellbar ist bis 04.01.2027 nichts.
- **Farben:** 7 der 15 Shirt-Farben im Shop gibt es beim Sparker 2.0 nicht (Aqua Blue, Cool Heather Grey, Cotton
  Pink, Mid Heather Grey, Mindful Blue, Red, Spectra Yellow); beim Albanien-Shirt 3 von 9 (**Red, Cotton Pink, Cool
  Heather Grey**). Alle Hoodie- (19) und Sweater-Farben (18) des Shops gibt es beim Cruiser 2.0 und Changer 2.0.
  Druckstoff hat bisher nur Schwarz angeboten.
- **Noch nicht nachgezogen, weil es an dieser Entscheidung hängt:** Snippet 70 (Ländertexte, „unisex von XXS bis
  5XL“, 56 Stellen) und Snippet 65 (Meta-Beschreibungen, „Grössen XXS bis 5XL“, 4 Stellen).
- **„GOTS-zertifiziert“** steht in den Produkttexten für die Rohware. Zertifiziert ist das Rohteil des Herstellers;
  ob Druckstoff selbst zertifiziert ist, ist nicht geklärt. Wortlaut unverändert gelassen — Labi entscheidet.

### Im Shop eingespielt (wp-admin, mit Labis Anmeldung) — Prüfsummen SHA-256, erste 12 Zeichen

Paket aus `docs/privat/shop-snippets/paket_ruecksendung_produkt_bauen-06122026.py` (liest die Exporte, prüft alle
Ersetzungen auf genau einen Treffer, schreibt `einspielen-ruecksendung-produkt-06122026.json` und
`soll-nach-ruecksendung-produkt-06122026.json`). Das Paket kam über ein Datei-Feld in die Seite (371 KB), der Browser
hat nur angewendet und Prüfsummen verglichen. Vor jedem Schreiben stimmte der Ausgangsstand, danach `code_error` leer,
alle sechs aktiv, Geltungsbereich und Priorität unverändert.

| Snippet | was | vorher → nachher (Zeichen) |
|---|---|---|
| **11** Router (englische Quelle) | Rückgaberichtlinie: zwei Absätze (Rücksendeadressen, praktischer Hinweis) | `8ddcec17ca92` → `674650269381` (2 561 647 → 2 561 846 Codepunkte, 2 562 346 UTF-16) |
| **42** Wörterbuch `recht` | dieselben zwei Absätze in de, fr, es | `c250c9783352` → `2f431446b51f` (238 105 → 239 075) |
| **117** Widerrufsbelehrung in der Bestellmail | dieselben zwei Absätze; Quelle `docs/shop-snippets/onefam-widerruf-mail.php` | `32ba79a70751` → `fbc2eb1116bd` (9 795 → 10 468) |
| **61** Grössentabellen | Shirt: Sparker 2.0, acht Grössen; Kopfzeile richtet sich nach der Zahl der Werte | `f306e53ed49a` → `8d5f72a5edf0` (8 630 → 8 996) |
| **62** Produktdetails | Stoff, Passform (eigene Zeile fürs Shirt), Verarbeitung nach den Blättern, STTU171 | `605ebb73b963` → `342b9da7c0bc` (9 476 → 10 341) |
| **68** Produkttext „Wie es sich trägt“ | 12 Ersetzungen (3 Teile × 4 Sprachen) | `3ad529265cbe` → `28c0d30dafe8` (71 175 → 71 969) |

Snippet 11 antwortete beim Schreiben wie immer mit leerem Rumpf (Status 200, 0 Zeichen, 8,0 s); nach dem Neuladen
stimmten Länge und Prüfsumme. Snippet 69 (Klappe „Versand und Rückgabe“) nennt keine Rücksendeadresse — unverändert.

### Gemessen

- **Rückgaberichtlinie, ausgeloggt, vier Sprachen** (`/refund-policy/`, `/de/…`, `/fr/…`, `/es/…`): je 200
  (289 284 · 289 446 · 289 557 · 289 470 Bytes); beide neuen Absätze je 1× im Seitenrumpf, die alten 0×; das
  Wörterbuch der Seite enthält beide neuen Schlüssel. Im Browser gelesen: de, fr, es übersetzt, kein englischer Rest.
- **Kaufbedingungen und Versandrichtlinie** (en) nach „Basel“, „customs declaration“, „return“ durchsucht: keine
  weitere Stelle zu Rücksendungen.
- **Bestellmail-Vorschau** (`/wp-json/onefam/v1/widerruf-mailvorschau?lang=…`, eingeloggt): 200 in de, en, fr, es;
  21 Absätze; neue Adresse und neuer Hinweis je vorhanden, alter Hinweis weg, kein englischer Rest
  (3 784 · 3 498 · 4 064 · 3 991 Zeichen).
- **Produktseite direkt** (eingeloggt, `?of_alt=1`): Shirt mit acht Grössen XXS–3XL, „215 g/m²“, „STTU171“.
- **Katalog** (19:05 Ortszeit, nach Ablauf des Zwischenspeichers von 10 Minuten, mit Cookie `ofl=<sprache>`):
  18 Produkte × 4 Sprachen = **72 von 72** mit neuem Text, ohne „180 g“, „STTU169“, „moderne mittlere Passform“,
  „melierten Farben“, „45,5“; Grössentabelle beim Shirt 8 Spalten, bei Sweater und Hoodie 10. Die ersten Durchgänge
  zeigten 0 von 72: Der Katalog war um 18:55:37 gebaut worden (Vorher-Messung), also vor dem Einspielen. Geleert
  wird er nur beim Speichern eines Produkts — sonst hilft nur warten.
- **Vergleich** (`tools/shop-vergleich-messen.py`, 119 Adressen, vorher gegen nachher): **alle 119 mit gleichem
  Status**; 27 gleich, 92 anders — 72 Produkte (Shirt −131 bis −189 Bytes, Sweater −23 bis +82, Hoodie +32 bis +116),
  16 Rechtsseiten (je +992 Bytes durch das gemeinsame Wörterbuch, Rückgaberichtlinie +1 193), 4 Seiten von onefam.ch
  (gleiche Länge, ändern sich bei jedem Abruf).
- **onefam.ch live, ausgeloggt** (19:07): **72 von 72** Produktseiten mit neuem Text und ohne alte Angaben. Erster
  Durchgang 1 von 72, zweiter 54 von 72 (jede Seite wird alle 300 s neu gerechnet, der erste Abruf stösst das an).
  **Falle:** `/produkt/<slug>` ohne Sprachpräfix liefert von hier aus ohne Cookie Deutsch (Spracherkennung) — für
  Englisch mit Cookie `NEXT_LOCALE=en` messen, sonst misst man die deutsche Seite zweimal.
- **Nicht aus den Blättern, unverändert gelassen:** „Maschinenwäsche bei 30 °C“ und „Nicht in den Trockner“ in der
  Pflegezeile (die Blätter nennen nur: ähnliche Farben zusammen, nicht über den Druck bügeln, auf links).

### onefam.ch (lokal, **nicht gepusht**)

| Datei | was |
|---|---|
| `messages/legal/{de,en,fr,es}.json` | Datenschutz Ziffer 6: neuer Punkt „Rücksendungen“ (Rücksendeadresse in Deutschland = Anschrift der Vertreterin; wer das Paket annimmt, sieht Namen und Anschrift des Absenders). Ziffer 12: Deutschland auch für Rücksendungen aus der EU |
| `docs/shop-snippets/onefam-widerruf-mail.php` | Quelle von Snippet 117 nachgezogen |
| `lib/shop/kasse.ts` | Kommentar zum Widerruf fortgeschrieben (zwei Adressen) |
| `CLAUDE.md` | Rücksendeadressen; Rohware und offene Shirt-Frage |

Lokal: `tsc` 0, Lint ohne Fehler, Bau sauber; gebaute Seite `/de/datenschutz`, `/datenschutz`, `/fr/…`, `/es/…` je 200
mit dem neuen Punkt, `/de/irgendwas` 404. Nur lokal: Verarbeitungsverzeichnis Nr. 4 ergänzt und als PDF neu erzeugt
(`docs/privat/vertraege/`) — **das Exemplar bei der Vertreterin ist damit alt.**

### Offen bei Labi

1. ~~Shirt: 4XL/5XL und fehlende Farben~~ — erledigt um 19:25, siehe Abschnitt darüber.
2. ~~Push der Datenschutz-Ergänzung~~ — gepusht 19:13 (`e32d873..a70c0ef`); live um 19:14 gemessen: `/de/datenschutz`,
   `/datenschutz`, `/fr/…`, `/es/…` je 200 mit dem neuen Punkt in Ziffer 6 und 12; `/de`, `/de/shop-by-country`,
   `/de/albania`, `/de/produkt/albania-shirt`, `/de/warenkorb`, `/de/kasse`, `/de/widerruf`, `/fr`, `/es`, `/` je 200,
   `/de/irgendwas` 404.
3. Verarbeitungsverzeichnis neu ausdrucken und der Vertreterin geben.

## 🧾 06.12.2026 (spät): Vorbestellung in Gruppen — im Shop eingespielt, Versand neu, AGB neu

**Dieser Abschnitt gilt. Der nächste (erste Fassung, „50 Vorbestellungen“) ist überholt und nur noch Herkunft.**

**Nachtrag um 19 Uhr:** Rücksendeadresse und Produktangaben stehen im Abschnitt darüber; die Punkte 2 bis 4
unter „Offen bei Labi“ sind damit erledigt.

**Labi am 06.12.2026 (Antwort auf sieben Punkte):** Push ja · Start der ersten Runde **04.01.2027** · „aus
deutschland wird an die eu länder geschickt. innerhalb schweiz nur von der schweiz aus“, Versandkosten nach
aktuellen Paketpreisen · **„ab 25 bestellungen … hoodie nur mit sieb druck also muss das separat sein“**, Shirt und
Sweater zählen zusammen · das Geld bleibt liegen, bis die Mindestmenge erreicht ist, sonst Erstattung · Stornierung
bis zum Auftrag kostenlos: „so lassen“, wenn es Sinn ergibt (tut es, siehe unten). **Nachtrag am selben Abend:**
„muss deutsche versandpreise in euro und die in der schweiz und lichtenstein in chf“.

### Was jetzt gilt

| | |
|---|---|
| Runde 1 | Start **04.01.2027**, Ende **28.02.2027** (56 Tage), Lieferung spätestens **25.04.2027** (Ende + 56 Tage) |
| Gruppe `hoodie` | Albanien-Hoodie (Produkt 2681, 84 Varianten), Mindestmenge **25 Stück** |
| Gruppe `shirt_sweater` | Albanien-Sweater 2722 und -Shirt 3168 (176 Varianten), zusammen **25 Stück** |
| Alles andere | gesperrt, auf onefam.ch steht die Warteliste |
| Versand | Deutschland **7,00 €** · übrige 16 EU-Länder **15,00 €** · Schweiz und Liechtenstein **CHF 9.00** |
| Versandweg | EU aus Deutschland, Schweiz und Liechtenstein aus der Schweiz — für den Kunden kein Zoll |

**Gezählt werden Stück, nicht Bestellungen** — meine Lesart von „25 Bestellungen“, weil Druckstoff 25 Stück je
Motivgrösse verlangt. Eine Zeile im Snippet, falls Labi es anders will.

**⚠️ Die Runde öffnet am 04.01.2027 von selbst.** Bis dahin ist nichts bestellbar. Soll sie nicht öffnen (Konstanz
nicht registriert, Muster von Druckstoff nicht gut): im Snippet 119 `start` leeren.

### Im Shop eingespielt (wp-admin, mit Labis Anmeldung) — Prüfsummen SHA-256, erste 12 Zeichen

| Snippet | was | vorher → nachher |
|---|---|---|
| **119 (neu)** „OneFam Vorbestellung (Runde und Kaufsperre)“ | global, aktiv, 21 593 Zeichen; Quelle `docs/shop-snippets/onefam-vorbestellung.php` | — → `f921d51e181b` |
| **102** Lieferzeit „3-7 Werktage“ | **abgeschaltet** (Code unverändert, 1 910 Zeichen); Snippet 114 prüft `function_exists`, der Katalog liefert `lieferzeit` nicht mehr | aktiv → aus |
| **68** Produkttext | „Gedruckt wird erst, wenn du bestellst.“ → „Hergestellt wird in Vorbestellrunden.“, vier Sprachen, je 3× | `4ddb07acfefe` → `3ad529265cbe` (71 175) |
| **69** Klappe „Versand und Rückgabe“ | Vorbestellrunden, Versandweg, kein Zoll; abends: Beträge „7 € / 15 € / CHF 9“ | `0dfa8c734fa3` → `23f1633da6e1` → `68395c29f58d` (12 062) |
| **11** Router (englische Quelle) | nachmittags Versandrichtlinie; abends AGB, Rückgaberichtlinie, Versandtabelle in Euro (33 Ersetzungen) | `4215df4b23e5` → `77fe7e2affec` → `8ddcec17ca92` (2 561 647 Codepunkte, 2 562 147 UTF-16) |
| **42** Wörterbuch `recht` | die zugehörigen de/fr/es; 163 → 168 Einträge | `9b8af2700efb` → `b75929a1107b` → `c250c9783352` (238 105) |

Snippet-Bestand danach: **70** (62 aktiv, 8 inaktiv — neu 119 aktiv, 102 inaktiv).

**Versandzonen (WooCommerce → Versand), jede `flat_rate`, „Standard“:**

| Zone | Länder | bis 06.12. | jetzt (CHF im Shop) | zeigt der Shop |
|---|---|---|---|---|
| 2 Deutschland | DE | 7 | **6.36** | 7,00 € · CHF 6.36 |
| 3 Schweiz & Liechtenstein (umbenannt) | CH, **LI** (aus Zone 4 geholt) | 18 (nur CH) | **9** | CHF 9.00 · 9,90 € |
| 4 Kern- & West-EU | AT BE CZ DK FR IT LU NL PL ES | 12 | **13.64** | 15,00 € · CHF 13.64 |
| 5 Ost-EU & Baltikum | HR EE LV LT | 16 | **13.64** | 15,00 € |
| 6 Nordeuropa | FI PT | 26 | **13.64** | 15,00 € |

**Warum krumme CHF-Werte:** Die Grundwährung des Shops ist CHF, CURCY (kostenlose Fassung) rechnet Versand mit dem
festen Kurs **1,10** um und kennt **keinen Versand-Festbetrag je Währung** (auf der Einstellungsseite nachgesehen:
Kurs 1.10, Gebühr 0, 2 Dezimalstellen; Festpreise gibt es nur für Produkte). 6.36 × 1,10 = 6,996 → 7,00 €;
13.64 × 1,10 = 15,004 → 15,00 €. **Wer den Kurs ändert, ändert die Euro-Versandpreise.** WooCommerce rundet die
Kosten vorher auf zwei Stellen — 6,99 € liesse sich deshalb nicht sicher treffen. Steuern sind im Shop aus, 0 Steuersätze.

**Recherche (06.12.2026), worauf die Beträge fussen:** DHL online ab Deutschland: Paket 2 kg Inland 6,19 €, 5 kg
7,69 €; Päckchen M Inland 5,19 € (ab 01.01.2027 nur bis 1 kg, S nur 5 cm hoch — ein Hoodie geht als Paket 2 kg);
EU einheitlich: Paket 2 kg 14,49 €, 5 kg 17,49 €, Päckchen M EU 10,49 € (Verfolgung nicht belegt). Schweizer Post:
PostPac Economy bis 2 kg CHF 7.50 online (Liste 9.00), bis 10 kg 10.50; Priority 9.00 / 12.00; Haftung bis CHF 500.
Liechtenstein: „Paketetiketten Inland“ gilt laut post.ch für Schweiz und Liechtenstein, der Inlandtarif ist nicht
ausdrücklich belegt. **Die Pauschale deckt Etikett und Verpackung, aber nicht die Umsatzsteuer darauf** (7,00 €
brutto sind bei 19 % 5,88 € netto, das Etikett kostet 6,19 €); ab drei Teilen braucht es das 5-kg-Paket.

**Rechtstexte des Shops (vier Sprachen, Quelle `docs/privat/shop-snippets/paket_agb_bauen-06122026.py`,
Lesefassung `docs/privat/vorbestellung-rechtstexte-entwurf-06122026.md`):**
AGB Ziffer 1 (gelten für Bestellungen über onefam.ch **und** shop.onefam.ch — vorher nur shop.onefam.ch, die Kasse
läuft aber auf onefam.ch), 3 (Zahlung bei Bestellung, Einfuhr-Satz weg), **4 neu** (Vorbestellrunden, Mindestmenge
je Gruppe, verbindlicher Liefertermin, Teil-Rücktritt mit Erstattung binnen 14 Tagen, Nachfrist), 5 (Widerruf ab
Vertragsschluss; Begründung „einzeln bedruckt“ weg), 7 (kein Zoll; Ausnahme Kanaren, Ceuta, Melilla).
Rückgaberichtlinie Ziffer 1 Absatz 2, **2 neu** (kostenlos stornieren, bis der Auftrag an den Hersteller geht), 5
(„Produktionspartner“ weg), **6 neu** (Zoll), 7 (Verweis auf AGB 4). Stand-Datum beider: 6. Dezember 2026.
Versandrichtlinie: Vorbestellrunden, Versandweg, Tabelle (EUR 7.00 · 16× EUR 15.00 · 2× CHF 9.00), Zoll.
**Widerrufsbelehrung und Musterformular sind wörtlich geblieben.**
**Bewusst nicht geregelt: Teillieferungen** — eine Bestellung, eine Sendung; sonst passte die Widerrufsbelehrung
(Frist ab Erhalt „der Ware“) nicht mehr.
Garantiert ist nicht, dass ein Gericht jede Klausel hält (§ 308 Nr. 3 und 8 BGB, Art. 6 und 18 RL 2011/83/EU).

### Gemessen, ausgeloggt

- **Endpunkt** `GET /wp-json/onefam/v1/vorbestellung`: 200 · `nr` 1 · `start` 2027-01-04 · `ende` 2027-02-28 · Gruppen
  `hoodie` (albania-hoodie, 84 Varianten) und `shirt_sweater` (albania-sweater, albania-shirt, 176 Varianten), je
  Status `geplant`, Mindestmenge 25, Liefertermin 2027-04-25. Zähler (nur Verwalter): 0 von 25 und 0 von 25, ohne
  Anmeldung 401. Mailvorschau 200 in de, en, fr, es (de 800, en 781, fr 812, es 798 Zeichen).
- **Store API:** 18 Produkte, **0 kaufbar**, 18 auf Lager (vorher 18 kaufbar).
- **Vergleich nachmittags** (`tools/shop-vergleich-messen.py`, 119 Adressen): 98 gleich, 21 anders — 16 Rechtsseiten
  (Kaufbedingungen, Rückgabe, Impressum je −1 803 Bytes, Versandrichtlinie −2 125; alle laden dasselbe Wörterbuch),
  4 Seiten von onefam.ch, 1 Store API. Datenschutz weiter 302.
- **Katalog** (17:51, nach Ablauf des Zwischenspeichers, **mit Cookie `ofl=<sprache>`** — ohne antwortet er mit 409
  `onefam_sprache`, das sah kurz wie ein Ausfall aus): 18 Produkte × 4 Sprachen = **72 von 72** mit neuem Text, ohne
  „DHL“, „GLS“, „CHF 26“, „2–4“, „3-7“, ohne `lieferzeit`.
- **Vergleich abends** (119 Adressen gegen den Nachmittag): **alle 119 mit gleichem Status.** Rechtsseiten je Sprache:
  Kaufbedingungen 32 Textknoten, Rückgabe 42, Versand 36 — **0 ohne Übersetzung, 0 alte Angaben** in en, de, fr, es.
  Versandtabelle: 19 Zeilen, EUR 7.00 × 1, EUR 15.00 × 16, CHF 9.00 × 2.
- **Im Browser angesehen:** Versandrichtlinie de und fr übersetzt. **Falle:** Chrome übersetzt die spanische Seite
  von sich aus ins Deutsche — die Anzeige taugt dort nicht als Beleg, das Wörterbuch im Quelltext schon.

### onefam.ch (dieser Push)

| Datei | was |
|---|---|
| `lib/shop/vorbestellung.ts`, `.test.ts` | Runde mit **Gruppen** (`gruppen[]` mit eigenem Status, Mindestmenge, Liefertermin); 47 Prüfungen. **Eine Antwort im alten Aufbau gilt als „keine Runde“** → alles gesperrt |
| `app/api/shop/warenkorb/route.ts` | `hinzu` nur für Varianten einer offenen Gruppe, sonst 409 `gesperrt` |
| `components/shop/VorbestellHinweis.tsx` | je Gruppe ein Satz zur Mindestmenge |
| `lib/shop/kasse.ts`, `WarenkorbAnsicht.tsx`, `KasseAnsicht.tsx` | der Hinweis für CH und LI sagt jetzt, dass **kein** Zoll anfällt (`shop_kasse.einfuhr`) |
| `messages/{de,en,fr,es}.json` | `vb_ablauf_hoodie`, `vb_ablauf_shirt_sweater`, `vb_ablauf`, `vb_erstattung`, `shop_kasse.einfuhr` |
| `docs/shop-snippets/onefam-vorbestellung.php` | Quelle von Snippet 119 (Gruppen) |

Lokal: Tests 47 von 47, `waehrung.test.ts` bestanden, `tsc` 0, Lint ohne Fehler. Bau **ohne** Schalter: `/de` 200 ·
`/de/irgendwas` 404 · `/de/produkt/albania-hoodie` 404 · `/de/shop-by-country` 404 · `/de/warenkorb` 404 · `/de/kasse`
404 · `/de/widerruf` 200 · `/de/datenschutz` 200 · `/api/shop/warenkorb` 404. Bau mit **vorgespielter** offener Runde
(Start 01.12.2026, Ende 25.01.2027, Lieferung 22.03.2027): Albanien-Hoodie „Hoodies werden hergestellt, sobald
25 Stück …“, Shirt und Sweater „… sobald zusammen 25 Stück …“, in de, en, fr, es; Argentinien und Logo Black gesperrt.

**Nicht geprüft, weil der Shop bis 04.01.2027 nichts in den Warenkorb lässt** (keine Ausnahme für Verwalter):
Warenkorb und Kasse mit offener Runde im Gruppen-Aufbau, und die **Versandbeträge an der Kasse** (Soll: Deutschland
7,00 €, Österreich 15,00 €, Schweiz CHF 9.00; CHF-Gerät nach Deutschland CHF 6.36, EUR-Gerät in die Schweiz 9,90 €).
Beides gehört in Labis Testkauf am ersten Tag.

### Live nach dem Push `b45738f..e32d873` (06.12.2026, 18:24–18:28, ausgeloggt)

- Albanien-Seiten nennen den Start: „Die Vorbestellung für diese Kollektion startet am 4. Januar 2027.“ — **12 von 12**
  (3 Produkte × 4 Sprachen). Der alte Bau zeigte dort nur „Zurzeit nicht bestellbar“.
- **Alle 72 Produktseiten** (18 × 4 Sprachen): neue Versandbeträge im Klapptext („7 € nach Deutschland, 15 € in die
  übrigen EU-Länder, CHF 9 …“), „Hergestellt wird in Vorbestellrunden“, kein Kaufknopf, kein „3-7“, „DHL“, „GLS“,
  „CHF 26“, „CHF 14“, „einzeln für dich gedruckt“. Erster Durchgang 8 von 72 (Zwischenspeicher von Vercel), 45 s später **72 von 72**.
- Shop-Katalog: 72 von 72 mit den neuen Beträgen.
- `/de` 200 · `/de/shop-by-country` 200 · `/de/albania` 200 · `/de/warenkorb` 200 · `/de/kasse` 200 · `/de/widerruf` 200 ·
  `/de/datenschutz` 200 · `/de/irgendwas` 404 · `/en` `/fr` `/es` 200 · `/api/shop/warenkorb` 200 (leer, `gesperrt` false).

### Offen bei Labi

1. **Vor dem 04.01.2027:** Registrierung Konstanz, Muster von Druckstoff, Rohware in zehn Farben klären. Sonst `start` leeren.
2. ~~Wer packt und verschickt in Deutschland?~~ — Labi selbst (06.12.2026). Kein neuer Empfänger.
3. ~~Rücksendungen aus der EU gehen weiter nach Basel~~ — seit 06.12.2026 an die Adresse in Rheinfelden (Baden),
   siehe oberster Abschnitt.
4. ~~Produktbeschreibungen~~ — am 06.12.2026 nach den Produktblättern von Stanley/Stella neu; **offen bleibt das
   Shirt** (Sparker 2.0 nur bis 3XL, drei Albanien-Farben fehlen), siehe oberster Abschnitt.
5. Guthaben im zahls-Konto für Erstattungen; Ware für die Schweiz muss verzollt ins Land (Ausführer/Zollanmelder).

## 🧾 06.12.2026 (abends): Vorbestellung — erste Fassung mit 50 Vorbestellungen (ÜBERHOLT, siehe oben)

**Labi am 06.12.2026 (gesprochen, sinngemäss):** kein Enddatum, der Auftrag geht an den Hersteller, sobald
**50 Bestellungen** zusammen sind; Lieferung „6 Wochen“ hält er für realistisch, weil Druckstoff rund 4 Wochen
braucht, ist aber unsicher; zuerst nur **Albanien**; „Das ist alles auf Vorbestellung eigentlich“.
**iPhone im Swisscom-Netz zeigt auf onefam.ch CHF** — der Punkt vom 05.12. ist damit erledigt.

**Rückfrage, weil EU-Recht bei Vorkasse einen Termin verlangt, bis zu dem geliefert wird — Labis Antworten:**

| Frage | Entscheid |
|---|---|
| Wie lange läuft eine Runde höchstens? | **8 Wochen.** Ab 50 geht der Auftrag sofort raus; sind es am Ende weniger, volle Erstattung |
| Lieferfrist ab Auftrag an Druckstoff | **spätestens 8 Wochen** (nicht 6) |
| Die anderen 15 kaufbaren Produkte (Afghanistan, Andorra, Argentinien, Logo Black, OneFam Logo) | **Kauf sperren**, stattdessen Warteliste; später Land für Land freischalten |
| Farben bei Albanien | **alle Farben wie heute** (nicht nur Black wie im November) |

**Grundlage Druckstoff** (Antwort vom 27.11.2026, `onefam-material/kalkulation/anfrage-timeless-druckstoff-26112026/`):
kein Einzelversand an Kunden, Sammellieferung an eine Adresse; Mindestmenge **25 je Motiv** (Siebdruck ohne
Ausnahme; Shirt und Sweater zählen zusammen, Grössen gemischt); Produktion „aktuell 4 Wochen“, abhängig von der
Auslastung; Vorkasse bei den ersten drei Aufträgen. **Mit Druckstoff noch zu klären:** Rohware in bis zu zehn
Farben und XXS–5XL bei kleinen Stückzahlen.

**Kaufbar am 06.12.2026 (Store API, 18):** Albanien 2681 Hoodie / 2722 Sweater / 3168 Shirt; Afghanistan 2566 /
2668 / 3786; Andorra 3968 / 3888 / 3108; Argentinien 1787 / 1963 / 2985; Logo Black 758 / 849 / 928; OneFam Logo
263 / 568 / 665.

**Vor dem Start weiter offen (Labi):** Registrierung Konstanz (Steuer entsteht mit dem Zahlungseingang),
Muster von Druckstoff (angekündigt bis etwa 18.12.), Guthaben im zahls-Konto für Erstattungen (Auszahlung
monatlich am 31., Aufladen mindestens 200 über ein Support-Ticket — Abschnitt vom 08.11.2026).

### Was gebaut ist (lokal, Stand 06.12.2026 spätabends)

**Die Runde steht an EINER Stelle: im Shop.** onefam.ch liest sie nur (`GET /wp-json/onefam/v1/vorbestellung`)
und zeigt sie an. Antwortet der Shop nicht oder fehlt das Snippet, ist **nichts bestellbar** — das ist Absicht.

| Datei | was |
|---|---|
| `lib/shop/vorbestellung.ts` (neu) | Runde lesen und prüfen, `kaufstand` (Produktseite), `korbStand` (Warenkorb, Kasse), Datumstext je Sprache |
| `lib/shop/vorbestellung.test.ts` (neu) | 39 Prüfungen, als das, was ein Besucher an einem Tag sieht |
| `docs/shop-snippets/onefam-vorbestellung.php` (neu) | **Quelle des Shop-Snippets, noch nicht eingespielt.** Runde (Einstellung oben in der Datei), Kaufsperre (`woocommerce_is_purchasable`), Endpunkt, Runde an der Bestellung (`_onefam_vb_*`), Block in der Bestellbestätigung, Zähler für Verwalter |
| `components/shop/VorbestellHinweis.tsx` (neu) | die Bedingungen, einmal formuliert: Produktseite, Warenkorb, Kasse |
| `components/shop/WartelisteEintrag.tsx` (neu) | Eintrag in die Warteliste (Snippet 18) an der Stelle des Kaufknopfs |
| `components/shop/ProduktAnsicht.tsx` | zwei Fassungen: vorbestellbar / gesperrt mit Warteliste; „Wird erst für dich gedruckt“ und die Lieferzeit-Zeile aus Snippet 102 entfallen |
| `app/[locale]/produkt/[slug]/page.tsx` | bestimmt `kauf` und den Wartelisten-Schlüssel |
| `app/api/shop/warenkorb/route.ts` | `hinzu` nur für Varianten der offenen Runde, sonst 409 `gesperrt`; jede Antwort trägt `vorbestellung` und `gesperrt` |
| `app/api/shop/kasse/route.ts` | Schritt 3a: alle Teile in offener Runde, sonst 409 `gesperrt`; gesehener Liefertermin muss gelten, sonst 409 `runde` |
| `components/shop/WarenkorbAnsicht.tsx`, `KasseAnsicht.tsx` | Hinweis vor „Zur Kasse“ und direkt über dem Bestellknopf; bei gesperrtem Inhalt kein Weg zur Kasse |
| `lib/shop/typen.ts`, `storeApi.ts`, `laender.ts`, `LaenderWand.tsx` | Typen, `alsWarenkorb(roh, laender, runde, heute)`, `wartelistenSchluessel`, Überschrift „Die Kollektionen“ statt „Jetzt verfügbar“ |
| `messages/{de,en,fr,es}.json` | 17 neue Texte je Sprache; `shop_seiten.auf_bestellung` entfernt; `shop_kasse.kein_widerruf` ohne „einzeln für dich gedruckt“ |

**Gemessen:**

- Tests: `vorbestellung.test.ts` 39 von 39, `waehrung.test.ts` bestanden; `npx tsc --noEmit` und `npm run lint` sauber
  (nur die sechs bekannten `<img>`-Warnungen).
- Bau **ohne** Schalter: `/de` 200 · `/de/irgendwas` 404 · `/de/produkt/albania-hoodie` 404 · `/de/shop-by-country` 404 ·
  `/de/warenkorb` 404 · `/de/kasse` 404 · `/de/widerruf` 200 · `/de/datenschutz` 200 · `/api/shop/warenkorb` 404.
- Shop heute: Store API 18 Produkte, **18 kaufbar**; `/wp-json/onefam/v1/vorbestellung` → **404** (Snippet fehlt).
- Lokaler Bau mit **vorgespielter** offener Runde (Start 01.12.2026, Ende 25.01.2027, Lieferung 22.03.2027;
  260 Varianten: Hoodie 84, Sweater 94, Shirt 82): Albanien-Seiten zeigen „Jetzt vorbestellen“, Rundenende,
  Liefertermin, Erstattung; „In den Warenkorb“, „3-7 Werktage“, „Wird erst für dich gedruckt“ je 0 mal.
  Argentinien und Logo Black: „Zurzeit nicht bestellbar“ mit E-Mail-Feld, kein Kaufknopf. Gleich in en, fr, es.
- Im unsichtbaren Chrome (1440 und 390 px, Zeitzone Zürich): fremde Variante 5172 → **409 `gesperrt`**;
  Albanien-Hoodie M über die Seite in den Warenkorb; Warenkorb und Kasse zeigen den Hinweis, Bestellknopf frei,
  nirgends Überlauf. **Der Bestellknopf wurde nicht gedrückt**, der Warenkorb danach geleert (1 → 0).
- **Nicht geprüft:** `POST /api/shop/kasse` (bei einem Fehler in der Sperre entstünde eine echte Bestellung — das
  gehört in Labis Testkauf) und das PHP-Snippet (kein PHP auf dem Mac; nach dem Einspielen `code_error` ansehen,
  dann `…/vorbestellung/mailvorschau?lang=de` und `…/vorbestellung/zaehler` als Verwalter).

**Reihenfolge der Auslieferung (jeder Schritt nur mit Labis Ja):**

1. **onefam.ch pushen.** Solange das Snippet fehlt, sind alle 18 Produkte gesperrt, überall steht die Warteliste.
2. **Shop, eine Sitzung im wp-admin:** Snippet „OneFam Vorbestellung“ anlegen (Bereich global, aktiv, `start` leer →
   weiterhin nichts bestellbar, Albanien zeigt „startet in Kürze“); Snippet 102 abschalten; Snippet 69 und 68
   berichtigen (die Klappe „Versand und Rückgabe“ der Produktseite nennt noch „Produktion 2–4 Werktage“, „DHL oder
   GLS“ und „einzeln für dich gedruckt“); WP Super Cache leeren; nachmessen.
3. **Vor dem Start:** Rechtstexte des Shops (Snippet 11 englische Quelle, Snippet 42 Übersetzungen) nach
   `docs/privat/vorbestellung-rechtstexte-entwurf-06122026.md`; dann `start` im Snippet setzen.

**Offen bei Labi (im Entwurf, Teil C):** Starttag; Versandweg und Paketdienst (davon hängen Versandrichtlinie,
Rückgabe Ziffer 6, AGB Ziffer 3 und 7 und der Einfuhr-Hinweis `shop_kasse.einfuhr` ab); Stornierung bis zum Auftrag;
Erstattung binnen 14 Tagen gegen die Auszahlung von zahls am 31.; **50 Bestellungen sind nicht 25 je Motivgruppe**
(Hoodie getrennt von Shirt/Sweater).

**Falle:** Ein lokaler Bau prägt die Runde in die Produktseiten ein (`generateStaticParams`, 5 Minuten gültig).
Wer lokal eine Runde vorspielt, muss auch den **Bau** damit laufen lassen
(`NODE_OPTIONS="--import <vorspiel.mjs>"`, das `fetch` auf den Endpunkt abfängt) — sonst zeigt die Seite „gesperrt“.

## ✂️ 06.12.2026: PodOS (Shirt-King) vom Shop getrennt, Vertrag mit zahls.ch vorbereitet

**Auftrag (Labi, 06.12.2026):** „ja podos trennen komplett und ich brauche das eigentlich garnicht mehr dann.“

**Was am Shop hing — und nichts sonst:** kein Plugin (13 aktive, keines von PodOS), ein WordPress-Benutzer
(`onefam_admin`), alle 846 Produktbilder liegen auf shop.onefam.ch (42 Produkte, über `wc/v3` gezählt).
PodOS war nur über einen Webhook und drei REST-Schlüssel angeschlossen.

| Was | vorher | jetzt |
|---|---|---|
| Webhook Nr. 2 „Order updated“, `order.updated` → `connector.api.podos.io/v1/woocommerce/orderUpdated` (angelegt 22.07.2026) | aktiv | **endgültig gelöscht** |
| REST-Schlüssel Nr. 3 „heldenwerbung-409340 - API (2026-07-22 16:48:04)“, Lesen/Schreiben, letzter Zugriff 06.12.2026 07:38 | gültig | **widerrufen** |
| REST-Schlüssel Nr. 2 „heldenwerbung-409340 - API (2026-07-22 13:11:45)“, Lesen/Schreiben, letzter Zugriff 22.07.2026 | gültig | **widerrufen** |
| REST-Schlüssel Nr. 1 „PodOS Fulfillment“, Lesen/Schreiben, nie benutzt | gültig | **widerrufen** |
| Webhook Nr. 4 „OneFam Webseite — Kaeufer Pool“ → `onefam.ch/api/woo/webhook` | aktiv | unverändert aktiv |
| REST-Schlüssel Nr. 4 „Claude Code lokal (nur Lesen)“ | gültig | unverändert |

**Nachgemessen, ausgeloggt:** Katalog 200 (1099), Store API 200, `onefam.ch/de/shop-by-country` 200,
`/de/albania` 200, `/de/produkt/albania-hoodie` 200, Warenkorb 200, Kasse 200, `/api/shop/warenkorb` 200.

**Rückweg:** Es gibt keinen Knopf. Wer PodOS wieder will, verbindet den Shop im PodOS-Konto neu; PodOS legt
Schlüssel und Webhook dabei selbst an. **Reihenfolge beachtet:** erst die Schlüssel im Shop widerrufen, dann
erst (wenn überhaupt) den Shop im PodOS-Konto entfernen — so kann PodOS beim Abmelden keine Produkte löschen.

**Was das für Bestellungen heisst (⚠️ offen, Labis Entscheidung):** Die Kasse auf onefam.ch nimmt weiter
Bestellungen und Zahlungen an. Bisher ging jede Bestellung von selbst an Shirt-King; **jetzt geht sie an
niemanden.** Die Produktseiten versprechen weiter „Wird erst für dich gedruckt“, „Lieferzeit 3-7 Werktage
(Produktion 2-4, Versand 1-3)“, „Gedruckt und verschickt wird aus Deutschland … DHL oder GLS“ — das waren die
Zusagen von Shirt-King. Bestand am 06.12.2026: eine einzige Bestellung „in Arbeit“ (Nr. 4145 vom 23.07.2026,
Labis eigener Test über das Admin-Konto), sonst keine bezahlte.

**Datenschutzerklärung nachgezogen (vier Sprachen):** Ziffer 6 nennt nur noch Druckstoff. Ziffer 12 hat
einen neuen Punkt „Zahlung“: zahls.ch bearbeitet in der Schweiz und der EU, einzelne Dienstleister haben
Server in den USA und weiteren Ländern, abgesichert über Standardvertragsklauseln — so steht es in Ziffer 4.3
und Anlage 1 des Auftragsverarbeitungsvertrags von zahls.ch (u. a. AWS Frankfurt, Google Cloud, Payrexx AG,
Railway, Vercel).

**Auftragsverarbeitungsverträge — Stand 06.12.2026:**

| Dienst | Was nötig ist | Stand |
|---|---|---|
| zahls.ch (siebenberge gmbh) | Vertrag über das Werkzeug `zahls.ch/de/tools/auftragsverarbeitungsvertrag` erzeugen (ohne Anmeldung), **unterschreiben** — laut Ziffer 1.4 wird er erst mit beiden Unterschriften verbindlich | PDF erzeugt (13 Seiten, Kundin OneFam / Labinot Bajrami, Instanz `onefam`, Basel, 06.12.2026): `docs/privat/vertraege/AVV_zahls-ch_OneFam_2026-12-06.pdf`. **Unterschrieben am 06.12.2026:** Labis Unterschrift als Bild auf Seite 5 neben „Für Kundin:“ gesetzt, von ihm freigegeben („Du kannst den vertrag mit meiner digitalen unterschrift setzten“) → `…_unterschrieben.pdf` daneben (13 Seiten, Text zeichengleich mit dem Original, 22221 Zeichen; Original bleibt liegen). Zurückschicken muss man ihn nicht — die Werkzeugseite sagt: „Drucke den Vertrag aus und unterschreibe ihn“, „Bewahre eine Kopie für deine Unterlagen auf“, zwei Exemplare per Post nur, „wenn du eine physische Unterzeichnung wünschst“. Kosten keine; Unterstützung bei Auskunftsbegehren „gegen separate Vergütung“ (Ziffer 8.2) |
| Supabase | nichts: Der DPA „supplements and forms part of the Supabase Terms of Service“, gilt ab Vertragsbeginn, schliesst Schweizer Recht und Standardvertragsklauseln ein (`supabase.com/legal/dpa`, gelesen 06.12.) | erledigt |
| Vercel, Resend | nichts: Teil der Nutzungsbedingungen (gelesen 06.12.) | erledigt |
| Infomaniak | im Manager erzeugen: `manager.infomaniak.com/v3/ng/group-settings/certificate-rgpd` → „Generate the DPA“ (nur Eigentümer/Administrator) | **erledigt 06.12.2026**: 8 Seiten, zwischen Labinot Bajrami (Riehenstrasse 236, 4058 Basel) und Infomaniak Network SA; „made electronically and is valid without signature“, in Kraft seit 06.12.2026, Schweizer Recht, Gerichtsstand Genf. Abzug: `docs/privat/vertraege/DPA_Infomaniak_OneFam_2026-12-06.pdf` |
| Druckstoff | erst nötig, wenn Druckstoff direkt an Kunden verschickt | offen |

**Vertreter in der EU (Art. 27 DSGVO):** Darf eine natürliche Person sein (Art. 4 Nr. 17 DSGVO: „natürliche
oder juristische Person“), muss in einem EU-Staat niedergelassen sein, in dem Kunden wohnen, und schriftlich
bestellt werden. Name und Anschrift gehören in die Datenschutzerklärung (Art. 13 Abs. 1 lit. a). Labi fragt, ob
eine Angehörige es sein kann — ja, wenn sie in der EU wohnt. **Labi am 06.12.2026: Sie wohnt in Deutschland.**
**Labi am 06.12.2026 (später):** Angaben geliefert, sie ist einverstanden; eine eigene E-Mail-Adresse hat
sie nicht, es gilt Labis t-online-Adresse.

**Eingetragen in Ziffer 1 der Datenschutzerklärung, vier Sprachen:** Titel „Verantwortlicher und Vertreterin
in der EU“, zwei neue Absätze und der neue Block `{ "art": "vertreter" }`. Name und Anschrift stehen als
Tatsachen in `lib/schema.ts` (`EU_VERTRETUNG`), die Karte in `components/LegalLayout.tsx` (`VertreterCard`),
die Blockart in `components/LegalDoc.tsx`. Lokal gemessen (Bau ohne Schalter, `next start`): `/datenschutz`,
`/de/datenschutz`, `/fr/datenschutz`, `/es/datenschutz` je 200, `lang` richtig, 17 Überschriften, Name 1×,
`mailto` der Vertreterin 1×; `/de/irgendwas` 404, `/de/kasse` 404, `/de/agb` 200; Lint ohne Fehler, `tsc` sauber.

**Gepusht am 06.12.2026 nach Labis Ja** (`dd265d6..0a4aa6b`; `458264e` Karte, `270ca2d` de, `bedea63` en,
`bbf4ce9` fr, `04b8729` es, `0a4aa6b` Stand; mit hinaus `2cbf49e` und `dfb3bc0`). Live nach rund 72 s,
ausgeloggt gemessen: `/de/datenschutz`, `/fr/datenschutz`, `/es/datenschutz` je 200 und `/datenschutz` mit
gewählter Sprache Englisch 200 — überall `lang` richtig, 17 Überschriften, Name 1×, Anschrift 1×, `mailto` der
Vertreterin 1×, Kontaktkarte 1×. `/de/irgendwas` 404, `/de/agb`, `/de/kasse`, `/de/shop-by-country` und
`/de/produkt/albania-hoodie` je 200. (`/datenschutz` ohne Sprachangabe leitet von einer deutschen Leitung mit
307 auf `/de/datenschutz` — die Spracherkennung, kein Fehler.)

**Nur lokal in `docs/privat/vertraege/`** (je mit der `.html` daneben, daraus mit Chrome ohne Fenster
erzeugt: `--headless=new --no-pdf-header-footer --print-to-pdf=…`):

- `Bestellung_EU-Vertreterin_Art27-DSGVO_2026-12-06.pdf` — 2 Seiten. **Beide unterschreiben von Hand, zweifach;**
  sie trägt Vornamen und Namen in Blockschrift ein. Art. 27 Abs. 1 verlangt die Bestellung schriftlich.
- `Verzeichnis_Verarbeitungstaetigkeiten_Art30-DSGVO_2026-12-06.pdf` — 3 Seiten quer, 9 Tätigkeiten,
  Schutzmassnahmen, Verträge. Ein Ausdruck gehört zu ihr (Art. 30 Abs. 1). **Wer die Datenverarbeitung
  ändert, führt es nach** — zusammen mit Ziffer 5, 6, 12 und 13 der Erklärung.

Zwei Dinge, die Labi wissen muss: Im Text steht ihr Vorname abgekürzt, so wie er ihn genannt hat. Und nach
§ 44 Abs. 3 BDSG gilt eine Vertreterin als bevollmächtigt, in Deutschland Zustellungen in Zivilverfahren
gegen OneFam entgegenzunehmen — Post von Behörden und Gerichten kann also bei ihr ankommen.

**Gepusht am 06.12.2026** (`5df7d85..dd265d6`; `4c9e82d` de, `32fa6f9` en, `77cb178` fr, `3da9109` es,
`dd265d6` Stand; mit hinaus ging `b99886a`). Bau ohne Shop-Schalter vorher: 68/68 Seiten, `/de/irgendwas` 404.
**Live nachgemessen, ausgeloggt** (neuer Bau nach rund 60 s): Datenschutz in de, en, fr, es je mit dem neuen
Satz zu zahls.ch, je 0 × Shirt-King, Heldenwerbung, PodOS, je 17 Überschriften und 55 Listenpunkte (vorher 54),
`lang` richtig. `/de/irgendwas` 404, Kasse 200, Übersicht 200, `/de/produkt/albania-hoodie` 200.

**Labis Entscheid zu den Bestellungen (06.12.2026, wörtlich):** „ich mache nur noch über vorbestellungen also
ich bestimme ab wie viel vorbestellungen ich den auftrag gebe. die kunden müssen trotzdem zahlen im vorfeld
oder das macht ja am meisten sinn.“ **Noch nichts umgestellt.** Die Produktseiten versprechen weiter 3-7
Werktage. Für die Umstellung fehlen von Labi: bis wann eine Vorbestellrunde läuft, bis wann spätestens
geliefert wird (die EU verlangt einen Termin; Vorschlag vom 08.11.: „spätestens 6 Wochen nach Ende“), die
Schwelle, was unter der Schwelle geschieht (08.11.: volle Erstattung), und für welche Produkte es gilt.
Betroffen sind die Produkttexte (Shop-Snippets), die Verkaufsbedingungen des Shops und die Widerrufsbelehrung
(drei Stellen, eine Quelle). Aus dem Abschnitt vom 08.11.2026 gilt weiter: Registrierung beim Finanzamt
Konstanz **vor** dem Start, und Erstattungen über zahls.ch gehen nur mit Guthaben im zahls-Konto.

**PodOS-Konto selbst (06.12.2026, Labi angemeldet, jede Änderung von ihm freigegeben):**

- **Vorgefunden** (Projekt `onefam-441595`, „OneFam - Heldenwerbung“): WooCommerce-Modul „ready to use“ mit
  Store-URL `https://shop.onefam.ch/`; hinterlegte Karte Endziffer 8053 (Primary, Ablauf 04/31);
  **automatisches Aufladen eingeschaltet** (Schwelle 25 €, Betrag 50 €, von der Karte); Guthaben **29,72 €**
  (Aufladung 50,00 € am 23.07., Verkauf −20,28 € am 07.08.; Auszüge wst_26_00001 bis 00003); Rechnungen:
  überfällig 0,00 €, fällig 0,00 €, noch nicht berechnet 0,00 €; Produkte angelegt (erste Seite 30, alle
  „Enabled“, 0 Bestellungen in 30 Tagen); 5 Bestellungen, alle eigene Tests (5164 erstattet 52,57 €, 4143
  zweimal „New“ 40,00 €, 4144 „New“ 39,07 €, 4145 „Complete“ 45,01 €); Nutzer: Labi (Owner), fünf Leute von
  Heldenwerbung als Account Manager (einer zugleich Owner), fünf Dienstkonten.
- **Geändert:** automatisches Aufladen **aus** (nach dem Neuladen bestätigt, Kachel zeigt „Auto Topup
  Disabled“); Karte **gelöscht** („This action cannot be undone“, danach nur noch die Guthaben-Kachel);
  WooCommerce-Modul **deinstalliert** (Kachel zeigt wieder „Get“). Danach ausgeloggt gemessen: Katalog 200
  (1099), Store API 200 mit 18 Produkten, Übersicht, Produktseite und Kasse auf onefam.ch je 200.
- **Vier ungelesene Nachrichten gelesen:** alle von Christian (Heldenwerbung) aus dem Oktober, im Faden zu
  den verlorenen Variationen des White Logo Sweater: Hoodie wieder ganz auf DTG; De- und Aktivierung
  ausgelöst; Vorschlag, die Mutter-ID wegzulassen; Antwort der Entwickler (Variationen werden bei jeder
  Änderung absichtlich gelöscht und neu angelegt, hier brach der Bilder-Upload ab). Labi hatte alle
  beantwortet, danach kam nichts mehr. Durch die Trennung erledigt.
- **Nachricht an Shirt-King gesendet** (06.12.2026, Chat „onefam“, mit `@help` und `@HW-Christian`, Wortlaut
  von Labi freigegeben): Restguthaben 29,72 € auszahlen, danach Projekt schliessen und Daten löschen.
  **Antwort steht aus.** Für die Auszahlung wird Shirt-King Bankangaben brauchen — die gibt Labi selbst.
- Chat gesichert: `docs/privat/podos-chat-onefam-06122026.txt` (Hauptverlauf und der Faden ab 21.09.2026,
  mit dem Wortlaut der gesendeten Nachricht).

**Nicht angefasst:** `lib/podos/client.ts` (liest nur Herstellkosten aus der PodOS-Schnittstelle, ohne
Schlüssel wirkungslos; lokal ist keiner gesetzt), die inaktiven Snippets 82–84 und 93 (Bilder nach einem
PodOS-Sync — ohne PodOS gibt es keinen Sync mehr) und Snippet 89 (EUR-Festpreis-Wächter, schadet nicht).

## 🔒 06.12.2026: Datenschutzerklärung für Website UND Shop neu — nach Labis Ja gepusht

Auftrag Labi (06.12.): „alles rechtskräftig fertig machen und die Datenschutzerklärung schreiben, ohne einen
Anwalt“. Während der Arbeit: **„anstatt Shirt-King nimm Druckstoff“**. Weil PodOS noch am Shop hängt, hat
Labi danach entschieden: **beide nennen**, bis der Anschluss getrennt ist.

**Geändert:**

- `messages/legal/{de,en,fr,es}.json` — Datenschutzerklärung von 15 auf **17 Ziffern**, Stand „Dezember 2026“:
  Ziffer 2 Geltungsbereich (gilt jetzt auch für den Shop und für shop.onefam.ch), Ziffer 4 (Land aus der
  IP-Adresse), Ziffer 5 (die tatsächlichen Cookies), **neu Ziffer 6 Online-Shop** (Warenkorb, Bestellung,
  Zahlung, Herstellung und Versand, Bestell-Mails, „Vertrag widerrufen“), Ziffer 7 (Länder-Warteliste),
  Ziffer 8 (Resend und Supabase als Mail-Versender genannt), **neu Ziffer 11 Rechtsgrundlagen nach der
  DSGVO**, Ziffer 12 Ausland (Deutschland, USA, Garantien), Ziffer 13 Aufbewahrung (Fristen einzeln),
  Ziffer 15 Rechte (Widerruf der Einwilligung, Art. 15–21 DSGVO, 30 Tage), Ziffer 16 (EU-Behörde).
  **AGB Ziffer 1 und 7 und Impressum-Einleitung:** der Satz „ausschliesslich über shop.onefam.ch“ ist
  berichtigt — bestellt wird auf onefam.ch, es gelten weiter die Verkaufsbedingungen des Shops.
- `lib/shop/kasse.ts` — der Datenschutz-Link der Kasse führt auf `onefam.ch/datenschutz` statt auf die
  englische Vorlage im Shop.
- `components/LegalDoc.tsx` — Listenpunkte laufen durch `RichText`; vorher stand ein `<b>` in einer
  Aufzählung buchstäblich auf der Seite.

**Geprüft:** `tsc` 0 Fehler, Lint nur die bekannten `<img>`-Hinweise, Bau 156/156 Seiten. Gerendert
(`next start`, lokal): `/de/datenschutz`, `/datenschutz`, `/fr/…`, `/es/…` je 200, 17 Überschriften, 37 fette
Stellen, 54 Listenpunkte, keine Auszeichnung als Text sichtbar; `/de/agb`, `/agb`, `/fr/agb`, `/es/agb`,
`/de/impressum` 200 mit neuem Wortlaut; `/de/kasse` → Link `/de/datenschutz`, `/kasse` → `/datenschutz`;
`/de/irgendwas` 404. Aufbau in allen vier Sprachen gleich (49 Blöcke), Verweise nur auf vorhandene Ziffern
(4, 5, 6, 8, 10, 11, 12, 15), keine Gewinnspiel-Wörter.

**Tatsachen, auf denen der Text steht (alle am 06.12.2026 gemessen oder nachgelesen):**

| Aussage im Text | Beleg |
|---|---|
| Shop läuft bei Infomaniak, Schweiz | `shop.onefam.ch` → 185.176.225.11, Rückwärtsauflösung `h2web510.infomaniak.ch`, whois INFOMANIAK-HOSTING CH; MX `mta-gw.infomaniak.ch` |
| Bestell-Mails über Infomaniak, Kopie 14 Tage | FluentSMTP im wp-admin: Server `mail.infomaniak.com`, `log_emails yes`, `log_saved_interval_days 14` |
| zahls.ch = siebenberge gmbh, Toggenburgerstrasse 29, 9652 Neu St. Johann | Impressum und Datenschutzseite von zahls.ch (UID CHE-236.282.765); von Payrexx steht im sichtbaren Text nichts |
| An die Zahlseite gehen Name, Firma, Rechnungsadresse, Telefon, E-Mail, Bestellnummer, Artikel, Betrag | Quelltext `zahls-ch-payment-gateway`, `src/Service/ZahlsApiService.php` Zeilen 58–70; gespeichert werden an der Bestellung Zahlungsmittel-Marke und Transaktionsnummer |
| Der Shop speichert die IP zur Bestellung | WooCommerce `StoreApi/Utilities/OrderController.php` Zeilen 140–141 (`set_customer_ip_address`); onefam.ch reicht die IP des Besuchers als `X-Forwarded-For` weiter, die Browser-Kennung nicht |
| Cookies auf shop.onefam.ch | ausgeloggt gemessen: `wmc_current_currency` 30 Tage, `of_geo` 1 Jahr, `ofl` 15'552'000 s (6 Monate) |
| Druckstoff Textildruck GmbH, Borsteler Chaussee 85–99a, 22453 Hamburg | Impressum druckstoff.com (HRB 155914, AG Hamburg) |
| Heldenwerbung GmbH (Shirt-King), Oderstr. 63, 14513 Teltow | Impressum shirt-king.de (HRB 170628, AG Berlin) |
| Vercel: Data Privacy Framework, Logs 1 Stunde bis 30 Tage | vercel.com/legal/privacy-policy (EU-U.S., UK, Swiss-U.S. DPF); vercel.com/docs/logs/runtime (Hobby 1 h, Pro 1 Tag, mit Observability Plus 30 Tage) |
| Resend = Plus Five Five, Inc., San Francisco; Standardvertragsklauseln | resend.com/legal/privacy-policy und /legal/dpa (DPA Teil der Nutzungsbedingungen; EU-U.S. DPF, Swiss-U.S. nicht genannt) |
| onefam.ch speichert Bestellnummer, E-Mail, Betrag, Währung, Status | `app/api/woo/webhook/route.ts` (`purchases`, `pending_buyers`; `shop_events` nur Kennung und Thema) |
| Login-Link kommt von Supabase | `components/LoginForm.tsx`, `supabase.auth.signInWithOtp` — ob Supabase dafür Resend als SMTP nutzt, steht nur im Supabase-Dashboard; der Text nennt deshalb beide |

**Drei Punkte, die der Text zusagte, aber noch nicht stimmten — von Labi am 06.12.2026 entschieden, umgesetzt:**

1. **(Überholt noch am 06.12.2026: PodOS ist getrennt, Shirt-King steht nicht mehr im Text — siehe Abschnitt oben.)** PodOS hing noch am Shop → beide Hersteller standen im Text. Im wp-admin (WooCommerce → Erweitert):
   drei REST-Schlüssel von PodOS/Heldenwerbung (Lesen/Schreiben; einer mit **letztem Zugriff 06.12.2026 07:38**,
   einer zuletzt am 22.07., einer nie benutzt); Webhook „Order
   updated“ → `connector.api.podos.io`, **aktiv**. Heldenwerbung GmbH (Shirt-King, Oderstr. 63, 14513 Teltow)
   erhält damit jede Bestellung samt Adresse, E-Mail, Telefon und IP. Labi: „Beide nennen“. Ziffer 6 nennt
   deshalb Druckstoff **und** Shirt-King. **Sobald der PodOS-Anschluss getrennt ist: Shirt-King aus Ziffer 6
   streichen (vier Sprachen).** Der Anschluss selbst ist nicht angefasst.
2. **Aufbewahrung im Shop eingestellt** (WooCommerce → Einstellungen → Konten & Datenschutz, vorher alle fünf
   Felder leer): unbezahlte, fehlgeschlagene und abgebrochene Bestellungen **30 Tage** → Papierkorb;
   erstattete und abgeschlossene **132 Monate** → anonymisiert. Nach dem Neuladen nachgelesen: 30 days / 30 days /
   30 days / 132 months / 132 months, Gastbestellung weiter an. Bestand am 06.12.2026: pending 0, failed 0,
   **cancelled 8 (davon 4 älter als 30 Tage — die wandern beim nächsten täglichen Lauf in den Papierkorb)**,
   on-hold 0, processing 1, completed 0, refunded 0.
3. **Die englische Vorlage im Shop leitet um.** Snippet 118 über REST geändert (2938 → 3714 Zeichen, aktiv,
   Bereich `front-end`, Rang 1, `code_error` leer; Abzug `docs/privat/shop-snippets/snippet-118.php`,
   Prüfsumme gleich dem Shop): `/privacy-policy` ist nicht mehr ausgenommen und leitet mit 302 auf
   `onefam.ch/datenschutz` in der Sprache der Adresse. Ausgeloggt gemessen, alle 20 Rechtsadressen: die vier
   Datenschutzadressen 302 → `/datenschutz`, `/de/datenschutz`, `/fr/datenschutz`, `/es/datenschutz`; die
   übrigen 16 weiter 200 mit **byte-gleicher Länge** wie vorher (z. B. `/de/terms-of-service` 274336,
   `/de/refund-policy` 277264). Startseite des Shops 302 wie bisher, `robots.txt` 200, Katalog 200.
   **Rückgängig:** im Snippet den Block „Datenschutz (06.12.2026)“ entfernen und `'/privacy-policy'` wieder in
   die Liste der Rechtstexte aufnehmen.

**Gepusht am 06.12.2026** (`e4bede6..5df7d85`; Commits `938d1ec` de, `cd9b29d` en, `3c9eb72` fr, `402e6ac` es,
`ec40628` Kasse und Aufzählungen, `5df7d85` Stand; mit hinaus ging der ältere `9d8d23a`). Vor dem Push der
Bau ohne Shop-Schalter: 68/68 Seiten, `/de/irgendwas` 404, Shop-Adressen 404, Rechtsseiten 200.
**Live nachgemessen, ausgeloggt** (neuer Bau nach rund 60 s; diese Leitung = Deutschland, Englisch mit
`NEXT_LOCALE=en` gemessen): Datenschutz in de, en, fr, es je 6 von 6 Sollstellen (Stand, Ziffer 11, Druckstoff,
Heldenwerbung, siebenberge, Art. 958f), je 17 Überschriften, 37 fette Stellen, 54 Listenpunkte, keine
Auszeichnung als Text, `lang` richtig. AGB in allen vier Sprachen ohne den alten Satz, Impressum mit dem neuen.
Kasse verlinkt `/de/datenschutz`, `/datenschutz`, `/fr/datenschutz`, `/es/datenschutz`. Alte Datenschutzseite
des Shops: alle vier Adressen enden mit 200 auf onefam.ch. `/de/irgendwas` 404.

**Was kein Text lösen kann — nur Labi:**

- **Vertreter in der EU (Art. 27 DSGVO).** Wer von ausserhalb der EU regelmässig an Kunden in der EU verkauft,
  muss einen Vertreter in der EU benennen und in der Erklärung nennen. Die Ausnahme („gelegentlich“) passt auf
  einen Shop nicht. Es gibt Dienstleister dafür. **Im Text steht keiner, weil es keinen gibt.**
- **Auftragsverarbeitungsverträge.** zahls.ch: PDF und ein Werkzeug zum Unterschreiben auf
  zahls.ch/de/datenschutz. Vercel und Resend: Der Vertrag ist Teil der Nutzungsbedingungen. Supabase und
  Infomaniak: im jeweiligen Kundenkonto nachsehen. Druckstoff: nur nötig, wenn sie direkt an Kunden verschicken.
- **Ändert sich der Ablauf** (Druckstoff verschickt direkt, anderer Paketdienst, E-Mail an den Paketdienst),
  muss Ziffer 6 nachgezogen werden.

**Einordnung:** Der Text ist nach DSG (Art. 19) und DSGVO (Art. 13) geschrieben und auf gemessene Tatsachen
gestützt. Ein Anwalt hat ihn nicht gesehen — Labis Entscheidung vom 06.12.2026. Die Einstufung der Cookies
`of_ip`/`of_geo`/`NEXT_LOCALE` als „technisch notwendig“ auch für EU-Besucher ist vertretbar, aber eine
Wertung; sie tragen keine Kennung, nur `ch`/`x` bzw. die Sprache.

## 💱 05.12.2026 (abends): Währungsregel berichtigt und Lieferland vorgewählt — LIVE, nachgemessen

Auslöser: Labi sah am iPhone EUR — über VPN in die Schweiz und im Swisscom-Netz, Telefon in der Schweiz gekauft.

**Ursache (im Code gefunden, am Telefon nicht messbar):** Beim Umzug des Shops auf onefam.ch ist die
Währungsregel enger geworden als im Shop. Snippet 25 (`of_target_currency`) gibt CHF, sobald **eines** von
drei Signalen auf die Schweiz zeigt: Zeitzone (Cookie `of_geo=ch`) **oder** IP-Land CH/LI **oder**
Browsersprache `-CH`/`-LI`. `lib/shop/waehrung.ts` liess im Browser **allein die Zeitzone** entscheiden;
`of_geo=x` beendete die Prüfung, bevor IP-Land und Sprache gefragt wurden. Ein Telefon mit automatischer
Zeitzone meldet im Ausland die Zone des Aufenthaltsorts — dann blieb nichts übrig. Verloren gegangen waren
ausserdem `Europe/Busingen` und `-LI`. Im Kommentar stand „dieselbe Regel wie im Shop“.

**Mein Fehler am Nachmittag:** Die Prüfung unten („Zeitzone schlägt Browsersprache: Berlin mit de-CH → EUR“)
hat die Funktion gegen sich selbst gehalten und das als richtig gemeldet. Gegen Snippet 25 gehalten wäre es
aufgefallen. Die Messwerte unten stimmen, die Bewertung dieser einen Zeile nicht.

**Gebaut und nach Labis Ja gepusht** (05.12.2026, 21:13 Uhr; Commits `e32a445` Währung, `7c2ae88` Lieferland,
`45d4dd5` Werkzeuge, `e4bede6` Stand; neuer Bau nach rund 60 s live):

1. **Währung wie im Shop** — `lib/shop/waehrung.ts`: CHF bei Zeitzone Zürich/Vaduz/Büsingen **oder** IP-Land
   CH/LI **oder** Browsersprache `-CH`/`-LI`. Der Browser kennt sein IP-Land nicht (Seiten sind
   zwischengespeichert), deshalb setzt `middleware.ts` das Cookie **`of_ip`** (`ch`/`x`, nur bei Änderung, nur
   wenn Vercel die Länderkopfzeile liefert). `components/shop/useWaehrung.ts` schreibt die **Entscheidung** aus
   allen drei Signalen in `of_geo`; Warenkorb und Kasse folgen dem Cookie und prüfen nicht neu — so zeigt die
   Kasse nie eine andere Währung als die Seite.
2. **Lieferland vorgewählt** — `lib/shop/lieferland.ts`, `app/api/shop/warenkorb/route.ts`:
   CHF → Schweiz (Liechtenstein bei IP-Land LI) · EUR → IP-Land, wenn lieferbar · sonst Region der
   Browsersprache, wenn lieferbar · sonst Deutschland. Gesetzt beim ersten Teil, und nur solange der Warenkorb
   die Vorbelegung des Shops trägt (CH, Bundesland `BS`, Ort und PLZ leer). **Eine bewusste Wahl wird nie
   überschrieben.** Frischer Besucher: Land und Teil in **einer** Anfrage (`storeSammel`, Store API `/batch`).

**Messwerte (lokaler Bau, `next start -p 3001`, IP-Land über die Kopfzeile `x-vercel-ip-country` vorgespielt):**

- `node --experimental-strip-types lib/shop/waehrung.test.ts`: **50 von 50** (Geräte, Server, Sprache,
  Schreibweise, Lieferland, unberührter Warenkorb).
- **Middleware:** IP CH → `of_ip=ch`, LI → `ch`, DE/AT/US → `x`; ohne Kopfzeile kein Cookie; gleicher Wert →
  kein Set-Cookie; Wechsel `ch`↔`x` wird nachgezogen. `<html lang>` bleibt de/fr/es (die Falle der Middleware).
- **12 Geräte im Browser**, je Übersicht → Länderseite → Produkt → Warenkorb → Kasse, **12 von 12**, Seite =
  Warenkorb = Server = Kasse, kein Fehlerbild:

  | Gerät (Zeitzone · IP · Sprache) | Währung | Lieferland | Versand · Total |
  |---|---|---|---|
  | Berlin · CH · de-DE (**Labis iPhone-Fall**) | CHF | CH | 18.00 · 93.00 |
  | Berlin · DE · de-CH | CHF | CH | 18.00 · 93.00 |
  | Berlin · DE · de-DE | EUR | DE | 7,70 · 77,69 |
  | Wien · AT · de-DE | EUR | AT | 13,20 · 83,19 |
  | Zürich · CH · de-CH | CHF | CH | 18.00 · 93.00 |
  | Zürich · DE · en-US (dieser Mac) | CHF | CH | 18.00 · 93.00 |
  | Vaduz · LI · de-LI | CHF | LI | 12.00 · 87.00 |
  | New York · US · en-US | EUR | DE | 7,70 · 77,69 |
  | Paris · FR · fr-FR | EUR | FR | 13,20 · 83,19 |
  | Madrid · US · es-ES | EUR | ES | 13,20 · 83,19 |
  | Büsingen · DE · de-DE | CHF | CH | 18.00 · 93.00 |
  | Paris · FR · fr-CH | CHF | CH | 18.00 · 93.00 |

- **Warenkorb-Route, 14 Abläufe:** Vorgabe greift auf beiden Wegen (ohne Token und mit Token). Bewusste Wahl
  bleibt: DE vorgewählt → wählt FR → nächstes Teil: FR · wählt CH → nächstes Teil: CH · CHF-Gerät wählt DE →
  nächstes Teil: DE · wählt CH vor dem ersten Teil → bleibt CH. Variante, die es nicht gibt: Fehlermeldung des
  Shops kommt durch, Warenkorb leer. Alle Warenkörbe danach geleert (Rest 0). **Nichts bestellt.**
- **Zeit für das erste Teil eines frischen Besuchers:** mit Vorgabe 1,20–1,50 s, ohne (Schweiz) 1,20–1,36 s —
  vorher wie nachher zwei Anfragen an den Shop. Folgeteile 0,63–0,77 s. Nur wer zuerst den leeren Warenkorb
  öffnet, zahlt einmal eine dritte Anfrage (1,41 s).
- **Store API `/batch`, direkt am Shop:** Ohne `Cart-Token` in **jeder Teilanfrage** antworten beide mit 401
  `woocommerce_rest_missing_nonce`; mit ihm 200 und 201, zusammen 0,80 s.
- **Pflichtprüfung ohne Schalter** (`NEXT_PUBLIC_SHOP_AUF_ONEFAM=0`): `/de/irgendwas`, `/de/albania`,
  `/de/produkt/albania-hoodie`, `/de/warenkorb`, `/de/kasse`, `/api/shop/warenkorb` → 404; `/de`, `/de/widerruf`,
  `/de/agb`, `/de/join` → 200. `npm run lint` und `npx tsc --noEmit` sauber, alle vier Testdateien grün.

**Live nachgemessen (05.12.2026, 21:14–21:20 Uhr, ausgeloggt, von dieser Leitung — Vercel ordnet sie Deutschland zu):**

- **Cookie `of_ip=x`** kommt auf allen 8 geprüften Wegen an, auch auf den zwischengespeicherten Seiten
  (`/de/shop-by-country`, `/de/albania`, `/de/produkt/albania-hoodie`, `/de/warenkorb`, `/de`, `/de/agb`, `/login`,
  `/api/shop/warenkorb`). Mit `of_ip=x` in der Anfrage: kein erneutes Setzen. Mit `of_ip=ch`: zurück auf `x`.
  **Eine mitgeschickte Kopfzeile `x-vercel-ip-country: CH` überschreibt Vercel** — das Cookie bleibt `x`.
- **Sprache der Seiten unverändert:** `<html lang>` en, de, fr, es auf 6 von 6 Adressen richtig.
  `/de/irgendwas` → 404; `/de/widerruf`, `/de/kasse`, `/de/join`, `/sitemap.xml`, `/robots.txt`, `/hero.webm` → 200.
- **Warenkorb-Route:** `of_geo=ch` → CHF, `of_geo=x` → EUR (je mit de-CH und de-DE); ohne Cookie de-CH → CHF,
  de-DE → EUR. 6 von 6.
- **8 Geräte im Browser, 8 von 8**, Seite = Warenkorb = Server = Kasse, kein Fehlerbild, Warenkörbe geleert:
  Berlin + de-CH → **CHF**, Lieferland CH, 18.00 / 93.00 (vorher EUR), alle 18 Produktseiten mit Sollpreis ·
  Berlin + de-DE → EUR, Lieferland **DE**, 7,70 € / 77,69 € (vorher CH, 19,80 € / 89,79 €), alle 18 Produktseiten ·
  Zürich + de-CH → CHF, CH · Zürich + en-US → CHF, CH · Paris + fr-FR → EUR, DE (IP-Land vor Sprache) ·
  New York + en-US → EUR, DE · Vaduz + de-LI → CHF, CH (IP nicht LI) · Paris + fr-CH → CHF, CH.
- **Offen, nur Labi kann es messen:** iPhone im Swisscom-Netz oder über VPN in die Schweiz → muss CHF zeigen
  (Signal IP-Land; live von hier aus nicht nachstellbar, lokal mit vorgespielter Kopfzeile geprüft).

**Was die Regel NICHT kann:** Ein Schweizer Telefon im Ausland, dessen Zeitzone umgestellt ist, das über eine
ausländische Leitung surft **und** dessen Sprache keine Region Schweiz trägt (z. B. `de-DE`), sieht EUR. Kein
Signal weist es mehr als schweizerisch aus.

**⚠️ Offen, rechtlich — Entscheidung bei Labi, nichts geändert:** Die Datenschutzerklärung auf onefam.ch (Stand
„Oktober 2026“, `messages/legal/*.json`) passt seit dem Umzug des Shops am 22.11.2026 an zwei Stellen nicht mehr:
(1) Geltungsbereich: „Unser Online-Shop unter shop.onefam.ch wird über eine separate Plattform betrieben … Für
Bestellungen … gelten ausschliesslich die dortigen Bestimmungen.“ (2) Cookies: „Meldest du dich nicht an, werden
keine Cookies gesetzt.“ Live gemessen am 05.12.2026, ausgeloggt: `/api/shop/warenkorb` setzt `of_warenkorb`; die
Shop-Seiten setzen `of_geo`; der Sprachumschalter `NEXT_LOCALE`. Mit dem Push käme `of_ip` dazu. Alle sind
technisch nötig (Warenkorb, Währung, Sprache), keines dient der Auswertung — aber der Satz ist falsch.
Derselbe Text steht in vier Sprachen.

**Überholt am 06.12.2026 — die Erklärung ist geschrieben und eingebaut, siehe ganz oben.** Entwurf dazu (05.12.2026, auf Labis Auftrag):
`docs/entwuerfe/datenschutz-shop-auf-onefam-05122026.md` — neue Fassung der Ziffern 2, 4, 5, 7 und 11, eine neue
Ziffer 6 „Online-Shop“ (Warenkorb, Bestellung, Zahlung, Herstellung, „Vertrag widerrufen“), in vier Sprachen.
Neun Stellen je Sprache tragen die Marke **[PRÜFEN]** (Firma und Adresse von Shirt-King und zahls.ch, Hosting des
Shops, was die Empfänger wirklich erhalten, IP an der Bestellung, Aufbewahrungsfrist). Zehn Fragen an Anwalt
und Labi stehen oben in der Datei. **Beim Schreiben gefunden:** Auch die Nutzungsbedingungen (AGB Ziffer 1 und 7)
und das Impressum sagen noch, bestellt werde „ausschliesslich über shop.onefam.ch“ — nicht entworfen, zum Anwalt.
Und: Die Kasse verlinkt als Datenschutzerklärung die englische Vorlage des Shops, die Werbung und Weitergabe an
„marketing partners“ nennt.

**Geänderte Dateien:** `lib/shop/waehrung.ts`, `components/shop/useWaehrung.ts`, `middleware.ts`,
`lib/shop/lieferland.ts` (neu), `lib/shop/waehrung.test.ts` (neu), `lib/shop/storeApi.ts`,
`app/api/shop/warenkorb/route.ts`, `tools/waehrung-probe.mjs` (`--ip-land`, Ausgabe `of_ip`), `CLAUDE.md`,
`docs/shop-und-pool-details.md`, `docs/plan-zusammenfuehrung-onefam.md`, `docs/stand.md`.

## 💱 05.12.2026 (nachmittags): Währungsanzeige auf onefam.ch gemessen — Bewertung am Abend berichtigt, siehe oben

Labi: „prüfe ob das mit chf und euro zum jeweiligen land endgerät auch die richtige währung anzeigt“.
Nur gemessen, **am Shop und am Code nichts geändert.** Regel: `lib/shop/waehrung.ts` (Zeitzone → IP-Land →
Browsersprache; Europe/Zurich und Europe/Vaduz → CHF, sonst EUR).

- **Preisdaten im Katalog, alle:** 18 Produkte, **1 406 Varianten**, 0 mit falschem oder fehlendem Preis.
  Hoodie 476 × (CHF 75 / 69,99 €), Sweater 476 × (65 / 59,99), Shirt 454 × (40 / 34,95).
- **Anzeige mit nachgestellten Geräten** (`tools/waehrung-probe.mjs`, neu: unsichtbares Chrome mit vorgegebener
  Zeitzone und Browsersprache; **bestellt nichts**, legt einen Hoodie in den Warenkorb und nimmt ihn wieder heraus).
  24 Läufe über Übersicht, Länderseite Albanien und Produktseiten, 23 davon auch durch Warenkorb und Kasse
  (Büsingen ohne). Sechs der ersten 16 Läufe sollten die englische Seite prüfen und landeten auf `/de/`
  (siehe unten); die englische Seite ist in den Läufen 21–28 mit fest gewählter Sprache gemessen:
  - **CHF** (Cookie `of_geo=ch`): Europe/Zurich mit de-CH, fr-CH, en-US, es-ES · Europe/Vaduz mit de-LI.
    Überall `CHF 40.00` / `65.00` / `75.00`, in allen vier Seitensprachen gleich geschrieben.
  - **EUR** (Cookie `of_geo=x`): Berlin, Wien, Paris, Madrid, Rom, Amsterdam, Warschau, Kopenhagen, London,
    New York, Tirana, Büsingen. Deutsch, Französisch, Spanisch `69,99 €` / `59,99 €` / `34,95 €`, Englisch
    `€69.99` / `€59.99` / `€34.95`.
  - **Alle 18 Produktseiten** je einmal als Schweizer Gerät (de und en) und als deutsches und italienisches
    Gerät (de und en): 4 × 18 = 72 Seiten, je 6 Hoodies, 6 Sweater, 6 Shirts mit dem Sollpreis.
  - **Seite, Warenkorb und Kasse zeigen in jedem Lauf dieselbe Währung**; die Route `/api/shop/warenkorb`
    meldet dieselbe. Fehlerbild 82,50 / 71,50 / 44,00: in keinem Lauf.
  - Zeitzone schlägt Browsersprache: Berlin mit de-CH → EUR, Zürich mit es-ES oder en-US → CHF.
    **Berichtigt am Abend:** „Berlin mit de-CH → EUR“ war gemessen, aber **falsch** — der Shop gibt dort CHF.
- **Kassen-Schnittstelle des Shops** (Store API, 12 Aufrufe): Mit `X-OneFam-Waehrung` folgt die Währung der
  Kopfzeile, gleich ob die IP aus DE, CH, US oder FR kommt (8 von 8). Ohne Kopfzeile entscheidet die IP
  (DE, US, FR → EUR, CH → CHF).
- **Warenkorb-Route von onefam.ch** (9 Aufrufe): Mit Cookie entscheidet das Cookie (`ch` → CHF, `x` → EUR, je
  3 von 3, gleich welche Browsersprache). Ohne Cookie: de-CH → CHF, de-DE und en-US → EUR.
- **Versand für alle 19 Lieferländer in beiden Währungen** (über die Warenkorb-Route, ein Hoodie):
  DE 7.00 · AT BE CZ DK ES FR IT LI LU NL PL 12.00 · EE HR LT LV 16.00 · CH 18.00 · FI PT 26.00 (CHF).
  In EUR 7,70 · 13,20 · 17,60 · 19,80 · 28,60 — bei allen 19 genau CHF × 1,100. Deckt sich mit der
  veröffentlichten Versandrichtlinie (dort 1 × 7, 11 × 12, 4 × 16, 2 × 26 mit Portugal, 1 × 18).
  Zwischensumme bei allen 19: CHF 75.00 bzw. 69,99 €; Summe = Zwischensumme + Versand.

**Befunde, nichts davon geändert — Entscheidung bei Labi:**

1. **Das vorgegebene Lieferland ist immer die Schweiz.** Der Shop belegt jeden neuen Warenkorb mit CH / BS,
   gleich woher die Anfrage kommt (mit IP aus DE, CH, US, FR gemessen). Ein Gerät mit deutscher Zeitzone
   sieht im Warenkorb deshalb zuerst **„Versand 19,80 €, Total 89,79 €“** statt 7,70 € / 77,69 €, bis es das
   Land umstellt. Die Währung stimmt, der erste Betrag nicht.
2. **Telefone mit automatischer Zeitzone.** Nicht gemessen, sondern Wissen über iOS und Android: Sie stellen
   die Zeitzone nach dem Aufenthaltsort um. Ein Schweizer Telefon in Deutschland meldet dann Europe/Berlin und
   sieht EUR. „Ein Schweizer in Deutschland sieht CHF“ gilt sicher nur für Geräte, die ihre Zeitzone behalten
   (dieser Mac: Zeitzone Zürich, Leitung nicht schweizerisch → CHF, gemessen).
3. **Büsingen** (`Europe/Busingen`) → EUR. Der alte Shop zählte Büsingen zu CHF
   (`docs/shop-und-pool-details.md`), `lib/shop/waehrung.ts` führt nur Zürich und Vaduz.
4. **Versand in EUR ist weiter umgerechnet** (× 1,1), kein Festbetrag — bekannt seit 20.11.2026
   (`docs/plan-zusammenfuehrung-onefam.md`), Entscheidung offen.

**Zu wissen beim Nachmessen:**

- **Die Leitung dieses Macs gilt nicht als Schweiz.** Der Shop gibt ohne jede Kopfzeile EUR aus (IP nicht CH
  oder LI), und onefam.ch leitet ein englisches Gerät auf `/de/` (Land der Leitung DE, AT, CH oder LI) — also
  DE oder AT. Wer „von der Schweiz aus“ messen will, misst hier etwas anderes.
- Für die englische Seite das Cookie `NEXT_LOCALE=en` setzen (macht das Skript), sonst landet man auf `/de/`.
- **zsh trennt Variablen nicht in Wörter.** `set -- $paar` und `${c:+-H "Cookie: $c"}` schickten zweimal eine
  kaputte Kopfzeile, und die Messung sah aus wie ein Fehler der Seite („Cookie wird ignoriert“). Solche
  Messungen in `bash` mit Feldern schreiben.
- Stellt das Skript das Lieferland um, braucht die Antwort unter Last länger als 5 s; die Kasse zeigt dann
  schon den neuen Betrag, der Warenkorb im Protokoll noch den alten (ein Lauf, Italien).

**Geänderte Dateien:** `tools/waehrung-probe.mjs` (neu), `CLAUDE.md` (Befehlstabelle), `docs/stand.md`.
**Nicht committet.**

## 🧹 05.12.2026: Code-Snippets im Shop aufgeräumt — 118 → 69

Labi: „prüfe im wp admin auf die snippets und lösche was nicht mehr benötigt wird ohne dass es schaden anrichtet“.
Vor dem endgültigen Löschen gefragt, Antwort: „Alle 49 löschen“.

- **Vorher 118:** 62 aktiv, 40 inaktiv, 16 im Papierkorb. **Nachher 69:** 62 aktiv, 7 inaktiv, Papierkorb leer.
  An den aktiven ist nichts geändert.
- **Sicherung vor dem ersten Eingriff, nur lokal:** `docs/privat/shop-snippets/onefam-snippets-alle-05122026.json`
  (alle 118 mit Code, 11 375 096 Bytes) und je Snippet eine Datei in
  `docs/privat/shop-snippets/alle-05122026/snippet-NNN.php`. Die 49 gelöschten unmittelbar vor dem Löschen einzeln
  gegen den Shop verglichen: Länge und SHA-256 bei **49 von 49** gleich. Wer eines zurück braucht, legt es aus
  dieser Datei neu an.
- **Endgültig gelöscht (49):**
  - Lagen schon im Papierkorb (16): 24, 27, 29–34, 48, 55, 58, 97, 107, 110, 111, 112 — Diagnose und TEMP.
  - Inaktiv und überholt (33): 1–4 (Beispiele des Plugins) · 7, 8 (alte Divi-Startseite) · 9, 10 (alte Router vor
    v4) · 12, 14, 16, 17, 19, 20, 21 (Einmal-Importe vom Juli) · 49, 50, 51, 63 (Tests) · 75, 78, 79, 80, 81, 85, 86
    (überholte Korrekturen, Einmal-Werkzeuge) · 88, 98 (Kopien des Routers vom 17.08. und 31.08.) · 100 (alte
    Warteliste) · **40, 54, 103, 104** (Sicherungen alter Stände vom 30.07. bis 06.09., trugen den Vermerk „nicht
    löschen“ — überholt, seit die alten Kundenseiten am 24.11. abgeschaltet sind).
- **Inaktiv geblieben (7), weil Werkzeug:** 82, 83, 84 (Brunei-Bilder nach einem PodOS-Sync), 93 (Argentinien
  Hoodie nach einem PodOS-Sync), 94, 95, 96 (Länderlauf, siehe Runbook).
- **Warum kein aktives Snippet gelöscht ist** (am Code aller 118 nachgesehen, nicht geraten):
  - Der Katalog für onefam.ch (114) ruft Funktionen aus **28, 57, 68, 69, 70, 71, 102** und schickt Texte durch
    `the_content` — dort hängen **57, 61, 62, 68, 69, 71**. Jeder Aufruf steht hinter `function_exists`: Fehlt
    ein Snippet, fehlt der Text **ohne Fehlermeldung**. Die „Seiten-Snippets“ sind also keine reinen Seiten-Snippets.
  - 18 und 117 brauchen `of_nachtrag_teil` aus 42 · 105 und 113 brauchen `of_target_currency` aus 25 · 91
    braucht 90 · 62 braucht 61.
  - Der Router (11) liefert weiter die Rechtstexte: 5 Texte × 4 Sprachen = 20 Adressen, alle 200, 270 334 bis
    285 964 Bytes.
  - onefam.ch ruft im Shop auf (im Code der Brand-Site gesucht): `onefam/v1/katalog`, `katalog/<slug>`,
    `katalog/kategorie/<slug>`, `kasse`, `widerruf`, `waitlist` und die Store API. **Nicht** aufgerufen:
    `cat-prices` (15), `contact` (36), `consent` (37), `stat` (101).
  - Für Besucher ohne Wirkung, aber noch aktiv: **22** (`/produkt/` → 118 leitet schon selbst um, gemessen 302
    direkt auf onefam.ch) und **99** (pausierte Länder: `/brazil/` → 302 auf `shop.onefam.ch/shop-by-country/` →
    erst dann 118; ein Zwischenschritt mehr). Beide gehören in Schritt 5 des Plans, zusammen mit den übrigen
    Seiten-Snippets — nach dem Zusammenlegen der Rechtstexte.
- **Gemessen, ausgeloggt, 119 Adressen** (`tools/shop-vergleich-messen.py`, neu): Katalog-Übersicht, 18 Produkte
  × 4 Sprachen, 8 Kategorie-Antworten, Warteliste, Store API (`cart`, `products`), 20 Rechtstexte, 9 Umleitungen,
  `robots.txt`, 5 Seiten von onefam.ch.
  - Nach dem Verschieben in den Papierkorb: **114 von 114** Shop-Adressen bytegleich.
  - Nach dem endgültigen Löschen: 111 von 114 bytegleich. Die drei anderen (`kategorie/argentina`, `onefam-logo`,
    `andorra`, je deutsch) gleich lang (4 462, 4 710, 4 489 Bytes), neu ist nur das Feld `stand`
    (`2026-12-05T18:55:07+00:00`) — siehe Falle 3.
  - **Gegenprobe zu `stand`** (zwei Läufe nach dem Löschen, 18:56 und 19:08 UTC, dazwischen läuft der
    Zwischenspeicher ab): von 84 JSON-Antworten sind mit `stand` nur 3 gleich, **ohne `stand` 84 von 84**. Die
    30 übrigen Shop-Adressen (Rechtstexte, Umleitungen, `robots.txt`) bytegleich zum Ausgangswert. Status und
    Länge bei **119 von 119** wie vor dem Eingriff (108× 200, 9× 302, 1× 307, 1× 404 — die 404 ist eine
    absichtlich falsche Adresse).
  - Im wp-admin nachgelesen: alle 69 lesbar, 62 aktiv, kein `code_error`, Code, Bereich und Priorität aller 69
    gleich wie vor dem Eingriff; Snippet 11 aktiv, 2 560 016 Zeichen, zeichengleich.
- **Fallen, neu:**
  1. Die Sammelabfrage `/code-snippets/v1/snippets` antwortet **leer** (Status 200, 0 Zeichen), weil Snippet 11
     mit drinsteckt. Jedes Snippet einzeln holen; die Zahl steht in der Kopfzeile `X-WP-Total`.
  2. „Trash“ in der Liste heisst in der Adresse `action=delete` und **verschiebt nur**. Endgültig ist
     `action=delete_permanently` in der Papierkorb-Ansicht. Ein gelöschtes Snippet antwortet über REST mit
     **500 `rest_cannot_get`**, nicht mit 404.
  3. **Katalog-Antworten nie über mehr als 10 Minuten per Prüfsumme vergleichen.** Snippet 114 speichert jede
     Antwort 10 Minuten und schreibt die Bauzeit ins Feld `stand`. Das Skript rechnet deshalb zusätzlich eine
     Prüfsumme ohne dieses Feld.
  4. Seiten von onefam.ch unterscheiden sich bei jedem Abruf (gleiche Länge, andere Prüfsumme) — dort zählen
     Status und Länge.
- **Geänderte Dateien:** `docs/stand.md`, `CLAUDE.md` (Zahl der Snippets, Befehlstabelle),
  `docs/RUNBOOK-laenderlauf.md` (Hinweis zu Snippet 97), `tools/shop-vergleich-messen.py` (neu). Nur lokal:
  `docs/privat/shop-snippets/onefam-snippets-alle-05122026.json`, `docs/privat/shop-snippets/alle-05122026/`.
  **Nicht committet.**

## 🧵 05.12.2026: Stick-Kacheln für alle 250 Länder eingebaut

Auftrag von Labi, Anleitung `~/Projekte/onefam-material/mockups/zeichen-stick/erhaben-04122026/UEBERGABE-web.md`.
Die Kacheln unter „Jetzt verfügbar“ sind jetzt bei jedem Land ein Nahfoto des Sticks im erhabenen Satinstich
(Hintergrund und Prüfung der Bilder: `LIESMICH.md` im selben Ordner).

- **Bilder:** alle 250 `*.webp` unverändert nach `public/shop/zeichen/` kopiert, die bisherigen 4 ersetzt. Die
  `*_vorschau.png` sind nicht kopiert. **Gemessen, alle 250:** md5 gleich mit der Quelle; Format 800 × 1000, WebP
  mit Durchsichtigkeit, Ecken durchsichtig, Mitte deckend; 250 Kennungen in `lib/shop/laender.ts` = 250 Dateien,
  keine fehlt, keine ist übrig. Grösse 144 176 Bytes (pitcairn-islands) bis 247 232 (belarus), zusammen
  48 342 870 Bytes.
- **Die vier sichtbaren sind schwerer geworden:** afghanistan 93 652 → 195 962 Bytes, albania 140 978 → 202 856,
  andorra 101 370 → 176 004, argentina 101 510 → 197 264. Zusammen 437 510 → 772 086 Bytes für „Jetzt verfügbar“.
- **`lib/shop/zeichenbilder.ts`:** `ZEICHENBILD` wird aus `LAENDER` abgeleitet (`/shop/zeichen/<id>.webp`), der
  Kommentar „AUSNAHME ALBANIEN“ ist ersetzt. **Folge:** Ein neues Land in `laender.ts` ohne Datei zeigt ein
  kaputtes Bild, nicht mehr das Produktbild. Steht im Kommentar und im Runbook, Abschnitt 8a.
- **`tools/zeichen-ausschnitt.py` ist gelöscht** (Labi am 05.12.2026: „Löschen“). Es passte zu keinem Land mehr,
  und ein Aufruf hätte ein Stick-Nahfoto durch den Hoodie-Ausschnitt ersetzt. In Git bis Commit `60dd288`.
- **Länderwand in diesem Schritt nicht umgebaut.** Sie zeigt weiter die runden Flaggen. Labi am 05.12.2026 auf
  die Frage, ob sie künftig auch die Stick-Kacheln zeigen soll: „Auf Stick-Kacheln umbauen“. Das ist ein eigener
  Umbau; zuerst kommt ein Vorschlag zur Ansicht.
- **Geprüft:** `tsc` sauber, Lint nur die 6 bekannten Warnungen. Bau ohne Schalter: `/de/irgendwas` 404, `/de` 200,
  `/de/shop-by-country` 404. Bau mit Schalter grün; `/shop-by-country` in de, en, fr, es je 200, jede Sprache mit
  genau den vier Bildern afghanistan, albania, andorra, argentina. Alle 250 Bilder über den lokalen Server 200.
- **Angesehen auf `/de/shop-by-country#jetzt`** (Produktionsbau, lokal auf Port 3411, Chrome):
  - 1440 px: vier Karten in einer Reihe, jedes Bild 321,3 × 401,6 px, alle bei y = 407,4.
  - Handybreite (Rahmen 390 px, nutzbar 375 px): zwei Spalten, jedes Bild 161,5 × 201,9 px, Reihen bei
    y = 343,8 und 767,6, kein seitlicher Überlauf.
  - Motiv in der Datei (800 × 1000): Breite 449–465 px, Höhe 575–589 px, Mitte x 391–393, Mitte y 492–500.
    Albanien misst am kleinsten, weil schwarzes Garn nicht mitzählt.
  - Das Chrome-Fenster liess sich nicht unter 1440 px verkleinern; die Handybreite ist deshalb in einem Rahmen
    derselben Seite gemessen, nicht an einem echten Telefon.
- **Nur gemeldet, nichts geändert:** Die Argentinien-Kachel zeigt die neue Fassung des Designers (EPS vom
  25.11.2026, Sonne klein an der rechten Braue). Die Hoodie-Produktbilder im Shop zeigen noch die alte Fassung mit
  der Sonne quer übers Gesicht. An der bisherigen Kachel nachgesehen, die ein Ausschnitt aus dem Hoodie-Bild war.
- **Geänderte Dateien:** `public/shop/zeichen/` (246 neu, 4 ersetzt), `lib/shop/zeichenbilder.ts`,
  `tools/zeichen-ausschnitt.py` (gelöscht), `components/shop/LaenderWand.tsx` (nur Kommentar),
  `docs/RUNBOOK-laenderlauf.md` (Abschnitt 8a), `docs/stand.md`.
- **Gepusht am 05.12.2026** (Labi: „Committen und pushen“), Commit `9e3a6a7`. Das Deploy war nach rund 60 s live.
- **Live gemessen (onefam.ch, ausgeloggt, ohne Parameter):**
  - vorher: afghanistan 93 652, albania 140 978, andorra 101 370, argentina 101 510 Bytes; `zimbabwe.webp` 404.
  - nachher: afghanistan 195 962, albania 202 856, andorra 176 004, argentina 197 264 Bytes, je 200 `image/webp`
    und Byte für Byte gleich mit der Datei im Repo.
  - alle 250 Dateien: 200 und die Länge der Datei im Repo, 250 von 250.
  - `/de/`, `/fr/`, `/es/shop-by-country` je 200 mit genau den vier Bildern. `/shop-by-country` ohne Sprach-Cookie
    307 auf `/de/shop-by-country` (die gewollte Spracherkennung), mit `NEXT_LOCALE=en` 200 mit den vier Bildern.
  - `/de/albania` 200, `/de/argentina` 200, `/de` 200, `/de/irgendwas` 404.

### Länderwand: Raster aus Stick-Kacheln eingebaut (05.12.2026)

Labi hat „Auf Stick-Kacheln umbauen“ gewählt. Zur Ansicht lagen zwei Fassungen vor (A Raster, B Liste wie
bisher mit kleinem Stick-Bild); Labi: „ich folge deiner Empfehlung“ = A.

- **Die Wunschwand ist ein Raster aus Stick-Kacheln:** 6 je Reihe ab 1024 px, 4 ab 768 px, 3 am Telefon. Kein
  Kasten, das Bild läuft oval aus. Die Liste mit Nummer, runder Kachel, „Mitentscheiden“ und Pfeil ist weg; das
  Wartelisten-Fenster ist unverändert. Begründung im Kopfkommentar von `components/shop/LaenderWand.tsx`
  („UMBAU AM 05.12.2026“), auch warum das dem Entscheid vom 22.11. (keine Kästchen) nicht widerspricht.
- **Warum nicht B:** bei 40 × 50 px ist vom Stick nichts zu erkennen, um das beschnittene Bild stand ein Kasten.
- **Kleine Fassungen:** `public/shop/zeichen/klein/<slug>.webp`, 250 Stück, 400 × 500, WebP Q72,
  35 378–55 614 Bytes, im Mittel 44,3 KB, zusammen 11,08 MB. Neues Werkzeug `tools/zeichen-klein.py`
  (`<slug>`, `--alle`, `--pruefen`); `--pruefen` am 05.12.2026: 250 grosse = 250 kleine, alle passen Byte für Byte.
- **Runde Kacheln:** `EIGENE_KACHEL` und der Verweis auf `onefam-assets/collections` sind aus dem Bauteil
  entfernt (Liste in Git bis Commit `9de3089`). Die 47 Dateien in `public/shop/kacheln/` lagen zunächst noch
  da; **am 05.12.2026 nach Prüfung gelöscht** (eigener Abschnitt unten: „Runde Kacheln gelöscht“).
- **Geprüft (Produktionsbau lokal, Chrome ohne Fenster über die Geräte-Nachbildung):**
  - `tsc` sauber, Lint nur die 6 bekannten Warnungen. Bau ohne Schalter: `/de/irgendwas` 404, `/de` 200,
    `/de/shop-by-country` 404. Bau mit Schalter grün.
  - 1440 px eingeklappt: 24 Einträge, 6 Spalten, Kachel 210 × 262,5 px, Wand 1588 px hoch, 1 080 696 Bytes.
  - 1440 px ausgeklappt: 246 Einträge, 246 Bilder geladen (jedes 400 × 500), keins kaputt, Wand 13 530 px hoch.
    Alle 246 Kacheln der Wand wiegen zusammen 10 907 346 Bytes (aus den Dateien gerechnet). Der Browser nannte
    9 678 612 und live 9 199 140 — **Fehlmessung:** die Ladeliste des Browsers fasst nur 250 Einträge.
  - 800 px: 4 Spalten, Kachel 173 × 216,3 px.
  - 390 px eingeklappt: 3 Spalten, Kachel 111,3 × 139,2 px, Wand 1858 px hoch, Seitenbreite 390 (kein Überlauf).
  - 390 px ausgeklappt in de, en, fr, es: je 246 Einträge, 246 Bilder, keins kaputt, kein Name über den Rand.
    Wand 16 489 px (de), 16 382 (fr), 16 346 (es) hoch. Englisch mit Cookie `NEXT_LOCALE=en` gemessen; der
    erste Lauf zeigte wegen des Cookies der Vorseite Deutsch und zählte nicht.
  - Suche: „schweiz“ 1 Treffer, „tuerkei“ 1 (Türkei), „insel“ 13, „xyzxyz“ 0.
  - Klick auf eine Kachel öffnet das Fenster („Amerikanische Jungferninseln“, Knopf „Ich will die
    Amerikanischen Jungferninseln“).
  - Alle 246 Kacheln der ausgeklappten Wand bei 1440 px angesehen: keine leere, keine falsch platzierte.
- **Beobachtet, nicht geändert:** Der Stoff ist nicht bei allen Kacheln gleich hell. Gemessen an allen 250
  (Helligkeit 0–255): Mittel 25,6, kleinste 19,7 (Lettland), grösste 32,7 (Guadeloupe), Streuung 2,5. Am
  hellsten: Guadeloupe 32,7, Somalia 32,5, Bhutan 32,1, Belarus 31,9, Indonesien 31,0, Ukraine 31,0. Im Raster
  sieht man das als etwas helleren Hof. Das ist eine Sache der Bilder (`onefam-material`), nicht der Seite.
- **Vergleichsblätter der beiden Fassungen:**
  `~/Projekte/onefam-material/mockups/zeichen-stick/erhaben-04122026/vorschlag-laenderwand/`.
  Der Zweig `vorschlag-laenderwand-stick` ist nach der Übernahme gelöscht.
- **Geänderte Dateien:** `components/shop/LaenderWand.tsx`, `public/shop/zeichen/klein/` (250 neu),
  `tools/zeichen-klein.py` (neu), `lib/shop/zeichenbilder.ts`, `lib/shop/laender.ts` (nur Kommentar),
  `docs/RUNBOOK-laenderlauf.md` (Abschnitt 8a), `docs/stand.md`.
- **Gepusht am 05.12.2026** (Labi auf die Frage vor dem Push: „Pushen“), Commit `9af5619`, zusammen mit den
  beiden Stand-Commits `b38a42d` und `9de3089`. Das Deploy war nach rund 60 s live.
- **Live gemessen (onefam.ch, ausgeloggt, ohne Parameter):**
  - vorher: `/shop/zeichen/klein/zimbabwe.webp` 404, keine kleine Kachel im HTML.
  - nachher: `/de/`, `/fr/`, `/es/shop-by-country` je 200 mit 24 kleinen und 4 grossen Kacheln im HTML;
    `/shop-by-country` mit `NEXT_LOCALE=en` 200 mit 24 kleinen. Kein Verweis mehr auf die runden Kacheln.
    `/de/albania` 200, `/de` 200, `/de/irgendwas` 404.
  - alle 250 kleinen Dateien: 200 und die Länge der Datei im Repo, 250 von 250. Ganz geladen und Byte für Byte
    gleich: afghanistan 44 034, switzerland 45 960, zimbabwe 42 336 Bytes.
  - im Browser, 1440 px, deutsch: eingeklappt 24 Einträge in 6 Spalten, Kachel 210 × 262,5 px, 1 080 696 Bytes;
    ausgeklappt 246 Einträge, 246 Bilder, keins kaputt, Wand 13 530 px hoch.
  - im Browser, 390 px, ausgeklappt: de, en, fr, es je 246 Einträge, 246 Bilder, keins kaputt, kein Name über
    den Rand, Seitenbreite 390. Wand 16 489 px (de), 16 364 (en), 16 382 (fr), 16 346 (es) hoch.
  - Klick auf eine Kachel öffnet das Wartelisten-Fenster („Amerikanische Jungferninseln“). Abgeschickt wurde nichts.

### Trennlinien der Karten sassen versetzt — behoben (05.12.2026)

Labi mit Bildschirmfoto vom iPhone (393 px, Euro): „die Linien sind nicht auf einer Linie bei den Ländern auf
Handy Version, ist das gewollt?“ **Nein.** Der Fehler ist älter als die Stick-Kacheln (seit 22.11.2026).

- **Ursache:** Jede Karte unter „Jetzt verfügbar“ und „Signature“ war ein eigener Block. Der Preis brach je Karte
  für sich um (`flex-wrap`): bei „Afghanistan“ und „Argentinien“ unter den Namen, bei „Albanien“ und „Andorra“
  nicht. Alle Linien darunter sassen dann 24 px versetzt.
- **Warum es am 04./05.12. nicht auffiel:** Die Sichtprüfung lief nur bei 375 px in CHF. Dort brechen zufällig
  alle vier gleich um. **Künftig beide Währungen und mehrere Handybreiten messen.**
- **Gemessen vorher** (256 Reihen: 10 Breiten von 360 bis 1440 px, 4 Sprachen, CHF und EUR): 37 Reihen mit 24 px
  Versatz — auf dem Telefon (360–430 px) bei den Ländern und Logos, bei 1024–1100 px bei den Logo-Karten. In
  denselben 37 Reihen stand der Preis mal neben, mal unter dem Namen; in 12 Reihen „Ansehen“ mal neben, mal
  unter den Farben.
- **Korrektur in `components/shop/LaenderWand.tsx`:**
  1. Die Karten einer Reihe teilen sich ihre vier Zeilen (CSS subgrid, `KARTE_ZEILEN`). Die Linien sitzen
     damit immer gleich, auch wenn ein Name umbricht. Der Reihenabstand ist deshalb ein Aussenabstand der
     Karte (`mb-10`, das Raster nimmt ihn mit `-mb-10` zurück) statt `gap-y-10`.
  2. Schmale Karte = untereinander (`@container`): unter 17rem (272 px) steht der Preis immer unter dem Namen,
     unter 13rem (208 px) „Ansehen“ immer unter den Farben. Breite Karten wie bisher nebeneinander.
  3. Die „Bald verfügbar“-Karten belegen dieselben vier Zeilen.
- **Gemessen nachher, derselbe Lauf:** 0 von 256 Reihen versetzt, Preis in keiner Reihe gemischt, „Ansehen“ in
  keiner Reihe gemischt, kein seitlicher Überlauf.
- **Was sich sichtbar ändert:** Am Telefon steht der Preis jetzt bei allen Karten unter dem Namen und
  „Ansehen →“ unter den Farben. Reihenhöhe bei 393 px 371 → 395 px, bei 375 px (Euro) 360 → 384 px, bei 1024 px
  424 → 448 px. Bei 768 px (575 px) und 1440 px (545 px) unverändert.
- **Abstände unverändert:** bei 1440 px beginnt die Wand weiter bei y = 1718; Reihenabstand 40 px; Abstand zum
  nächsten Abschnitt 56 px (Telefon) und 80 px (Bildschirm).
- **Platzbedarf, an allen Karten gemessen:** Name + Preis höchstens 258 px („OneFam Logo“ / „desde CHF 40.00“),
  Farben + „Ansehen“ höchstens 169 px („jusqu’à 10 couleurs“ / „Voir →“). Die Karte ist bei 393 px 170,5 px breit.
- **Geprüft:** `tsc` sauber, Lint nur die 6 bekannten Warnungen. Bau ohne Schalter: `/de/irgendwas` 404,
  `/de` 200, `/de/shop-by-country` 404. Bau mit Schalter grün.
- **Nicht geprüft:** Safari. Gemessen wurde in Chrome mit nachgebildeter Handybreite. subgrid und @container
  kann Safari ab Version 16; ältere Browser zeigen die Karten wie bisher als einzelne Blöcke. Nach dem Push am
  iPhone ansehen.
- **Geänderte Dateien:** `components/shop/LaenderWand.tsx`, `docs/stand.md`.
- **Gepusht am 05.12.2026** (Labi auf die Frage vor dem Push: „Pushen“), Commit `7eec9b4`. Deploy nach rund 60 s live.
- **Live gemessen (onefam.ch, ausgeloggt, ohne Parameter), derselbe Lauf wie lokal:** 256 Reihen, 0 versetzt,
  Preis und „Ansehen“ in keiner Reihe gemischt, kein seitlicher Überlauf. Bei 393 px in Euro (Labis Fall):
  Afghanistan · Albanien 0 px Versatz, Andorra · Argentinien 0 px, Logo Black · OneFam Logo 0 px, Reihenhöhe 395 px.
  `/de/`, `/fr/`, `/es/shop-by-country` je 200, Englisch mit `NEXT_LOCALE=en` 200, `/de/albania` 200, `/de` 200,
  `/de/irgendwas` 404.
- **Offen:** Labi sieht es am iPhone an (Safari ist nicht gemessen).

### Runde Kacheln gelöscht (05.12.2026)

Labi auf die Frage, ob ich die 47 unbenutzten runden Kacheln prüfen und entfernen soll: „ja prüf das und entfern
sie dann“.

- **Geprüft, ob noch etwas auf `public/shop/kacheln/` zeigt:**
  - Repo: nur Kommentare (`components/shop/LaenderWand.tsx`, `lib/shop/laender.ts`) und `docs/stand.md`. Kein Code,
    auch keine zusammengesetzte Adresse.
  - Gebauter Stand (`.next`, Bau mit Schalter): 0 Fundstellen.
  - `~/Projekte/onefam-material`: nur die Beschreibung in `designs/gesichter-nach-land/LIESMICH.md` (nachgetragen).
  - Abzüge der Shop-Snippets vom 20.–24.11.2026 (`docs/privat/shop-snippets/`, 17 Dateien, darunter 18 und 42 „mit
    Russland“ und Snippet 11): 0 Fundstellen `shop/kacheln`, 0 Adressen `onefam.ch/shop/…`, 0 `<img` ausserhalb
    von Snippet 11.
  - **Wartelisten-Mail (Snippet 18): reiner Text** — `wp_mail(…, 'Content-Type: text/plain; charset=UTF-8')`. Sie
    kann kein Bild einbinden.
  - Alter Shop von aussen: `/`, `/agb/`, `/datenschutz/`, `/impressum/` leiten auf `onefam.ch/de/shop-by-country`.
- **Nicht geprüft:** die Snippets im Shop selbst. wp-admin war abgemeldet (`wp-login.php … reauth=1`), anmelden darf
  nur Labi. Laut diesem Dokument ist seit dem 25.11.2026 kein Snippet geändert worden; die Kacheln kamen am
  24./25.11. ins Repo, die Abzüge von 18 und 42 stammen vom 24.11. 22:54.
- **Gelöscht:** 47 Dateien, 369 444 Bytes. In Git bis Commit `9614c2e`. Die Adressen `/shop/kacheln/<id>.webp`
  antworten danach mit 404 (vorher live: russia 7136, cocos-islands 8354, spain 8950 Bytes, je 200).
- **Geprüft am Bau nach dem Löschen:** `tsc` sauber, Lint 0 Fehler und die 6 bekannten Warnungen. Bau ohne
  Schalter: `/de/irgendwas` 404, `/de` 200, `/de/shop-by-country` 404. Bau mit Schalter grün.
  `/shop/kacheln/russia.webp` und `spain.webp` 404, `/shop/zeichen/klein/russia.webp` und
  `/shop/zeichen/russia.webp` 200. Übersicht ganz geladen, Wand ausgeklappt (de 1440 und 390, en 1440, fr 390,
  es 1440): je 257 Bilder, 0 kaputt, Wand 246/246, 0 runde Kacheln, keine Antwort ab 400. `/de/albania`: 7 Bilder,
  0 kaputt.
- **Geänderte Dateien:** `public/shop/kacheln/` (47 gelöscht), `components/shop/LaenderWand.tsx`,
  `lib/shop/laender.ts`, `docs/stand.md`; ausserhalb des Repos
  `~/Projekte/onefam-material/designs/gesichter-nach-land/LIESMICH.md`.
- **Gepusht am 05.12.2026** (Labi auf die Frage vor dem Push, mit der Lücke bei den Shop-Snippets benannt:
  „Pushen“), Commit `45cd728`. Deploy nach rund 80 s live.
- **Live gemessen (onefam.ch, ausgeloggt):** alle 47 alten Adressen `/shop/kacheln/<id>.webp` antworten mit 404.
  `/de/`, `/fr/`, `/es/shop-by-country` 200, Englisch mit `NEXT_LOCALE=en` 200, `/de/albania` 200, `/de` 200,
  `/de/irgendwas` 404, `/shop/zeichen/klein/russia.webp` und `/shop/zeichen/russia.webp` 200.
  Übersicht ganz geladen, Wand ausgeklappt (de 1440 und 390, en 1440, fr 390, es 1440): je 257 Bilder,
  Wand 246/246, 0 runde Kacheln, keine Antwort ab 400. Startseite 10 Bilder, `/de/albania` 7 Bilder.
- **Zwei Messfallen dabei (nicht Fehler der Seite):**
  1. Auf der Startseite zählten 5 Bilder als nicht geladen, solange das Sichtfeld auf die ganze Seitenhöhe
     aufgezogen war (Abschnitte mit Bildschirmhöhe wachsen mit). Wie ein Besucher gerollt: 10 Bilder, 0 kaputt.
  2. Ab der zweiten Seite eines Laufs zählt ein Bild der weissen Wortmarke als „nicht fertig“: Es ist das im
     geschlossenen Handymenü (`display:none`, `loading="lazy"`). Kopf und Fusszeile zeigen die Wortmarke
     geladen (115 × 24 px). Wer Bilder zählt, nimmt versteckte aus.

## 🧩 25.11.2026: Alle Gesichter in allen sieben Formaten auf der neuen Fassung, 45 Kacheln der Wunschwand neu

Labis Frage: „sind jetzt alle gesichter vorhanden in 7 Varianten? gibt es welche doppelt? fehlt irgendetwas?“
Danach „ja mach das“. Ausführlich mit allen Ländern und der Messmethode:
`~/Projekte/onefam-material/designs/gesichter-nach-land/LIESMICH.md`, Abschnitt „Alle Formate auf die neue Fassung gebracht“.

- **Befund:** NFT und NFT mit Flagge = EPS bei allen 250. Die **SVG** wichen bei 51 Ländern ab, das
  **transparente PNG** bei 47, das grosse freigestellte PNG bei Oman — ältere Fassung des Designers (Wappenlage,
  fehlende Sterne/Blätter, Farbtöne). Kiribati-SVG defekt. Freigestellt fehlte für Kurdistan und VAE.
  19 NFT (und NFT mit Flagge) waren 1984 × 1985 px.
- **Messmethode** (die erste, kantenbasierte bei 300 px war zu grob und hatte Vanuatu, Indien, Nicaragua als gleich
  durchgelassen): EPS mit Ghostscript als PDF samt Überstand, jede Druckfarbe durch die RGB-Farbe des Designers
  ersetzt (FOGRA39-Zuordnung), dann pixelgenau mit 2 px Spielraum verglichen, Flecken nach 3×3-Öffnung gezählt,
  Durchsicht auf gleichen Grund gelegt; dazu Farbtöne in ruhigen Flächen.
- **Gemacht:** 51 SVG, 47 transparente PNG, 3 freigestellte PNG aus der EPS neu erzeugt (Designerfarben, gleiche
  Fläche wie die Designerdateien); 38 NFT-Dateien um die leere unterste Zeile gekürzt. 144 ersetzte Designer-Dateien
  liegen in `gesichter-nach-land/_vorher/<Land>/<Ordner>/`. **Nachher gemessen, alle 250:** kein Fleck mehr in
  irgendeinem Format gegen die EPS, Farbtöne gleich.
- **Doppelt:** keine Dateien, keine Motive. **Aber die Wunschwand hatte die Emirate zweimal**
  (`united-arab-emirates-1`: gleicher englischer Name = gleiche Warteliste, gleiches Motiv als 600-px-Bild mit
  Flagge, keine Katalog-Kategorie mit Produkten) — aus `lib/shop/laender.ts` entfernt, jetzt 250 Einträge = 250 Motive.
- **Wunschwand-Kacheln:** alle 251 Live-Kacheln geladen und gegen alle 250 Motive gemessen. Keine zeigt ein falsches
  Land; 45 zeigten die alte Fassung (näher an `_vorher/` als an der neuen Datei). Neu gemacht wie die Shop-Kacheln
  (Lanczos 176 px, WebP Q50; Gegenprobe an Niederlande/Schweiz/Japan: Abstand 3,0–4,4 zur Shop-Kachel, Dateigrösse
  ±1 %), in `public/shop/kacheln/`. `EIGENE_KACHEL` in `components/shop/LaenderWand.tsx` ist jetzt ein Set von
  Kennungen (47), der Pfad folgt dem Muster `/shop/kacheln/<id>.webp`. Der alte Shop zeigt unter
  `/onefam-assets/collections/` weiter die alten Bilder — dort liest nichts Öffentliches mehr.
- Vor dem Push: `tsc` sauber, Lint nur die 6 bekannten Warnungen, Bau ohne Schalter → `/de/irgendwas` 404 und `/de`
  200, Bau mit Schalter grün, `/de/shop-by-country` 200 ohne `united-arab-emirates-1`, 47 Kennungen = 47 Dateien.
- **NICHT GEPUSHT** (Labi, 25.11.2026: „nicht pushen“). Commits `a44abf5` (Wunschwand) und dieser Stand liegen nur
  lokal auf `main`; der nächste Push nimmt sie mit. Live zeigt die Wand bis dahin die alten Kacheln und die Emirate doppelt.

## 🚪 24.11.2026: Kundenseiten von shop.onefam.ch abgeschaltet

Labi: „du kannst eigentlich die alte Wunschwand, also bei shop.onefam.ch eigentlich die ganze Seite entfernen“ —
„es gibt keine alten Adressen, das werden wir alles abschaffen, und ausserdem kennt keiner die alten Adressen“.
Die ganze Seite geht nicht: shop.onefam.ch ist der Motor (Katalog, Preise, Store API/Kasse, zahls.ch, PodOS,
Bestellmails, Pool-Webhook, Warteliste, Bilder). Abgeschaltet sind die **Kundenseiten**.

- **Neues Snippet 118** „OneFam alte Kundenseiten abschalten (24.11.2026)“, Bereich front-end, `template_redirect`
  Priorität 0 (vor dem Router, Snippet 11 = Priorität 1). Jede Kundenseite → **302** auf
  `https://onefam.ch/<de|fr|es/>shop-by-country`. Ausgenommen: `?ofwl`/`?ofwlx` (Warteliste, läuft ohnehin auf
  `init`), `?wc-api`, `/order-received/`, `/order-pay/`, Rechtstexte (terms-of-service, refund-policy,
  shipping-policy, privacy-policy, legal-notice — bis der Anwalt sie zusammenlegt), `/robots.txt`; Admins mit
  `?of_alt=1`. Erst inaktiv angelegt (kein `code_error`), dann aktiviert; Code zeichengleich mit
  `docs/privat/shop-snippets/snippet-NEU-alte-kundenseiten-abschalten-24112026.php` (2 938 Zeichen).
  WP Super Cache danach geleert.
- **Gemessen, ausgeloggt, mit und ohne Währungs-Cookie:** `/`, `/de/`, `/fr/`, `/es/`, `/en/`, `/shop-by-country/`,
  `/de/shop-by-country/`, `/albania/`, `/de/albania/`, `/warenkorb/`, `/kasse/`, `/about-us/`, `/?s=hoodie` → alle 302
  in der richtigen Sprache. Erreichbar: Rechtstexte 200, `robots.txt` 200, `?ofwl=ungueltig` 410 (Seite „Link
  ungültig“ von Snippet 18), `?ofwlx=…` 200, `?wc-api=test` 400 (WooCommerce), `wp-login` 200,
  `onefam/v1/katalog` 200, `waitlist/count` 200, Store API `cart` 200, Kacheln und zahls-Symbole 200.
- **onefam.ch unverändert:** shop-by-country, Albanien, Argentinien (fr), Warenkorb, Kasse, Danke, Widerruf je 200,
  `/api/shop/warenkorb` 200; Albanien im Browser CHF 40.00 / 65.00 / 75.00, kein Fehlerbild, 7 Bilder geladen.
- Admin-Notausgang geprüft: angemeldet `shop.onefam.ch/de/?of_alt=1` zeigt die alte Startseite.
- **Rückgängig:** Snippet 118 deaktivieren, WP Super Cache leeren.
- **Noch offen (Plan, Schritt 5):** Router-Snippet 11 und die Seiten-Snippets sind weiter **aktiv**, liefern aber
  keine Kundenseite mehr aus — Abschalten erst nach Prüfung, welche ihrer Funktionen andere Snippets brauchen.
  Rechtstexte zusammenlegen → Anwalt. Stufe B (echter Kauf) weiter ungetestet — die alte Kasse ist jetzt kein
  Notnetz mehr.

## 🗂 24.11.2026: Alle Gesichter nach Land benannt (nur lokal, nichts am Shop)

Labi: „jede eps und jede svg und jede png und jede nft datei mit dem korrekten ländernamen …
suche im world wide web nach den länderflaggen … erfinde oder halluziniere nichts“.

**Ergebnis:** `~/Projekte/onefam-material/designs/gesichter-nach-land/` — 1 767 Kopien in sieben
Ordnern (eps 253, eps-mit-flagge 253, svg 253, png-freigestellt-gross 251, png-nft 252,
png-nft-mit-flagge 252, png-transparent 252), alle per md5 gegen das Original geprüft, dazu
`UEBERSICHT.csv` (Nummer → Land, je Format) und `LIESMICH.md`. Originale unverändert.

**Geprüft über fünf Quellen:** Flaggenkachel der EPS gegen 257 Web-Flaggen (flagcdn.com,
Kurdistan Wikimedia) · versteckte Ebene „Flag“ in jeder SVG gegen dieselben · Designernamen
der PNG · Reihenfolge im Designer-PDF (ISO-sortiert, **alle 252 Seiten stimmen**) ·
Sichtprüfung aller 253 auf neun Bögen. Formate über das Bild verknüpft, nicht über Nummern.

**Befunde:**
- 253 Motive = 252 Flaggen + Kurdistan. Thailand ist Kopie 220. **Russland und die Kleineren
  Amerikanischen Überseeinseln gibt es in keiner Quelle.** Labi erwartete 254.
- Kopie 99 = Heard und McDonaldinseln (australische Flagge, PDF S. 100). Kopie 74 =
  „Mayotte-FR“ beim Designer, im PDF aber auf dem Platz von **Saint-Martin** (S. 145) → so
  benannt, **Entscheidung offen für Labi**.
- SVG fehlten für Kurdistan und VAE, die SVG von Fidschi war falsch (dunkelblau, ohne Wappen) —
  alle drei aus der EPS neu erzeugt (PyMuPDF, reine Vektoren, in WebKit geprüft).
- Belize: Kachel der EPS-mit-Flagge ohne blaues Feld. Thailand und Südafrika: normale EPS mit
  Flaggenkachel unten rechts.
- Inhalt: Afghanistan = Taliban-Flagge, Syrien = alte Flagge, Kirgisistan = alte Sonne.
- Der ältere EPS-Satz auf der Platte (`EPS Vektordatei enu. PDF`) ist im Bild gleich (Abstand 0,0).
  Am 26.11.2026 nachgemessen und bestätigt (nur San Marino: falsche Flaggenkachel in der EPS ohne
  Flagge); der Ordner ist seither gelöscht, der Satz liegt in `Gesichter nach Land` (Platte und Mac).

**Russland nachgebaut (24.11.2026, von Labi freigegeben).** Vorher alles nach Russland durchsucht:
Platte (Motiv-Sätze, Übersichtsblatt `loco-motive.eps` mit 252 Gesichtern, 301 übrige Bilder angesehen,
10 Videos = 1 974 Einzelbilder), `onefam-material` + `~/Downloads` (2 621 Bilder nach Farbe), Git-Geschichte
aller Zweige, beide Vercel-Projekte, shop.onefam.ch (18 Produkte, 6 Kategorien, Mediathek) — **nirgends**.
Nicht geprüft: alter Shopify-Shop (Login). Gebaut aus den Wellen der Niederlande, Farben #FFFFFF/#0039A6/
#D52B1E mit den CMYK-Werten des Designers (Chile, Andorra), Hintergrund #071F4C nach seiner Regel
(Farbton = Flaggenblau), CMYK über Coated FOGRA39 rel. farbm. + Tiefenkomp. (trifft seine Werte auf 1,1 %).
Generator erst an den Niederlanden geprüft: EPS 0,016 · NFT 0,10 · transparent 0,06 · freigestellt 0,15
mittlere Abweichung von 255. Jetzt **254 Motive**. Details und Werkzeug: `gesichter-nach-land/LIESMICH.md`.

**Gebiete ohne eigene Landesflagge aussortiert (24.11.2026, Labi).** Aus der Kollektion genommen (Dateien in
`gesichter-nach-land/_aussortiert-ohne-eigene-flagge/`, nichts gelöscht): Bouvetinsel, Spitzbergen und Jan Mayen
(Flagge Norwegens), Saint-Martin (Trikolore, beim Designer „Mayotte-FR“), Heard und McDonaldinseln (Flagge
Australiens) → **250 Motive**. Webseite: `lib/shop/laender.ts` von 253 auf 250 Einträge (bouvet-island,
svalbard-and-jan-mayen, mayotte-fr — Letzteres stand als **zweites „Mayotte“** live auf der Wunschwand).
**Live seit 24.11.2026** (Commit `231fa13`, Labi: „du darfst pushen“). Vorher geprüft: tsc sauber, Lint nur die
6 bekannten Warnungen, Bau mit Schalter grün, Bau ohne Schalter → `/de/irgendwas` 404, Shop-Seiten 404, `/de/widerruf` 200.
Live gemessen in de/en/fr/es: bouvet/svalbard/mayotte-fr je 0 Treffer, „Alle 246 Länder anzeigen“ (250 − 4 verfügbare).
Offen, Labi entscheidet: zehn Motive sind offiziell ebenfalls ohne eigene Flagge, zeigen aber eine
inoffizielle Lokalflagge — Mayotte, Réunion, Guadeloupe, Französisch-Guayana, St. Barthélemy, St. Pierre und
Miquelon, Wallis und Futuna, Nordirland (Ulster Banner), Antarktis, Karibische Niederlande (nur Bonaire).
Der alte Shop (Snippet 11, GRID) führt die drei weiterhin.
**Nachtrag, Labi:** Die zehn mit inoffizieller Lokalflagge und die drei umstrittenen (Neukaledonien,
Weihnachtsinsel, Kokosinseln) **bleiben in der Kollektion**.

**Kokosinseln neu angelegt (24.11.2026, Labi: Variante A, Stick mit 2 Garnen).** Gleiche Designer-Flagge,
Palmenscheibe 2fach vergrössert in die Gesichtsmitte (vorher 83 % Grün auf Grün). Stickfassung 5,9 cm / 1,5 mm
verglichen: Farbflecken heute 23 · A 21 · B 25 · C 13 — gewählt A mit 2 Garnen (20 Flecken, kleinster 12,4 mm²),
Dateien in `onefam-material/stickerei-druck/stickfassung-5-9cm/Kokosinseln_5-9cm*`. Alle sieben Formate neu,
alte in `gesichter-nach-land/_vorher/Kokosinseln/`. **Kachel der Wunschwand ersetzt, live seit 24.11.2026** (Commit `ab7e09b`): eigene Kachel
`public/shop/kacheln/cocos-islands.webp` (176 px, WebP Q50, wie die Shop-Kacheln an `netherlands.webp` nachgemessen),
`EIGENE_KACHEL` in `components/shop/LaenderWand.tsx`. Live im Browser geprüft: Suche „Kokos“ → Zeile 104, Bild lädt
von onefam.ch (176 px). Der alte Shop zeigt unter `/onefam-assets/collections/` weiter das alte Bild.

**Russland auf der Wunschwand (24.11.2026, Labi „ja mach das“).** Live seit Commit `b9318eb`: Eintrag `russia` in
`lib/shop/laender.ts` (251 Einträge), Kachel `public/shop/kacheln/russia.webp` (aus `png-transparent/Russland.png`, Lanczos
176 px, WebP Q50) über `EIGENE_KACHEL`. Vor dem Push: Lint nur die 6 bekannten Warnungen, Bau ohne Schalter →
`/de/irgendwas` 404, Bau mit Schalter grün. Live gemessen: Kachel 200, `russia` in den Daten der Wand, Warteliste
`/waitlist/count?country=Russia` → `{"ok":true,"confirmed":0}`. Die Warteliste (Snippet 18) nimmt jedes Land an.
**Shop nachgezogen (Labi eingeloggt):** Snippet 42 „laender“ +`Russia` (de Russland, fr Russie, es Rusia),
227 352 → 227 438 Zeichen; Snippet 18 Artikel-Liste fr +`"Russia":"la "`, 29 914 → 29 929 Zeichen. Über REST mit
Nonce, vollständiges Objekt, `active: true`; danach beide aktiv, `code_error` leer, Länge aufs Zeichen, live
`/de/shop-by-country/` liefert `"Russia":{…"de":"Russland"…}` ohne PHP-Fehler. Vorher-Stände = `docs/privat/
shop-snippets/snippet-42.php` und `snippet-18.php` (vor dem Schreiben per SHA-256 als zeichengleich mit live geprüft),
neue Stände `…-24112026-mit-russland.php` (ebenfalls gegen live geprüft). Snippet 11 (alte Wand, LA-Liste) nicht
angefasst — dort gibt es Russland ohnehin nicht.

## 🖼 22.11.2026: Probe Albanien — Modellbilder auf dunklem Grund (nur lokal)

Labi nach den Vorbildern von awwwards: „ja, mach so wie vorgeschlagen“ und zur Probe für ein Land
„ja bitte“. Betrifft die Befunde 6 bis 9 der Durchsicht vom 21.11. (weisse Bildflächen, vier Bildstile).
**Am Shop, am Repo-Code und am Bau ist nichts geändert** — es ist eine Vorschau.

**Was gemacht ist.** Zwölf Albanien-Bilder (alle sieben schwarzen Hoodie-Ansichten, Hoodie Red Mann
frontal, Sweater und Shirt je Frau frontal und freihängend) stehen auf einem dunklen, warmen Grund.
Es wurde **nichts neu erzeugt**: Higgsfield liefert nur eine grobe Freistellung (1649 × 2048), die
Kante wird aus dem 4k-Original gerechnet, Figur, Stoff, Druck und Gesicht bleiben Originalpixel.

**Wo es liegt.** `~/Projekte/onefam-material/mockups/albanien-dunkler-grund-probe-21112026/` —
Skripte, Originale, Freistellungen, Ergebnisse in zwei Tönen, Prüfbögen, `LIESMICH.md`.

**Messwerte (22.11.2026).**

- Abweichung in der sicheren Figur: **0,0** in allen zwölf Bildern.
- Rechenzeit: rund 50 s je 4k-Bild (zuerst über 180 s; grosse Reichweiten werden verkleinert
  gerechnet, Unterschied 417 von 17,1 Mio. Pixeln).
- Helle, farbarme Pixel an der Kante nach dem letzten Lauf: 0 bis 80 je Bild; nachgesehen — es
  sind Jeansnähte und Glanz im Haar aus dem Original.
- Geöffnete Stellen innerhalb der Figur (tiefer als 30 px): alle einzeln angesehen — Lücke zwischen
  Daumen und Zeigefinger (bis 1549 Pixel), Schritt der Jeans, Lücken im Haar. Kein Loch in Auge,
  Zahn, Stoff oder Druck.
- Alle neun Gesichter bei 100 % angesehen, kritische Stellen (Ohr, Schläfe, Daumen, Haarrand) bei
  vierfacher Vergrösserung.
- **Kosten: 1 Credit je Freistellung**, zwölf Buchungen im Protokoll von Higgsfield. ⚠️ Zuerst hatte
  ich 9 Credits gemeldet — aus dem Guthaben-Unterschied gerechnet, in dem Ausgaben anderer Sitzungen
  steckten. Ein Land hat 196 Bilder (63 Hoodie, 70 Sweater, 63 Shirt).

**Die Fehlversuche, die das Verfahren bestimmt haben** (alle im Kopf von `probe_setzen.py` und an
der jeweiligen Stelle begründet):

1. Deckkraft der Freistellung direkt benutzt → heller Saum um Haar und Stoff.
2. Regel nur neben schwarzem Haar → weisse Splitter am braunen Haar, weisses Dreieck am Daumen.
3. Alter Grund als EINE Farbe → im roten Bild blieb die Lücke am Daumen zu. Der Grund misst dort
   links (238, 238, 238), rechts (203, 194, 196); verglichen wird jetzt mit der Helligkeitsspanne
   der Bildzeile.
4. Bildrand als Kante behandelt → Löcher in den untersten sieben Zeilen der Jeans.
5. Mischung auch gegen Hautfarbe gerechnet → Kerbe am Ohrläppchen (5 × 8 Pixel) und an der Schläfe
   (4 × 20). Haut ist jetzt ausgenommen (Rot minus Blau ab 34; Haar-Grund-Mischungen liegen bei
   höchstens 26).

**Grenzen — vor dem Ausrollen klären.**

- **White und Heather Grey gehen so nicht** (Figur und alter Grund sind fast gleich hell).
- **Blondes Haar und dunkle Haut sind nicht geprüft** — an einem Land mit solchen Modellen testen.
- Am braunen Haar bleibt bei 100 % stellenweise eine sehr feine helle Strichelung. In Shop-Grösse
  (825 px breit) nicht sichtbar. Eine schärfere Regel griff jedes Mal Haut im Gesicht an.
- Ein Versuch, die grobe Freistellung ohne Higgsfield zu rechnen, passte bei einem von drei Bildern
  und ist nicht fertig — bei 1 Credit je Bild auch nicht nötig.

**Offen — Labi entscheidet.** Ton `#3A322C` oder der hellere `#453C35`; ob alle Länder so gemacht
werden; was mit White und Heather Grey geschieht. Danach erst: Bilder in den Shop laden (das ändert
auch shop.onefam.ch) und die hellen Kachelflächen `bg-[#F1F1F1]` in den Shop-Bausteinen anpassen.

### Nachtrag am selben Tag: schwebende Fassung

Labi zum Probesatz: „war ein guter Vorschlag“ — und weiter: kein Kasten mit harter Kante, sondern
ein Übergang, „als ob die Objekte in der Webseite schweben“, bei den Models ebenso. Getestet an
allen zwölf Albanien-Bildern (aus den fertigen Bildern und der Deckkraft gerechnet, Sekunden je Bild).

- **Fassung „Seite“** (Port 3005): Der Grund ist die reine Seitenfarbe `#0A0A0A`. Freihängende
  Stücke stehen ohne jede Fläche auf der Seite; Models laufen unten ab 86 % der Bildhöhe weich aus,
  also unterhalb des Saums. Bildkante im JPEG gemessen: exakt (10, 10, 10).
- **Fassung „Oval“** (Port 3006): dazu ein leises ovales Lichtfeld (Ton `#241F1C`) hinter der Figur.
  Der Ton muss dunkler sein als der dunkelste Stoff (Black misst Helligkeit rund 40), sonst kreuzt
  das Feld den Stoffton und die Kontur verschwindet dort.
- **Verworfen:** Lichthof nach Abstand zur Figur — breiter als der Platz bis zum Bildrand, man sieht
  wieder einen Kasten mit unscharfer Kante.
- **Kachelfläche:** `bg-[#F1F1F1]` blitzt an den abgerundeten Ecken durch und verrät den Kasten. Die
  Vorschau tauscht sie gegen `bg-bg`; im echten Einbau ist das eine Änderung in `ProduktAnsicht`,
  `KategorieKacheln`, `LaenderWand` und der Länderseite.
- Angesehen: Albanien-Seite, Hoodie-Produktseite (Hauptbild, Model, Vorschauleiste), Übersicht,
  dazu die Albanien-Seite bei 500 px Breite. Kanten bei 100 % auf reinem Schwarz geprüft.

**Entschieden (Labi, 22.11.2026):** Die schwebende Fassung „passt perfekt“, so wird es weitergeführt —
**in diesem Bereich aber erst einmal Stopp.** Er hat keine der beiden Fassungen beim Namen genannt;
ich gehe von der empfohlenen Fassung „Seite“ (Port 3005) aus und frage beim Wiederaufnehmen nach.
Dann stehen an: die übrigen Farben von Albanien, die Lieferung mit durchsichtigem Hintergrund,
ein Weg für White und Heather Grey, danach die anderen Länder.

**Zu beachten vor dem Einbau.** (1) `CLAUDE.md` führt „dekorative Verläufe, Glow“ als nicht erwünscht —
die Fassung „Seite“ kommt ohne aus, die Fassung „Oval“ ist ein Lichtschein. (2) Eine eingebrannte
Seitenfarbe passt nur auf schwarze Seiten; dieselben Bilder stehen auch in shop.onefam.ch und in den
Bestellmails. Bilder mit durchsichtigem Hintergrund (WebP) schweben auf jeder Fläche — das ist für
den Einbau zu entscheiden. (3) Schwarzer Stoff auf schwarzer Seite hat wenig Kontrast; auf dem Handy
im Hellen ansehen, bevor alle Länder so gemacht werden.

**Vorschau starten** (steht auch in `LIESMICH.md`): lokalen Bau auf Port 3001 starten, dann
`python3 -I vorschau/vorschau_proxy.py web 3003` → `http://localhost:3003/de/albania`,
`/de/produkt/albania-hoodie`, `/de/shop-by-country`. Port 3004 mit `web_453C35` zeigt den helleren Ton,
Port 3005 und 3006 die schwebenden Fassungen (Aufrufe in `LIESMICH.md`).

## 🖼 22.11.2026, nachts: Albanien in Schwarz freistehend eingebaut — live seit 22:37

Labi nach dem Livegang: Auf der Albanien-Seite stehen „noch immer die alten Mockups mit weissem
Hintergrund“ — die schwebende Fassung war nur Vorschau und nie eingebaut.

- **Eingebaut:** 22 freistehende Bilder (WebP mit Durchsichtigkeit) in `public/shop/schwebend/`,
  Zuordnung über den Dateinamen in `lib/shop/schwebebilder.ts`; getauscht wird in
  `lib/shop/katalog.ts` (Galerie, Kachel, Einstieg) und `lib/shop/storeApi.ts` (Warenkorb). Die
  Bildflächen der Shop-Bausteine stehen jetzt in Seitenfarbe statt `#F1F1F1`.
- **Abgedeckt:** Albanien-Länderseite ganz (vier Bilder); Hoodie, Sweater und Shirt je alle sieben
  Ansichten in Schwarz; Hoodie Red nur Mann von vorn. **Nicht abgedeckt:** alle anderen Farben
  (rund 175 Bilder) — wer dort eine andere Farbe wählt, sieht weiter das Shop-Bild mit hellem
  Grund —, die drei anderen Länder, die Logo-Linien.
- **Fehler unterwegs, behoben:** weisser Saum am nackten Arm des Mannes im Shirt (weiche Hautkante,
  Armhaare) — neue Regel (f) im Skript, gemessen: helle Pixel im Ausschnitt 1505 → 222, bei 100 %
  nicht mehr sichtbar. Zehn neue Freistellungen in Higgsfield (10 Credits laut Preis je Stück,
  Protokoll nicht erneut abgerufen).
- **Geprüft:** `tsc`, Lint, Bau sauber; lokal Länderseite (vier Bilder geladen), drei Produktseiten
  (je 0 Shop-Bilder in Schwarz übrig), Warenkorb-Vorschaubild freistehend; alle Gesichter bei 100 %.
- **Gepusht auf Labis „ja pusch“ (`e05d08d`), live gemessen 22:37:** Länderseite zeigt vier
  freistehende Bilder; Hoodie 16, Sweater 14, Shirt 14 freistehende Adressen und je 0 Shop-Bilder in
  Schwarz übrig; alle 44 Bilddateien 200; `/de`, Übersicht, Albanien, Afghanistan, Produktseite,
  Warenkorb, Kasse 200, `/de/irgendwas` 404.
- **Offen — Labi entscheidet:** übrige Farben, Weiss/Heather Grey, andere Länder; wo die Dateien
  bei allen Ländern liegen sollen (22 Bilder = 2,1 MB im Repo). Einzelheiten:
  `~/Projekte/onefam-material/mockups/albanien-dunkler-grund-probe-21112026/LIESMICH.md`.

## 🟢 22.11.2026, spät: Shop auf onefam.ch eingeschaltet

Labi: „geh auch nach vercel und mach das mit vercel ich erlaube es dir“ und „ich will die webseite
auf vordermann bringen und zum aktuellsten stand“; das Thema Shirt-King (Stufe B) „klären wir wann
anders“.

- **Vercel:** Variable `NEXT_PUBLIC_SHOP_AUF_ONEFAM` = `1` für Production angelegt (Typ Config), im
  Dashboard in Chrome — der Zugang über die Schnittstelle darf das nicht (403). Den 2FA-Hinweis von
  Vercel habe ich mit „Remind Me in 1 Day“ weggeklickt, nichts eingerichtet.
- **Vorher geprüft:** Euro, Französisch, Lieferung nach Deutschland und Frankreich bis ins
  Zahlungsfenster (`docs/testkauf-kasse-onefam.md`, neues Werkzeug `tools/kasse-probe.mjs`). Die drei
  Testbestellungen 8246, 8247, 8248 sind storniert.
- **Der Shop-Teil braucht auf Vercel keine weitere Variable** (nachgesehen: nur der Schalter).
- **Live gemessen nach dem Deploy (21:58, Commit `1b35e5e`):** 24 Adressen 200 — Start in vier
  Sprachen, Übersicht in vier Sprachen, vier Länder, zwei Logo-Linien, vier Produktseiten,
  Warenkorb, Kasse, Danke, Widerruf, Warteliste, AGB; `/de/irgendwas` und ein unbekanntes Produkt
  404. „Shop“ in der Kopfzeile führt auf `/de/shop-by-country`; Fusszeile mit Versand und Rückgabe;
  alle vier Zeichen-Bilder da; `/api/shop/warenkorb` 200.
- **Kasse auf der echten Adresse geprüft** (`tools/kasse-probe.mjs --basis https://onefam.ch`,
  Schweizer Gerät, Lieferung Schweiz): CHF 75.00 + 18.00 = 93.00, Zahlungsfenster 93.00 CHF,
  Bestellung 8249 mit Variante 2750 und Herkunft `onefam.ch`, Rückkehr nach Abbruch auf
  `https://onefam.ch/de/warenkorb` mit Hinweis. 8249 storniert.
- **Mit dem Wissen live gegangen:** Stufe B (echte Zahlung, Druck bei Shirt-King mit
  Varianten-Nummer) ist ungetestet; Zahlungsfenster bei französischen Bestellungen deutsch; alte
  Bilder im hellen Kasten auf Länder- und Produktseiten; der alte Shop läuft daneben weiter, ohne
  Umleitungen; Shop-Seiten auf onefam.ch stehen noch auf `noindex`; `localhost` steht noch in der
  Rückkehr-Liste von Snippet 114.

## 🧾 22.11.2026, 21:42: Testkauf Stufe A durchgeführt — bis ins Zahlungsfenster, dann abgebrochen

Labi fragte, warum der Shop auf onefam.ch noch der alte ist (der Schalter in Vercel ist nicht gesetzt),
und dann: „Stufe a kannst du doch selber machen los bitte“. Ergebnis mit allen Messwerten in
`docs/testkauf-kasse-onefam.md`. Kurz: Zahlungsfenster von zahls.ch öffnet sich auf Deutsch mit
93.00 CHF; Bestellung 8246 liegt als „Zahlung ausstehend“ im Shop, mit Farbe, Grösse und echter
Varianten-Nummer (2750); der Abbruch führt zurück in den Warenkorb mit Hinweis. **Offen:** Bestellung
8246 auf „Storniert“ setzen (oder prüfen, ob WooCommerce es nach 60 Minuten selbst getan hat).
**Weiter ungetestet:** Stufe B mit echter Zahlung (macht Labi) — erst sie zeigt, ob PodOS mit der
Varianten-Nummer richtig druckt —, dazu Euro, Französisch, Lieferung nach Deutschland.

## 🚀 22.11.2026, 21:29: gepusht und live geprüft (`f108165..6e06bba`, 26 Commits)

Labi: „und dann committen und pushen was wir alles neu gemacht haben an der webseite“.
Alles, was unten für den 21. und 22.11. als „lokal, nicht gepusht“ steht, ist damit auf `main`.

- **Vor dem Push:** Bau ohne Schalter (`NEXT_PUBLIC_SHOP_AUF_ONEFAM=0`), gemessen: Länderseite,
  Übersicht, Produktseite, Warenkorb, Kasse, Danke und `/de/irgendwas` 404; `/api/shop/warenkorb`
  404, `/api/shop/kasse` per POST 404; `/`, `/de`, `/fr`, `/es`, Warteliste, Rechtstexte, Widerruf
  200; 0 Fehler im Protokoll. Ungepushte Änderungen auf Heikles durchsucht, nichts gefunden;
  keine Datei aus `docs/privat/` verfolgt.
- **Live gemessen (onefam.ch):** das neue Bild `/shop/zeichen/albania.webp` 200 mit 140 978 Bytes
  (21:28:57 noch 404, 21:29:23 da); `/`, `/de`, `/fr`, `/es`, `/de/widerruf`, `/de/join`, `/de/agb`
  200; `/de/kasse`, `/de/albania`, `/de/shop-by-country`, `/de/produkt/albania-hoodie`,
  `/de/warenkorb`, `/de/irgendwas` 404.
- **Was Besucher davon heute sehen:** nur Kopf- und Fusszeile — Menüknopf und Links mit grösserer
  Tippfläche. Die Shop-Seiten bleiben gesperrt, bis in Vercel `NEXT_PUBLIC_SHOP_AUF_ONEFAM=1`
  gesetzt wird (macht Labi); erst dann erscheinen auch „Versand“ und „Rückgabe“ in der Fusszeile.

## 🧵 22.11.2026: Albanien-Kachel zeigt den Stick

Labi: Stick-Kachel für „Jetzt verfügbar“ einbauen, „san marino musst du noch nicht machen nur
albanien“ — „und dann committen und pushen was wir alles neu gemacht haben an der webseite“.

- `public/shop/zeichen/albania.webp` ist jetzt das Nahfoto des Sticks auf schwarzem Fleece (Quelle
  `~/Projekte/onefam-material/mockups/zeichen-stick/albania.webp`, 800 × 1000, 137 KB, unverändert
  übernommen). Begründung und Ausnahme vom Werkzeug: `lib/shop/zeichenbilder.ts`.
- Angesehen auf `/de/shop-by-country#jetzt` bei 1440 px: Zeichen gleich gross und an derselben
  Stelle wie bei Afghanistan, Andorra, Argentinien; ovaler Rand ohne Kante (Deckkraft am Bildrand 0).
  **Unterschied, der bleibt:** Der Stoff der Stick-Kachel ist ein tiefes, warmes Schwarz mit Relief,
  die drei Druck-Kacheln sind kühler und heller und zeigen Kordeln. Einheitlich wird die Reihe
  erst, wenn die anderen Länder dieselbe Art Bild bekommen.
- San Marino: Datei liegt bereit, nicht eingebaut (noch kein Land im Shop).

## ✅ 22.11.2026: Länderseite am Handy zum Wischen, Linie heisst „Logo Black“ (lokal, nicht gepusht)

Labi zu den zwei offenen Entscheiden: „ok wir machen so wie du es vorschlägst“.

- **Farbnamen bleiben englisch** („Black“, „Red“ …). Sie kommen aus WooCommerce und stehen so auch
  in der Bestellmail; nur auf der Seite übersetzt, sagten Warenkorb und Mail Verschiedenes.
  Befund 11 ist damit bewusst so entschieden, nicht offen.
- **Die Linie heisst in allen vier Sprachen „Logo Black“** wie ihre Produkte („Logo Black Hoodie“).
  Vorher „Schwarzes Logo“ / „Black Logo“ / „Logo noir“ / „Logo negro“ (`shop_kategorien.logo-black.name`).
- **Länderseite am Telefon:** Unter 640 px stehen die drei Teile nebeneinander zum Wischen
  (`components/shop/KategorieKacheln.tsx`), jede Karte 78 % breit, die nächste schaut herein.
  Gemessen bei 500 px Breite: Karte 353 × 539, Reihe 543 px hoch statt drei Karten untereinander;
  die Reihe rastet ein (zweite Karte bei 16 px, dritte ganz sichtbar); kein seitlicher Überlauf der
  Seite. Ab 640 px das Raster wie bisher (bei 1440 px drei Spalten je 432 px). Gilt auch für die
  beiden Logo-Linien — sie benutzen denselben Baustein.

## ✅ 22.11.2026: Bedienung am Handy, leerer Warenkorb, Fusszeile (lokal, nicht gepusht)

Labi: „ja“ auf den nächsten Block der Befundliste (Tippflächen, Kasse, Befunde 12 und 13).

**Tippflächen — gemessen bei 606 px Fensterbreite (unter der Schwelle `sm`), vorher → nachher:**

| Stelle | vorher | nachher |
|---|---|---|
| Menüknopf, Schliessen | 26 × 26 | 44 × 44 |
| Warenkorb im Kopf | 40 × 40 | 44 × 44 |
| Wortmarke im Kopf | 96 × 20 | 96 × 44 |
| Produktseite: Land über dem Titel, „zzgl. Versand“, „Grössentabelle“, „Zum Warenkorb“ | 15 bis 36 hoch | ab 44 hoch |
| Länderseite: Klappe „Versand und Rückgabe“ | 24 bis 28 hoch | 56 hoch |
| Warenkorb: Mengenwahl | 53 × 30 | 72 × 44 |
| Warenkorb: „Entfernen“ | 59 × 20 | 67 × 44 |
| Warenkorb: Versandland | 38 hoch | 48 hoch |
| Kasse: Eingabefelder | 42 hoch | 48 hoch |
| Kasse: Kästchen „gleiche Adresse“ | 16 × 16 | 20 × 20, Zeile 44 hoch |
| Kasse: Rechtslinks unten | 15 hoch | 44 hoch |
| Fusszeile: Links | 19 hoch | 40 hoch |
| Fusszeile: Instagram, TikTok, Facebook | 20 × 20 | 44 × 44 |
| Fusszeile: „Shop“ unten | 559 × 16 | 27 × 44 |

Die Abstände stehen jetzt IN den Zeilen statt um sie herum; sichtbar verschoben hat sich fast nichts.
Kontrolle danach: Kasse, Warenkorb, Länderseite und Produktseite ohne Bedienelement unter 44 px Höhe
(Links im Fliesstext ausgenommen); kein seitlicher Überlauf.

**Kasse am Handy:** Vorname und Nachname sowie PLZ und Ort stehen auch am Telefon nebeneinander.
Lieferadresse 800 → 684 px, Bestellknopf 1906 → 1797 px (Seite 2846 → 2823). **Die Bestellübersicht
bleibt direkt über dem Bestellknopf** — das verlangt die Knopflösung (§ 312j BGB: Angaben unmittelbar
vor der Bestellung); sie nach oben zu ziehen wäre kürzer, aber falsch.

**Leerer Warenkorb (Befund 13):** statt Satz und Textlink jetzt der Satz in Serifen, darunter
„Finde das Land, das sich wie Zuhause anfühlt.“ und der Knopf „Nach Land shoppen“ im Markenverlauf.
Keine neuen Texte, beide stammen aus der Übersicht.

**Fusszeile (Befund 12):** Unter „Rechtliches“ stehen „Versand“ und „Rückgabe und Widerruf“, sobald
der Shop auf onefam.ch läuft. Sie führen auf die Seiten des Shops (`/shipping-policy/`,
`/refund-policy/`, vier Sprachen, alle acht Adressen mit 200 gemessen) und öffnen in neuem Fenster.

**Geprüft:** `tsc` sauber, Lint ohne Fehler, Bau ohne Fehler; Bildschirm 1440 px und schmal 606 px
angesehen. Zum Messen lag ein Hoodie im Warenkorb (kein Kauf) und ist wieder entfernt.
**Nicht geprüft:** echte Telefonbreite unter 500 px, Safari.

**Offen aus der Befundliste:** 11 (Farbnamen „Black“, „Red“ und Produktnamen „Logo Black Hoodie“ sind
englisch — die Namen kommen aus WooCommerce und stehen so auch in der Bestellmail; Labi entscheidet),
10 zum Teil (Erzählung auf der Länderseite), 6 bis 9 (Bilder, angehalten). Dazu neu: Die Länderseite
ist am Handy weiter lang, weil die drei Teile untereinander stehen — nebeneinander zum Wischen oder
zwei Spalten wäre kürzer, ist aber eine Gestaltungsfrage.

## ✅ 22.11.2026: Übersicht „Nach Land shoppen“ umgebaut (lokal, nicht gepusht)

Labi nach den Vorbildern: „ja oval so wie du es vorschlägst, mach punkt 2 und 3 gleich mit“.

**Was geändert ist** (`components/shop/LaenderWand.tsx`, `app/[locale]/shop-by-country/page.tsx`):
1. **Zeichen gross statt ganzem Hoodie** unter „Jetzt verfügbar“. Bilder in `public/shop/zeichen/`
   (WebP mit Durchsichtigkeit, 800 × 1000, 80–99 KB), Liste in `lib/shop/zeichenbilder.ts`,
   Werkzeug `tools/zeichen-ausschnitt.py`. Ein neues Land: `docs/RUNBOOK-laenderlauf.md`, Abschnitt 8a.
2. **Drei ruhige Zeilen** unter jeder Karte, auch bei den Signature-Linien: Land und Preis · die
   Teile · Farben und „Ansehen →“. Zwei neue Texte in vier Sprachen (`shop_laender.ansehen`,
   `shop_laender.farben_bis`).
3. **Wunschwand als nummerierte Namensliste** (eine, zwei oder drei Spalten) statt Kästchen. Das
   Wort „Mitentscheiden“ erscheint beim Darüberfahren; die Nummer ist der Platz in der ganzen Liste
   und bleibt beim Suchen gleich. Das Fenster der Warteliste ist unverändert.

**Gemessen am lokalen Bau (22.11.2026):**
- `tsc` sauber, Lint ohne neue Meldung, Bau ohne Fehler; `/shop-by-country` in vier Sprachen 200.
- Bildschirm 1440 px: erstes Kartenbild ab 407 px wie vorher, Bild 321 × 402, Seite 3027 px.
- Schmal (500 px, kleiner lässt Chrome das Fenster nicht): Karte 217 × 405, zwei Spalten, kein
  Überlauf; Listenzeile 453 × 56, 24 Zeilen = 1369 px; Seite 4624 px.
- Texte je Sprache im HTML: „Ansehen“ / „View“ / „Voir“ / „Ver“, „bis 10 Farben“ / „up to 10
  colours“ / „jusqu’à 10 couleurs“ / „hasta 10 colores“.
- Suche „schw“ → Schweden (187) und Schweiz (188); Klick auf eine Zeile öffnet das Fenster der
  Warteliste (nicht abgeschickt).
- Fehler unterwegs: Das Wort „Mitentscheiden“ belegte unsichtbar rund 130 px, „Amerikanische
  Jungferninseln“ wurde abgeschnitten → das Wort liegt jetzt über der Zeile, Namen brechen um.

**Nicht geprüft:** echte Telefonbreite unter 500 px, Safari. **Vor einem Push** den Bau ohne
Schalter prüfen (`NEXT_PUBLIC_SHOP_AUF_ONEFAM=0 npm run build`, `/de/irgendwas` → 404).
**Offen:** der Abschnitt „Signature“ zeigt weiter vier Bildstile im hellen Kasten — gehört zur
angehaltenen Bildarbeit.

## 🧭 22.11.2026: Übersicht „Nach Land shoppen“ — Vorbilder und Vorschau (nichts am Code geändert)

Labi: „ja, starte mit der übersicht“. Befund 4 der Durchsicht: vier fast gleiche schwarze Hoodies,
das Zeichen zu klein, um die Länder zu unterscheiden. Nach Labis Regel zuerst Vorbilder von
awwwards gesucht und ihm geöffnet; der Umbau selbst wartet auf sein Ja.

**Vorbilder** (aus den Listen Fashion und E-Commerce, rund 20 Seiten angesehen):
- **Unimatic** (`unimaticwatches.com/collections/watches`) — dieselbe Aufgabe: viele fast gleiche
  schwarze Stücke. Oben eine Reihe Umrisszeichnungen als Einstieg („Modello 1 — 21 Products“), im
  Raster wechseln Stück und getragenes Stück, darunter drei ruhige Zeilen mit feinen Linien.
- **Thebe Magugu** (`thebemagugu.com/pages/collections`) — jede Kollektion ist ein eigenes Ding mit
  eigener Farbe (Buchrücken im Regal), nicht ein Kleidungsstück. Übertragen: das Zeichen ist der Held.
- **Offform** (`offform.net/#talents`) — schwarze Seite, nummerierte Namensliste, das Bild erscheint
  erst beim Darüberfahren. Übertragen: die Wunschwand mit rund 190 Ländern als ruhige Liste.
Angesehen und verworfen: Atticus Finch (gewöhnliches helles Raster), Palace (laut), Heirest, Becore,
Deadly Ponies, Infinity Socks, Enigma.

**Vorschau** (`~/Projekte/onefam-material/mockups/uebersicht-zeichen-22112026/`, Ports 3008 und 3007):
In „Jetzt verfügbar“ steht statt des ganzen Hoodies das Zeichen gross, so wie es auf dem Stoff sitzt.
Es ist ein fester Ausschnitt (1500 × 1875 im 4k-Bild) — nachgesehen an Afghanistan, Albanien, Andorra
und Argentinien: der Druck sitzt überall an derselben Stelle. Nichts neu erzeugt, keine Credits; der
Ausschnitt ist randvoll Stoff, also ohne hellen Kasten. Zwei Ausläufe: oval (3008) und weiches
Rechteck (3007). Dateigrösse je Bild rund 200 KB als JPEG.

**Vorschlag an Labi, offen:** (1) Zeichen-Kacheln so einbauen, (2) Bildunterschrift in drei ruhigen
Zeilen wie bei Unimatic, (3) Wunschwand als Namensliste wie bei Offform. „Signature“ bleibt, bis die
Bildarbeit weitergeht. Für den Einbau braucht jedes Land eine Ausschnitt-Datei (Skript, Sekunden).

## 🧪 20.11.2026: Probeaufbau Produktseite und Warenkorb auf onefam.ch (nur lokal)

Labi: „halt stop. onefam.ch soll ja die hauptseite sein und der shop muss nach onefam.ch“ →
auch Warenkorb und Kasse auf onefam.ch; „ja, beginne mit dem Probeaufbau“. Gebaut und lokal
geprüft: Albanien-Hoodie in vier Sprachen, Warenkorb mit Versandland, Kasse noch abgeschaltet.
**Im Shop neu: Snippet 114** (Katalog-Endpunkt `onefam/v1/katalog/<slug>` und Kopfzeile
`X-OneFam-Waehrung` für die Store API) — an den heutigen Shop-Seiten ändert es nichts
(nachgemessen: /de/ 200, Store API ohne Kopfzeile wie vorher). Alle Messwerte und die offenen
Punkte stehen in `docs/plan-zusammenfuehrung-onefam.md` unter „Stand Probeaufbau“.
Bei den Tests sind im Shop einige leere bzw. einzelne Gast-Warenkörbe entstanden; WooCommerce
räumt sie nach 48 Stunden selbst ab. **Nichts gepusht.**

**Labi hat den Probeaufbau angesehen (20.11.2026):** „fürs erste so ok, wir können sie vom Design ja im Anschluss noch anpassen“. Design-Feinschliff kommt nach dem Katalog (Plan Schritt 1).

**Nachgezogen am selben Abend:** Texte in EN/FR/ES, Lieferzeit, Lieferländer und Galerie der
Logo-Produkte — alle 18 Produkte in vier Sprachen lokal gebaut und geprüft (72 Seiten, 0
Abweichungen). Im Shop geändert: Snippet 114 (neu gefasst), Snippet 102 und 71 (je eine Funktion
herausgezogen, Ausgabe unverändert, nachgemessen). Versandregel geklärt (Pauschale je Land in
CHF, in EUR umgerechnet). Einzelheiten und Messwerte: Plan, Abschnitt „Stand Probeaufbau“.

**Suche über den ganzen Mac (Labis Auftrag, 20.11.2026):** Fundliste mit Pfaden nur lokal in
`docs/privat/fundstellen-onefam-auf-dem-mac-20112026.md`. Für den Shop-Bau wichtig:
(1) Rohteile wechseln laut Entscheid vom 20.10. auf Sparker 2.0 (Shirt) und Slammer 2.0 (Hoodie,
nur bis 3XL) — Grössentabellen und Materialtexte der Snippets 61/62/68 beschreiben noch Creator
und Cruiser. (2) Die Länderlinie soll in den Siebdruck, Albanien als Vorbestellung nur in Black —
die heutigen PodOS-Länderprodukte mit bis zu zehn Farben sind also ein Übergangsstand.
(3) Gültig ist die Versandtabelle vom 01.08. (7/12/16/18/26 CHF), die vom 23.07. ist überholt;
Portugal liegt wegen des Shirt-King-Tarifs absichtlich in „Nordeuropa“.
(4) Auftragsverarbeitungsverträge fehlen noch für zahls.ch, PodOS/Shirt-King und Vercel.
(5) Ein PodOS-Abgleich vergibt neue Varianten-IDs — onefam.ch holt sie deshalb immer frisch.

**Länderseiten gebaut (Labi: „bau die länderseiten für die heutigen produkte“):** vier Länder und
zwei Logo-Linien in vier Sprachen, lokal, 24 Seiten geprüft. Einzelheiten im Plan.

**Design-Vorschlag „OneFam – Premium One-Page: Albanien“** (Claude-Design, per Einladung vom
13.11.2026 im Google-Postfach): gelesen, nichts geändert. Urteil: Farben, Überschriftenschrift
und Ton passen zur Hauptseite; fünf Abweichungen von den Designregeln (dritte Schrift DM Sans,
dekorative Farbschimmer, Markenverlauf auf jedem Kaufknopf, mitlaufende Kaufleiste, schwere
Schatten und Creme-Bildbühne). Ausführlich nur lokal in
`docs/privat/design-vorschlag-albanien-one-page-20112026.md`.

**21.11.2026 — Entscheid und Umbau:** Labi will die Länderseite nach dem Entwurf, soweit sie zur
Landing Page passt und beim Verkaufen hilft, und den Kaufknopf mit Markenverlauf. Umgebaut für
alle sechs Linien in vier Sprachen, nur mit vorhandenen Texten; lokal, nicht gepusht. Was
übernommen ist und was mit welchem Grund nicht, steht im Plan („Länderseite nach dem Entwurf“)
und im Kopf von `app/[locale]/[kategorie]/page.tsx`.

**21.11.2026 — „Nach Land shoppen“ und Navigation:** Übersicht mit Suche, den kaufbaren Ländern
und Linien und der Wunschwand (253 Länder, Warteliste weiter über Snippet 18) gebaut, in vier
Sprachen geprüft. „Shop“ in der Navigation führt nur mit `NEXT_PUBLIC_SHOP_AUF_ONEFAM=1` auf
onefam.ch (lokal gesetzt); live bleibt es bei shop.onefam.ch, bis die Kasse steht. Ein echter
Wartelisten-Eintrag ist nicht getestet — das macht Labi. Einzelheiten im Plan.

**21.11.2026 — Kasse auf onefam.ch:** gebaut (Adressformular, Bestellübersicht, Weiterleitung zu
zahls.ch, Danke-Seite, Rückkehr nach Abbruch) und bis vor die Bestellung geprüft. **Offen ist
Labis Testkauf** — erst er zeigt, ob Bestellung, Zahlungsfenster, Rückkehr und PodOS stimmen:
`docs/testkauf-kasse-onefam.md`. Bis dahin bleibt der Schalter für die Navigation auf der
Live-Seite aus.

**21.11.2026 — Rechtsprüfung der Kasse** (Labi: an den Gesetzbüchern der betroffenen Länder
prüfen, Links setzen, Zahlart-Hinweis gegenlesen). Am Wortlaut geprüft und umgesetzt:
Bestellknopf in der Formel des jeweiligen Gesetzes (fr „Commande avec obligation de paiement“,
es „Pedido con obligación de pago“, en „Order with obligation to pay“ — die WooCommerce-Texte
genügten nicht), Datenschutz als Information statt „Zustimmung“, Rückgaberegel und alle fünf
Rechtstexte vor dem Knopf verlinkt, Lieferländer und Zahlmittel im Warenkorb, Hinweis auf
Einfuhrabgaben bei CH/LI/GB/NO, Zahlart-Hinweis sprachlich angeglichen.
**Offene Rechtspunkte** (Entscheide von Labi, teils abhängig von der Registrierung in Konstanz):
nur lokal in `docs/privat/rechtspruefung-kasse-21112026.md`, Abschnitt B — das Repo ist öffentlich.
Dort stehen auch Quellen, Wortlaute und Prüftiefe.

**21.11.2026, Fortsetzung — Labi: „mach 1, 2 und 3“.**

**Punkt 2 — Grossbritannien und Norwegen werden nicht mehr beliefert (live).**
- WooCommerce: Verkaufsländer 21 → **19** (ohne GB, NO); Versandzone 3 „Schweiz & UK“ → „Schweiz“
  (nur CH), Zone 6 „Nordeuropa“ → FI, PT. Geschrieben über `wc/v3` im eingeloggten wp-admin.
- **Snippet 11 (Router)** 2 567 702 → **2 554 195** Zeichen (Prüfsumme 267790041, nach dem Speichern
  neu geladen und gemessen): 22 Ersetzungen, 0 Abweichungen von der erwarteten Trefferzahl — drei
  FAQ-Antworten in vier Sprachen (Versandkosten, „Wohin liefert ihr“ jetzt „19 Länder“,
  Lieferzeit/Zoll) und zwei Zeilen der Versandtabelle. Übrig bleiben nur die Ländernamen der
  Länderwand und der Satz zur Datenübermittlung in der Datenschutzerklärung — beides richtig so.
- **Snippet 39 (llms.txt)** 11 383 → 11 348 Zeichen: „Ships to 19 countries“, Zoll nur noch „CH“.
- WP Super Cache geleert. **Gemessen, ausgeloggt:** Startseite, Versandseite, Kontakt, Albanien in
  vier bzw. zwei Sprachen: 0 alte Stellen, Versandtabelle 19 Zeilen; `/llms.txt` 19 Länder; Store
  API: nach GB und NO **0 Versandarten** (bestellen unmöglich), nach DE 1 (CHF 7.00);
  `onefam/v1/katalog` und `onefam/v1/kasse` liefern 19 Länder.
- onefam.ch: `LAENDER_MIT_EINFUHR` nur noch CH, LI. Die Kostentabelle in Supabase bleibt, wie sie ist.
- **Rückweg:** beide Länder wieder in die Verkaufsländer und Zonen 3/6, die 22 Ersetzungen
  umkehren (Liste im Verlauf dieses Tages), `LAENDER_MIT_EINFUHR` ergänzen.

**Punkt 3 — Bestellknopf in der Kasse des Shops (live).**
- **Snippet 115 „OneFam Kasse Bestellknopf (Formel des Gesetzes)“** (neu, front-end, 1 851 Zeichen,
  Prüfsumme 694372480, Quelle `docs/shop-snippets/onefam-kasse-bestellknopf.php`): setzt beim
  Rendern das Attribut `placeOrderButtonLabel` des Blocks `woocommerce/checkout-actions-block` je
  Sprache (`render_block_data`). Kein JavaScript, die Seite „Kasse“ (ID 11) bleibt unverändert.
- **Gemessen:** ausgeloggt im HTML `data-place-order-button-label` in vier Sprachen; in der
  gerenderten Kasse „Order with obligation to pay“, „Zahlungspflichtig bestellen“, „Commande avec
  obligation de paiement“, „Pedido con obligación de pago“.
- **Falle:** Chrome übersetzt in Labis Browser die spanische Seite selbsttätig ins Deutsche — der
  Knopf las sich dort als „Bestellung mit Zahlungsverpflichtung“. Das ist die Übersetzung des
  Browsers, nicht der Text der Seite (`html`-Klasse `translated-ltr`). Sofort nach dem Rendern lesen.

**Punkt 1 — Widerruf für Kunden in EU und EWR: eingeschaltet am 21.11.2026 (live).**
Labi: Kunden in EU und EWR bekommen 14 Tage Widerruf, für die Schweiz bleibt es beim Ausschluss.
Zuerst sollte ein Anwalt gefragt werden; am selben Tag hat Labi entschieden, ohne diese Rücksprache
durchzuschalten. Rücksendungen gehen an OneFam in Basel: Shirt-King nimmt keine an (Antwort vom
15.09.2026, `docs/podos-chat-vollstaendig-21092026.md`).

*Die Funktion „Vertrag widerrufen“ (Art. 11a RL 2011/83/EU):*
- **Snippet 116 „OneFam Widerrufsfunktion (Empfang)“** (global, 10 285 Zeichen, Prüfsumme 512125769,
  Quelle `docs/shop-snippets/onefam-widerruf.php`): `POST /wp-json/onefam/v1/widerruf`. Nimmt jede
  vollständige Erklärung an, bestätigt den Eingang per Mail (Blindkopie an den Shop), vermerkt ihn an
  der Bestellung, wenn Nummer **und** E-Mail passen, schreibt ins WooCommerce-Protokoll (Quelle
  `onefam-widerruf`). Bremse 5 je IP und Stunde, 40 insgesamt. Prüft **nicht**, ob ein Widerrufsrecht
  besteht — das macht ein Mensch.
- **onefam.ch `/widerruf`** in vier Sprachen (`components/shop/WiderrufAnsicht.tsx`), **live seit dem
  Push `f108165`**. Beschriftungen im Wortlaut der Richtlinie: Funktion „Vertrag widerrufen“ /
  „Withdraw from contract here“ / „Renoncer au contrat ici“ / „Desistir del contrato aquí“; Knopf
  ausschliesslich „Widerruf bestätigen“ / „Confirm withdrawal“ / „Confirmer la rétractation“ /
  „Confirmar desistimiento“. Link in der Fusszeile von onefam.ch in allen vier Sprachen.

*Die Rechtstexte des Shops (alle über REST gespeichert, Prüfsumme gegen die lokale Rechnung):*
- **Snippet 11 (Router)** 2 554 195 → **2 560 016** Zeichen (Prüfsumme 830948958, nach dem Neuladen
  gemessen): Rückgaberichtlinie Ziff. 1 neu (Widerrufsrecht EU/EWR, Schweiz ausgenommen, darunter die
  Widerrufsbelehrung nach dem amtlichen Muster und das Muster-Formular), Ziff. 2 mit dem Zusatz „das
  Widerrufsrecht bleibt unberührt“, AGB Ziff. 5 neu, beide „gültig ab 21. November 2026“; Link
  „Withdraw from contract here“ in allen 25 Fusszeilen.
- **Snippet 42 (Übersetzungen)** 199 638 → **227 351** Zeichen (Prüfsumme 249253785): 31 neue
  Schlüssel im Teil RECHT, einer im Teil KERN. **Jeder** neue Textknoten hat de/fr/es (29 Knoten der
  Rückgaberichtlinie, 3 der AGB — an den ausgelieferten Seiten nachgerechnet, 0 ohne Übersetzung).
  Die alten Schlüssel zu Ziff. 1 und 5 stehen noch drin, werden aber von keinem Text mehr getroffen.
- **Snippet 69 (Produktseite)** 10 566 → **11 081** Zeichen (Prüfsumme 823243526): der fette Satz der
  dritten Klappe nennt jetzt beides — EU und Liechtenstein 14 Tage, Schweiz kein Rückgaberecht.
- **Snippet 26 (Kopf-/Fusszeile der WooCommerce-Seiten)** 49 523 → **50 423** Zeichen (Prüfsumme
  688474605): Link „Vertrag widerrufen“ im base64-Block der Fusszeile, Text **und Ziel** je Sprache im
  Wörterbuch von `of_shell_uebersetzen` (de `/de/widerruf`, en `/widerruf`, fr, es).
- **Snippet 117 „OneFam Widerrufsbelehrung in der Bestellbestaetigung“** (neu, global, 9 794 Zeichen,
  Prüfsumme 428863662, Quelle `docs/shop-snippets/onefam-widerruf-mail.php`): hängt Belehrung und
  Formular an die Mails „in Bearbeitung“ und „wartend“ für Lieferungen in EU/EWR (Art. 8 Abs. 7 RL —
  ein Link genügt nicht). Übersetzungen aus derselben Tabelle wie die Seite (`of_nachtrag_teil('recht')`).
  Merkt beim Anlegen der Bestellung die Sprache in `_onefam_sprache` — bisher wusste der Shop nicht,
  in welcher Sprache bestellt wurde. Vorschau ohne Bestellung:
  `GET /wp-json/onefam/v1/widerruf-mailvorschau?lang=de` (nur angemeldet).
- **Die Texte kommen aus EINER Quelle:** `docs/privat/shop-snippets/widerruf_texte-21112026.py`
  (vier Sprachen) und `widerruf_bauen-21112026.py` (erzeugt daraus Snippet 11, 42, 69 und die
  Absatzliste für 117). Wer einen Absatz ändert, ändert ihn dort und baut neu — sonst laufen Seite,
  Übersetzung und Mail auseinander.

*onefam.ch:*
- `WIDERRUF_EU_AKTIV = true` (`lib/shop/kasse.ts`): Kasse zeigt je Lieferland „14 Tage Widerruf“
  oder „kein Rückgaberecht“.
- **Die Shop-Seiten sind ohne Schalter gesperrt.** Für `/widerruf` musste der ganze Stand live; die
  Kasse ist aber noch nicht mit einem echten Kauf geprüft. Ohne `NEXT_PUBLIC_SHOP_AUF_ONEFAM=1`
  antworten Länderseiten, Produktseiten, `/shop-by-country`, `/warenkorb`, `/kasse`, `/danke` und
  `/api/shop/*` mit 404. Lokal steht der Schalter in `.env.local`, dort ist alles da.

*Gemessen:*
- Empfang: falsche Eingaben 400, Roboter-Falle ohne Wirkung, GET 404.
- Drei Probeläufe mit eigenen Adressen: lokal deutsch, per curl französisch (zweites eigenes
  Postfach auf anderer Domain: Bestätigung dort, Blindkopie bei info@), **live von
  `https://onefam.ch/de/widerruf`** (Antwort nach 2,1 s, „21.11.2026, 02:40:15 CET“, Mail 02:40:17).
  DKIM, SPF, DMARC bestanden.
- Live nach dem Push: onefam.ch `/de/widerruf`, `/fr/…`, `/es/…` 200, `/widerruf` 200 (englisch) bzw.
  307 auf die Browsersprache; `/de/kasse`, `/de/albania`, `/de/irgendwas` 404.
- Shop, ausgeloggt: Rückgaberichtlinie und AGB in vier Sprachen 200, neue Texte da, alte im
  sichtbaren Teil weg; Produktseite vier Sprachen mit dem neuen Satz; Fusszeilen-Link auf Start-,
  Länder-, Rechts-, Produktseite und in der Kasse, je Sprache.
- Mail-Vorschau de/fr/es/en: 21 Absätze, 2 Überschriften, 0 englische Reste.

*Fallen, die das gekostet hat:*
1. **Leere Liste in `generateStaticParams` = 500 statt 404** (Next.js 15.3.6). Mit der Sperre gab es
   für `[kategorie]` und `produkt/[slug]` keine einzige Seite mehr; darauf antwortete **jede**
   unbekannte Adresse der Website mit 500 (`DYNAMIC_SERVER_USAGE`, `app/layout.tsx` liest die
   Kopfzeilen). Ein Platzhalter je Sprache behebt es. `dynamicParams` lässt sich nicht an den Schalter
   hängen („Unknown identifier“ — muss ein Literal sein). **Vor jedem Push den Bau OHNE Schalter
   prüfen:** `NEXT_PUBLIC_SHOP_AUF_ONEFAM=0 npm run build`, dann `/de/irgendwas` → 404.
2. **PHP `mail()`:** Der Shop versendet darüber (FluentSMTP steht auf „PHP mail()“). Eine **zweite
   Mail in derselben Anfrage kam nie an**, obwohl das Protokoll „sent“ meldete; deshalb eine Mail
   mit Blindkopie. Das betrifft auch die Bestellbestätigungen.
3. **WordPress läuft auf UTC** ohne Ort: `wp_date()` schrieb „01:00 GMT+0000“ statt 02:00 Uhr. Im
   Snippet steht die Schweizer Zeit fest.
4. `strtoupper` liess Akzente klein („RéTRACTATION“) — `mb_strtoupper`.
5. Die Fusszeile gibt es **zweimal**: 25-mal im Router (Snippet 11, Übersetzung im Browser) und als
   base64-Block in Snippet 26 (Übersetzung im Server). Ein neuer Link muss an beide Stellen.

*Nicht getestet:*
- Eine Widerrufserklärung zu einer **echten** Bestellung (Notiz, Feld `_onefam_widerruf_eingang`).
- Die Belehrung in einer **echten** Bestellbestätigung — geprüft ist der Block (Vorschau), nicht das
  Einhängen in die Mail. Die nächste Bestellung in ein EU-Land zeigt es; die Mail ansehen.
- Die Bremse bis zum Anschlag.

*Offen:*
- **Rückzahlung über zahls.ch** — wie sie ausgelöst wird, ist nicht nachgesehen. Frist: 14 Tage ab
  Widerruf.
- **Datenschutzerklärung:** Die Verarbeitung der Widerrufserklärung (Name, Bestellnummer, E-Mail)
  steht dort noch nicht.
- **Für Labi:** FluentSMTP auf den SMTP-Zugang von Infomaniak stellen (Passwort trägt er ein);
  Zeitzone in WordPress auf „Zürich“. Im Posteingang liegen vier Testmails „Probelauf, bitte
  ignorieren“.
- Rückweg, falls nötig: `docs/privat/widerruf-eu-umsetzung-21112026.md`.

**21.11.2026 — Kritische Durchsicht der Shop-Seiten auf onefam.ch** (Labi: „geh alle Seiten kritisch
durch“). Lokal, Bau mit Schalter, deutsch; Bildschirm 1512×805 und Handy 412×800 (iframe). Nichts
geändert — das ist die Befundliste, Labi entscheidet, was umgesetzt wird.

*Gemessen:*
- Schriften: nur EB Garamond und Satoshi. Kein Überlauf bei 412 px auf Übersicht, Länderseite,
  Produktseite, Warenkorb, Kasse. 0 kaputte Bilder, alle mit `alt`.
- **Produktseite Handy:** Titel ab 739 px, Preis ab 790 px, **Kaufknopf ab 1246 px (1,56 Bildschirme)**,
  Grössentabelle ab 2427 px (3,0 Bildschirme), Seite 3355 px. Bildschirm: Titel 46 px, Kaufknopf ab
  619 px (sichtbar), Bild 732×915 (4:5), Seite 2,8 Bildschirme.
- **Übersicht:** Überschrift 70 px (Handy 40 px), erstes Produktbild ab 526 px = 0,65 Bildschirm
  (Handy 410 px); Produktkachel auf dem Handy 180×225 px, Zeichen der Länderwand 72×72 px.
- **Länderseite Handy:** 6,9 Bildschirme, die drei Teile untereinander je fast ein Bildschirm.
- **Kasse Handy:** Reihenfolge Kontakt → Adresse → Zahlung → Übersicht, Bestellknopf ab 2061 px von
  3021 px. Tippflächen unter 40 px: Menüknopf 26×26, Klappen 24–28 px hoch, „Entfernen“ 59×20,
  Mengenwahl 49×30.

*Befunde, nach Gewicht:*
1. Produktseite Handy: Preis und Kaufknopf liegen unter dem ersten Bildschirm, keine Kaufleiste.
2. Grössentabelle am Seitenende statt bei der Grössenwahl.
3. Unter dem Kaufknopf fehlt die Zeile zu Versand, Lieferzeit, Widerruf und Zahlarten.
4. Übersicht „Jetzt verfügbar“: sechs fast gleiche schwarze Hoodies, das Zeichen zu klein, um Länder
   zu unterscheiden.
5. Kasse mit voller Kopfzeile samt „Join the Fam“; Felder „Bundesland (optional)“ für Deutschland und
   „Wohnung, Suite usw.“.
6. Weisse Bildflächen (#F1F1F1) auf #0A0A0A — der stärkste Bruch zur Startseite.
7. Vier Bildstile nebeneinander (Studio-Modelle, Produktfotos, andere KI-Modelle auf Creme, „Logo
   Pink“ nur als Zeichen auf Mauve).
8. Bild „Schwarzes Logo“ verletzt die eigene Bildregel (Standbein, gedrehter Oberkörper).
9. Länderseite: Sweater und Shirt zeigen dieselbe Frau in derselben Haltung.
10. Erzählung zweispaltig unausgewogen; auf der Produktseite links ~500 px Leere neben einer Textwand.
11. Englisch im deutschen Shop: Farben „Black“, „Red“; „Logo Black Hoodie“ unter „Schwarzes Logo“.
12. Fusszeile der Shop-Seiten ohne Versand und Rückgabe.
13. Leerer Warenkorb nur Satz und Link; beim Preis fehlt „zzgl. Versand“.

**21.11.2026 — Vorbilder von awwwards.com** (Labi: vor jeder Design-Änderung dort die passendsten
Seiten suchen und ihm öffnen). Rund 230 Seiten als Bildübersicht gesichtet (Kategorien Fashion
Seiten 1–4, Luxury 1–2, E-Commerce-Preisträger 1–2, E-Commerce Seite 2), elf einzeln geöffnet.
**Am Design ist nichts geändert.** Ausgewählt und geöffnet:
- **Almada Label** (`almadalabel.com/de`, Produktseite `…/products/amel-trousers-black`) — Bild steht
  Ton in Ton auf der Seite statt als weisser Kasten; Titel klein und kursiv in Serifen; „Leitfaden
  zur Grösse“ direkt neben der Grössenwahl; ein ruhiger Kaufknopf über die ganze Spalte.
- **Kindred of Ireland** (`kindredofireland.com`, Produktseite `…/products/raglan-tweed-coat`) —
  Herkunft als Erzählung; Kennzeichen „Made to order“ bei der Grösse; Leiste „Produktionszeit 3–4
  Wochen“; Reiter Beschreibung/Passform/Pflege/Lieferung direkt unter dem Kaufknopf.
- **Banham** (`banham.co.uk`) — Schwarz, Serifen, viel Ruhe: am nächsten an der Startseite von OneFam.
- **Maison des Elites** (`mdebeauty.com`) — Schwarz, Gold und Creme; Ware auf dunklem Grund inszeniert.
- **Mason Garments** (`masongarments.com`) — Kleidungsshop, dunkler Einstieg, ruhiges Raster.
Verworfen: Coutumes (laute Schrift), Killstar (Rabattbanner), Drop Edition (heller Laufsteg-Stil);
hopaal.com liess sich nicht laden. Offen: Labi sagt, welche Richtung; erst dann wird umgebaut.

**21.11.2026 — Umbau nach den Vorbildern** (Labi: „ja, mach so wie vorgeschlagen“). Nur lokal, nicht
gepusht. Geändert sind Produktseite, Kasse und Übersicht; die Bilder NICHT (siehe unten).

*Produktseite (`components/shop/ProduktAnsicht.tsx`, Vorbild Almada und Kindred):*
- Titel 28–34 px statt bis 46 px, aufrecht (Kursiv bleibt den Zitaten vorbehalten).
- Preis mit „zzgl. Versand“ (öffnet den Reiter Versand).
- „Grössentabelle →“ bei der Grössenwahl; darunter „Wird erst für dich gedruckt“.
- Unter dem Kaufknopf Lieferzeit und Zahlarten, dann die Zeile zum Stück.
- Erzählung, Grössen, Material, Versand & Rückgabe als **Reiter** statt Textwand mit drei Klappen.
  Dafür zerlegt `teileInhalt()` in `lib/shop/katalog.ts` das HTML des Shops (Erzählung,
  `<p class="onefam-stueck">`, drei `<details>`); passt das Format nicht, bleibt alles im ersten Reiter.
- Galerie bleibt am Bildschirm stehen (`lg:sticky`). Am Handy stehen Titel und Preis über dem Bild,
  unten läuft eine schmale Kaufleiste mit, solange der Kaufknopf nicht im Bild ist.
- **Gemessen (412 × 800, vorher → nachher):** Titel 739 → 120 px, Preis 790 → 160 px, Kaufknopf der
  Seite 1246 → 1191 px, dazu jetzt die Kaufleiste ab 731 px **im ersten Bildschirm**; Grössentabelle
  3,0 Bildschirme entfernt → ein Tipp neben der Grössenwahl. Reiterleiste 378 von 378 px (kein
  Überlauf). Bildschirm: Titel 34 px, ein `h1`.
- **Ablauf am Handy geklickt:** Leistenknopf ohne Grösse → springt zur Grössenwahl, Hinweis „Bitte
  zuerst eine Grösse wählen“; Grösse M → Leiste „Black · M“; Kauf → nach 1,3 s „Im Warenkorb“ und
  Knopf „Zum Warenkorb →“, Ziffer am Warenkorb 1. Vier Sprachen und ein Logo-Produkt geprüft:
  Reiter, Versandhinweis, Grössentabelle, Punkt-Zeile, Zeile zum Stück überall da.

*Kasse:* eigene schmale Kopfzeile `components/shop/KassenKopf.tsx` (Wortmarke und „← Zurück zum
Warenkorb“, kein Menü, kein „Join the Fam“). Das freiwillige Feld Bundesland/Kanton ist weg — gezeigt
wird die Region nur, wo der Shop sie verlangt (gemessen: DE und CH ohne, IT mit „Provinz“).
„Wohnung, Suite usw.“ heisst deutsch „Adresszusatz“.

*Übersicht:* Überschrift 70 → 48 px (Handy 40 → 32 px), erstes Produktbild 526 → 407 px
(0,65 → 0,47 Bildschirm), am Handy 410 → 344 px.

*Bilder — NICHT gelöst:* Der dunkle Grund nach dem Vorbild Maison des Elites lässt sich mit den
heutigen Fotos nicht herstellen. Sie haben den hellen Hintergrund fest im Bild; ein Abdunkeln per
CSS (multiply, Helligkeit) verfälschte die Stofffarben, und ein freigestellter schwarzer Hoodie auf
schwarzem Grund ist ohne Lichtkante nicht zu sehen. Es braucht neue Bilder (dunkler, warmer Grund,
Modell oder Ware mit Licht) — Bildproduktion nach `docs/RUNBOOK-laenderlauf.md`, kostet Credits,
deshalb erst nach Labis Ja. Bis dahin bleiben die weissen Flächen der stärkste Bruch.

*Aus der Befundliste weiter offen:* 4 (Übersicht: sechs gleiche Hoodies), 6–9 (Bilder), 10 zum Teil
(Erzählung auf der Länderseite), 11 (Farbnamen englisch), 12 (Fusszeile ohne Versand und Rückgabe),
13 (leerer Warenkorb).

## 🧭 20.11.2026: Richtung gewechselt — der Shop kommt in die Landing Page

Labi: „geht es nicht, dass der Shop in die Landing Page kommt?" → „ja plane so". onefam.ch
(Next.js) bleibt die Hauptseite; Länder-, Kollektions- und Produktseiten werden dort gebaut,
Daten aus WooCommerce („headless"); **Warenkorb und Kasse bleiben in WooCommerce**. Die
Gegenrichtung (WordPress zieht auf onefam.ch) ist verworfen. Grund u. a. die Kosten: Infomaniak
Managed Cloud Server (für OPcache) **CHF 42.90/Monat ohne MWST, CHF 46.35 mit** (Shop, Konto
Labi, 20.11.2026; öffentliche Tarifseite: 29 €/Monat monatlich, 24,92 €/Monat jährlich, ohne MWST;
4 vCPU, 12 GB RAM, 250 GB) gegen heute CHF 141.50/Jahr Webhosting. **Nichts bestellt**; im
Infomaniak-Warenkorb liegt nur eine abgebrochene Konfiguration.
Plan: `docs/plan-zusammenfuehrung-onefam.md` (neu geschrieben). Nächster Schritt: Probeaufbau
einer Produktseite, nur lokal.

## 🚀 20.11.2026: Shop-Zwischenspeicher (WP Super Cache) eingeschaltet — „Weg 1“

**Warum:** Gemessen per vorübergehender Server-Timing-Kopfzeile (Snippets 110–112, danach in den
Papierkorb): PHP/WordPress-Kern + Plugins **240–315 ms**, alle 55 Snippets zusammen **8 ms**
(Router 4 ms — meine Vermutung „der Router ist schuld“ war **falsch**), bis „WordPress bereit“
**155–187 ms**. Ursache: **OPcache ist aus** (`opcache_geladen=nein`, PHP 8.4.27). Im Infomaniak
Manager gibt es auf diesem Webhosting **keinen Schalter** dafür (nicht unter „PHP | Apache“, nicht
unter den 64 PHP-Erweiterungen); laut Infomaniak-Hilfe braucht OPcache einen **Cloud-Server**.
Labi hat „Weg 1“ gewählt: Seiten-Zwischenspeicher mit Schutzregeln.

**Umgesetzt:**
- **Snippet 113 „OneFam Zwischenspeicher-Regeln (WP Super Cache)“** (neu, global, Priorität 5):
  eigene gespeicherte Fassung je Cookie `wmc_current_currency`, `of_geo`, `ofl`, `pll_language`,
  `of_consent`, `woocommerce_items_in_cart` (über `wpsc_add_cookie`, in der WPSC-Konfiguration
  bestätigt). **Nie gespeichert:** ohne Währungs-Cookie (erster Besuch, Google), wenn das Cookie
  nicht zur Server-Entscheidung passt, mit Warenkorb, mit Parametern — Kopfzeile
  `X-OF-Zwischenspeicher: nein (Grund)`. Produktänderung → `wp_cache_post_change`.
  Ausserdem entfernt es auf `wp_loaded` das künstliche `$_POST['wmc-currency']` aus Snippet 25 —
  sonst „Not caching POST request“ auf jeder Seite.
- **WP Super Cache**: „Cache aktivieren“ an, „Einfach“, „nicht für angemeldete Besucher“, „keine
  Seiten mit GET-Parametern“. Lebensdauer 30 min (Vorgabe). Komprimierung bleibt beim Server (zlib).
- **Snippet 11 (Router)** 2 566 238 → **2 567 702** Zeichen (nach jedem Speichern neu geladen und
  gemessen): `define('DONOTCACHEPAGE', true)` („never cache router pages“) durch Kommentar ersetzt;
  in `$of_serve` zusätzlich `$wp_query->is_404 = false`, `$wp_cache_404 = false`,
  `unset($wp_super_cache_query['is_404'])` (WPSC prüft nur `isset`, Zeile ~2370 in
  wp-cache-phase2.php) und `$wp_super_cache_query['is_page'] = 1` (sonst „unknown page type“).
  `nocache_headers()` bleibt (Browser speichern weiterhin nichts selbst).
- WPSC-Fehlersuche war vorübergehend an; Protokoll gelöscht, Protokollierung aus.

**Gemessen (curl, Cookies CHF/ch/de, 2. und 3. Aufruf):**

| Seite | vorher | gespeichert |
|---|---|---|
| Startseite /de/ | 0,60–0,75 s | **0,12–0,19 s** |
| /de/albania/, /albania/, /fr/albania/, /de/afghanistan/ | 0,63–0,77 s | **0,12–0,20 s** |
| Über uns, Shop by country, Kontakt (de/es) | 0,59–0,81 s | **0,11–0,18 s** |
| Kollektion /de/onefam-logo/ | 0,79 s | **0,12–0,19 s** |
| Produkt Albanien-Hoodie | 1,17–1,46 s | **0,10–0,21 s**, Preise CHF 75/65/40 |

Gegenproben: ohne Cookies nie gespeichert; EUR-Cookie bei Schweizer IP → „Währung weicht ab“,
nicht gespeichert; mit Warenkorb nicht gespeichert; /warenkorb/ nie gespeichert; Fantasie-Adresse
404 und nicht gespeichert; pausierte Länder weiter 302. Jede Sprache eigene Fassung (`lang` geprüft).
Produkt- und Startseite frisch bauen leert den Speicher nicht (Zeitstempel blieb gleich).

**Offen / zu wissen:**
- **EUR-Seite von Deutschland aus prüfen** (Labi bzw. jemand in DE): erscheinen und bleiben
  Euro-Preise? Aus der Schweiz lässt sich das nicht erzeugen.
- **Erster Aufruf** jedes Besuchers und **Google** bleiben bei ~0,7 s (absichtlich ungespeichert).
  Jede neue Cookie-Kombination (z. B. nach dem Setzen von `pll_language`) wird einmal frisch gebaut.
- **Snippet 101 Besucherzählung** zählt in PHP: Besuche bleiben richtig (erster Aufruf läuft immer
  durch PHP), **Seitenaufrufe je Bereich werden ab jetzt zu niedrig gezählt**. Abhilfe später:
  Zählung per kleinem Rückruf aus der Seite.
- Preisänderungen ausserhalb einer Produktspeicherung erscheinen bis zu 30 min verzögert.
- Mess-Snippets 110–112 liegen im Papierkorb von Code Snippets (deaktiviert). *(Am 05.12.2026 mit dem ganzen
  Papierkorb endgültig gelöscht; Code in `docs/privat/shop-snippets/alle-05122026/`.)*

## ⚡ 19.11.2026: Ladezeit gemessen — Shop lud jede Seite beim ersten Besuch doppelt

**Werkzeug neu:** `tools/ladezeit-messen.mjs` (Chrome ohne Fenster, Handy 412 × 823,
150 ms / 1,6 Mbit/s, CPU × 4, ohne Zwischenspeicher). Nötig, weil die PageSpeed-API den ganzen
Tag über dem Tageslimit war. Chrome wird über `arch -arm64` gestartet — das Node unter
`~/.local/node` ist eine Intel-Fassung, ein daraus gestartetes Chrome stürzt ab.

**Vorher (Handy, gedrosselt):**

| Seite | Server | erste Anzeige | grösster Inhalt | Anfragen | Menge | Verschiebung |
|---|---|---|---|---|---|---|
| onefam.ch/de | 0,36 s | 1,0 s | **4,4 s** (H1 Claim) | 27 | 3,3 MB (Video 4,2 MB beim ersten Lauf) | 0 |
| Shop / (de) | 0,59 s | 1,3 s | 1,3 s (Video) | 33 | 0,9 MB | 0 |
| Shop /de/albania/ | 1,07 s | 1,3 s | 2,2 s | 19 | 0,2 MB | 0 |
| Shop Produkt Albanien-Hoodie | 1,55 s | 2,6 s | **11,4 s** | **187** | 2,0 MB | **0,22** |

**Ursache 1 — doppeltes Laden:** Das Zeitzonen-Skript (Snippet 11 und Snippet 26, base64) lädt
neu, wenn das Cookie `of_geo` nicht zur Zeitzone passt, und ein fehlendes Cookie passt nie.
Jeder erste Besuch lud HTML, 23 Skripte und 11 Stildateien zweimal. **Behoben in Snippet 25**
(1 718 → 2 864 Zeichen): der Server setzt `of_geo` beim ersten Besuch nach seiner eigenen
Entscheidung ('ch' bei CHF, sonst 'x'). Gemessen danach: Document **1×** (vorher 2×), Stildateien
12 (22), Skripte 34 (46); Set-Cookie `of_geo=ch` kommt mit; Preise unverändert CHF 75/65/40.
Snippet 11 und 26 sind **nicht** angefasst.

**Ursache 2 — 63 Galeriebilder sofort:** Snippet 76 (15.08.2026) hatte verzögertes Laden
abgeschaltet, weil sonst beim Farbwechsel das Bildfeld kurz leer blieb. **Geändert**
(602 → 2 016 Zeichen): erstes Bild sofort mit Vorrang, die übrigen 62 `loading="lazy"`, und ein
wp_footer-Hook schaltet sie 300 ms nach dem Laden der Seite alle auf eager — Farbwechsel bleibt
danach sofort. **Produktseite danach: grösster Inhalt 11,4 → 7,1 s.**

**Was bleibt (nicht angefasst):** Server-Antwort des Shops 1–1,9 s (kein Seiten-Zwischenspeicher;
heikel, weil die Währung am Cookie hängt), 63 Vorschaubildchen 100 × 100, die flexslider beim Start
alle erzeugt, Verschiebung 0,22 auf der Produktseite, Schriften von api.fontshare.com, Divi-Skripte.
onefam.ch: Claim erscheint erst nach 4,4 s (vermutlich Einblend-Animation `Reveal`) — noch offen.

## 🔎 19.11.2026 (zweite Runde): SEO komplett durchgesehen — Technik und KI

Auftrag Labi: „alles nötige umsetzen, dass SEO komplett auf dem neusten Stand ist, KI und
technisches SEO“. Erst gemessen, dann umgesetzt; alles nachgemessen.

**onefam.ch (Commit `e9b33d6`, lokal im Produktionsbau gemessen):**
- **Sitemap mit hreflang:** jede der 20 Adressen nennt ihre Sprachfassungen (100 Einträge).
- **hreflang-Kopfzeile von next-intl abgeschaltet** (`alternateLinks: false`): sie nannte
  `https://onefam.ch/` mit Schrägstrich, HTML und Canonical ohne.
- **`/manifest.webmanifest`** (`app/manifest.ts`, vorher 307 → 404) und `theme-color #0a0a0a`.
- **Eigene 404-Seite** je Sprache (`app/not-found.tsx`): vorher englische Next-Vorgabe mit
  ZWEI `<title>`. Jetzt Status 404, ein Titel, ein `noindex`.
- **Sicherheits-Kopfzeilen** für alle Antworten: nosniff, Referrer-Policy
  strict-origin-when-cross-origin, X-Frame-Options SAMEORIGIN, Permissions-Policy.
  HSTS bewusst ohne includeSubDomains (träfe den Shop auf anderem Server).
- **Organisation (JSON-LD):** contactPoint (4 Sprachen), Marke, Shop in `sameAs`.

**Shop (live, per REST, alles nach dem Neuladen nachgelesen, aktiv, kein code_error):**
- **Snippet 39 „SEO-Technik“** 4 492 → **11 384** Zeichen:
  - `/llms.txt` (vorher 404): Preise, Lieferzeit, 21 Lieferländer, Zahlungsarten, 7 Kollektionen,
    alle 18 Produkte live aus WooCommerce, Infoseiten. Alle 33 Links 200. `X-Robots-Tag: noindex`.
  - **Startseite /, /de/, /fr/, /es/: Organization + WebSite** (vorher 0 JSON-LD). Gleiche
    `@id` wie onefam.ch (`https://onefam.ch/#organisation`). Per Ausgabepuffer vor `</head>`,
    weil der Router die Startseite samt `<head>` selbst ausgibt — `wp_head` läuft dort nie
    (erster Versuch über wp_head: 0 gemessen).
  - **Sitemap `/onefam-sitemap.xml`: 32 Weiterleitungen entfernt** (anguilla, antigua-barbuda,
    bosnia, brazil, brunei, mexico, peru, onefam-white × 4 Sprachen, alle 302 → shop-by-country).
    96 → **64** Adressen, alle 200. `wp-sitemap.xml`: 240 Adressen, alle 200.
- **Snippet 38 „SEO-Meta für Router-Seiten“** 12 093 → **12 724**: Vorschaubild war für alle
  Router-Seiten ein WebP (`onefam-og-1200x630-1.webp`). Jetzt `https://onefam.ch/og/onefam-og-<sprache>.jpg`
  über `of_seo_bild($lang)`. Gemessen: alle **64** Router-Seiten tragen das JPEG ihrer Sprache
  in og:image und twitter:image, 0 Fehler.

**Offen — braucht Labi:**
- **KI-Crawler in robots.txt:** heute auf beiden Seiten alles erlaubt, auch Trainings-Crawler
  (GPTBot, Google-Extended, CCBot, ClaudeBot). Entscheid: so lassen oder Training sperren und
  nur KI-Suche erlauben.
- ~~**Produktdaten für Google-Shopping:** `shippingDetails` und `hasMerchantReturnPolicy`
  fehlen.~~ **Eingebaut am 12.12.2026** (`lib/schema.ts`, Abschnitt ganz oben).
- **Google Search Console, nachgesehen 19.11.2026 (Labi angemeldet):** Domain-Eigenschaft
  `sc-domain:onefam.ch`, umfasst auch shop.onefam.ch. Drei Sitemaps eingereicht, alle
  „Erfolgreich“; `shop.onefam.ch/onefam-sitemap.xml` und `onefam.ch/sitemap.xml` am 19.11.
  **neu eingereicht** (Shop zeigt danach 64 statt 96). Seitenindexierung: **152 indexiert,
  206 nicht** — 75 gecrawlt/nicht indexiert (Schriftdateien, Favicon, WordPress-Feeds und
  Sprachfassungen von Produktseiten, die sich zu ähnlich sind), 42 gefunden/nicht indexiert,
  38 × 404 (alte Produktadressen pausierter Länder: Bosnien, Anguilla, Brunei, Brasilien … —
  richtig so, Google lässt sie fallen), 29 Weiterleitungen (die 32 aus der Shop-Sitemap, jetzt
  entfernt), 15 noindex, 5 + 2 Kanonisch/Duplikat. **Händlereinträge: 21 gültig, 0 ungültig**;
  Hinweise auf allen 21: hasMerchantReturnPolicy, shippingDetails, validFrom, „keine globale
  Kennzeichnung (GTIN oder Marke)“ — die Marke ist seit 19.11. drin, wirkt nach dem nächsten Lesen.
- **Bing Webmaster Tools** (ChatGPT-Suche stützt sich auf Bing) und Google Search Console:
  beide Domains anmelden bzw. Sitemaps neu einreichen, inkl. `shop.onefam.ch/onefam-sitemap.xml`.
  Danach wäre IndexNow möglich.
- **Ladezeit:** PageSpeed-API am 19.11. über dem Tageslimit, nicht gemessen. Bekannt: Hero-Video
  17,7 MB am Rechner (Handy 4,4 MB). Nachmessen.

## 🔎 19.11.2026: Technisches SEO — llms.txt, Vorschaubilder und Marke im Shop

**Bestand gemessen (live, ausgeloggt):** onefam.ch hatte schon Titel, Beschreibung,
Canonical, Open Graph, Twitter-Card, hreflang (EN/DE/FR/ES + x-default), JSON-LD
(Organization, WebSite, FAQPage), robots.txt, sitemap.xml (20 Adressen) und Icons.
Gefehlt hat `/llms.txt`: Die Middleware leitete auf `/de/llms.txt` um, Ergebnis **404**.
Der Shop hatte auf Produktseiten Titel, Beschreibung (Snippet 65), Canonical,
7 hreflang und WooCommerce-Produktdaten (Preis, Verfügbarkeit, Bild), aber **0 og:image**,
kein og:title, kein og:url und keine **Marke** im JSON-LD.

**onefam.ch (Commit `1330eb8`, live seit 19.11.2026: `/llms.txt` 200, 1 603 B; `/llms-full.txt` 200, 27 317 B):** `/llms.txt` (1,6 KB) und `/llms-full.txt` (27 KB, alle vier
Sprachen). Beide entstehen beim Bauen aus `messages/<sprache>.json` (`lib/llms.ts`), also
nur aus Abschnitten, die die Startseite zeigt. Zur Reise steht dort wörtlich die
FAQ-Antwort, keine eigene Formulierung (Sprachregeln). Die Pfade sind in
`DATEIEN_OHNE_SPRACHE` eingetragen. Lokal im Produktionsbau gemessen: beide 200 text/plain.
**Alternativtext des Vorschaubilds bewusst nicht übersetzt:** Er gibt den englischen
Claim wieder, der auf dem Bild steht. Auf `og-image.jpg` stand unter dem Claim aber ein
**deutscher** Satz — Teilen auf EN/FR/ES zeigte eine halb deutsche Vorschau.
**Gelöst am selben Tag (Labi: „mach ein Vorschaubild je Sprache“):** `public/og/onefam-og-{en,de,fr,es}.jpg`,
1200 × 630, 48–53 KB, erzeugt mit `tools/og-bilder.py` (HTML-Vorlage mit den echten Schriften
und Marken, Chrome ohne Fenster, JPEG). Aufbau wie das Hero: Standbild des Hero-Videos,
Gesichtsmarke, Wortmarke als Bild, Claim in EB Garamond `#EBD9A6`, goldene Linie, erster Satz
von seo.description in Satoshi, ONEFAM.CH. Kein Verlaufsbalken oben mehr (dekorativ).
`lib/seo.ts` → `ogBild(locale)`, Alternativtext je Sprache. Lokal im Produktionsbau gemessen:
`/`, `/de`, `/fr`, `/es`, `/join`, `/de/join`, `/fr/agb`, `/es/impressum` tragen je ihr Bild,
`/login` das deutsche; alle vier Bilder 200 image/jpeg. Das alte `og-image.jpg` bleibt für
schon geteilte Links liegen. Wer Claim oder Beschreibung ändert, lässt das Skript neu laufen.

**Shop, Snippet 65 „OneFam SEO-Meta fuer Produktseiten“ ergänzt** (per REST, 1 891 →
**8 424** Zeichen, aktiv, kein code_error; der alte Teil ist unverändert, der neue Block
hängt unten an):
- og:type product, og:site_name, og:locale, og:title (= Dokumenttitel), og:url (= aufgerufene
  Adresse, also /de/… auf Deutsch), og:image mit Breite/Höhe/Alt, twitter:card
  summary_large_image, twitter:title, twitter:image.
- **Marke** über den Filter `woocommerce_structured_data_product`: `"brand":{"@type":"Brand","name":"OneFam"}`.
- **Vorschaubild als JPEG**, weil alle 18 Produktbilder WebP sind (WhatsApp, siehe `lib/seo.ts`).
  Einmalig je Bild nach `wp-content/uploads/og-jpg/<id>-825-f1.jpg`, Quelle ist die Grösse
  „large“ (825 × 1024), nicht das 4K-Original (Speicher).
- **Zwei Fallen beim Bauen, beide behoben:**
  1. Snippet 35 (WebP) biegt über `image_editor_output_format` jedes JPEG auf WebP um. Erster
     Versuch: WordPress schrieb still .webp, die Seiten verwiesen auf .jpg → **alle 18 Bilder 404**.
  2. Fünf Bilder der Logo-Linie (4172–4175, 4270) sind freigestellt (rund 60 % durchsichtig).
     Im JPEG wurde das **schwarz** mit hellem Rand. Jetzt liegt #F1F1F1 dahinter, die
     neutrale Bühne der Produktseite. Alte Dateien räumt das Snippet selbst weg (404 nachgeprüft).
- **Gemessen nach dem Speichern, ausgeloggt:** alle **18 Produkte × EN/DE = 36 Seiten**: je genau
  1 og:image, 1 og:title, og:url = Seitenadresse, Marke OneFam → **0 Fehler**. Alle **18 Bilder**
  200 image/jpeg, auch mit Kennung `facebookexternalhit` und `WhatsApp`, 33–61 KB, 825 × 1024.
  Zwei angesehen (Albanien-Hoodie, Logo-Shirt freigestellt): korrekt.
- Zurücknehmen: den Block ab „Ergaenzt am 19.11.2026“ in Snippet 65 löschen.

## 📞 13.11.2026: Finanzamt Konstanz hat die Rückfrage telefonisch beantwortet

Frau Günzler hat am 13.11. angerufen, schriftlich kommt nichts. Labi hat aufgezeichnet,
die Abschrift (am 14.11. lokal mit whisper.cpp erstellt) liegt nur in
`docs/privat/telefonat-finanzamt-konstanz-13112026.md`. Kurzfassung:
- **Drucker stellt Textil → Lieferung mit USt.** Die 19 % von Shirt-King sind richtig,
  nichts zu reklamieren (die Mail vom 10.11. hatte das Gegenteil gesagt).
- **Vorbestellung:** Kz. 81 im Monat der Zahlung, bei Erstattung im Monat der Rückzahlung
  als Minus.
- **Adresse in Deutschland** als Warenlager im Fragebogen angeben, ertragsteuerlich ohne
  Folgen.
- **Ware nach Basel:** nicht in der deutschen Voranmeldung, **wenn der Lieferant Ausführer
  und Zollanmelder ist**, sonst Kz. 43 und Lieferant mit USt. → Mit dem Lieferanten klären.
- **Soll/Ist:** darf sie nicht beraten → Steuerberater.

Werkzeug neu: Whisper-Modell `ggml-large-v3-turbo.bin` (1,62 GB) in
`~/Projekte/_werkzeuge/whisper-modelle/`, Aufruf
`whisper-cli -m <modell> -l de -f <wav 16 kHz mono> -otxt`. 9 Minuten Gespräch in 15 s.
Details: `docs/behoerden-mwst-zoll.md`.

**Für das Projekt onefam-material** (Stickerei, Hersteller) liegt am 14.11.2026 eine
Übergabe mit allem aus diesem Strang bereit:
`~/Projekte/onefam-material/uebergaben/protokolle/OneFam_Uebergabe_Vorbestellung-Lieferanten-Steuer_14112026.md`.
Aufnahme und Abschrift des Telefonats liegen in `~/Projekte/onefam-material/behoerden/finanzamt-konstanz/`.

## 🏭 08.11.2026: Vorbestellung Albanien — Lieferanten und Shop-Befund

**Anlass:** Labi will Albanien als bezahlte Vorbestellung im Shop: Siebdruck erst ab 100
bezahlten Stück, sonst volle Erstattung; Hoodie Slammer 2.0 (Motiv ca. 16 × 19,5 cm),
Sweater Changer 2.0 und Shirt Sparker 2.0 (je ca. 6 cm), alles Black; **nicht über
PodOS**, Versand selbst — CH aus Basel, DE/EU von einer Adresse in Deutschland.
Umsetzungsplan liegt im Chat vom 08.11.2026, **noch nichts gebaut**.

**Heldenwerbung hat am 09.11.2026, 12:37 geantwortet** (Angebot AN2026-100690 mit Sparker,
Changer und Slammer; Auswertung in `~/Projekte/onefam-material/kalkulation/angebote-heldenwerbung/`).
Alle drei Angebote liegen damit vor. **Jetzt entscheidet Labi Lieferant und Zählweise**
(siehe unten).

> 🔒 **Preise, Verhandlungsstand und Ansprechpartner** der Lieferanten stehen seit
> 10.11.2026 **nur lokal** in `docs/privat/lieferanten-angebote-albanien.md` (nicht im
> Repo — das Repo ist öffentlich, und die Anbieter sollen die Angebote der anderen nicht
> lesen können). Originale: `~/Projekte/onefam-material/kalkulation/angebote-*/`.

### Lieferantenstand — was für den Plan zählt (ohne Preise)

Quellen: `~/Projekte/onefam-material/kalkulation/angebote-{heldenwerbung,prinovia,xprint}/`
und `docs/Nachfassen-Anbieter-20102026.md` dort. Der Abschnitt „Faellig am 12.10.2026"
weiter unten ist damit **überholt**.

| Anbieter | Siebdruck-Mindestmenge | Zwei Druckgrössen (6 / 16 cm) | Sweater Changer 2.0 | Lager + Einzelversand | Andruck | Produktion |
|---|---|---|---|---|---|---|
| **Heldenwerbung / Shirt-King** | 100 | **zwei Aufträge, je 100**: „es geht nur eine Druckgröße über alle Größen der Artikel" (Robert, 14.10.), am 09.11. bestätigt: „ab einer Stückzahl von 100 … dasselbe und gleich groß" (Heldenwerbung). Angeboten wurde 25/25/50 trotzdem, mit diesem Vorbehalt | ja | mit PodOS-Team abzustimmen | — | **5–7 Arbeitstage** nach Zahlungseingang (AN2026-100690), Vorkasse, Versand an DE-Adresse frei |
| **Prinovia** | 50 je Motiv und Druckgrösse | zwei Aufträge | **nein, nur DTG/DTF** — Ersatz Radder 2.0 (Oversize, XS–3XL) | **nein**, nur Lieferung an eine Adresse | **keiner** unter ca. 500 Stück | 12–15 Werktage, Vorkasse |
| **X-Print** | **30** | zwei Sieb-Sätze = zwei Aufträge; Sparker + Changer (6 cm) teilen sich **einen** Satz | ja | ja (Shirtee.Cloud) — **nicht gewollt**, siehe unten | ja | 10–15 Werktage nach Freigabe |

Weitere Punkte: Shirtigo Cockpit lagert keine vorproduzierte Ware (nur POD). X-Print
druckt sauber ab 0,8–1,0 mm Strich bei 6 cm, bis 8 Farben; CH-Sendungen verschickt X-Print
**unverzollt** (Empfänger zahlt Einfuhr) und fakturiert sie als steuerfreie Ausfuhr.
Bei Prinovia ist der Versand an eine DE-Adresse im Preis, bei X-Print nicht.

**Heldenwerbung AN2026-100690, Haken:** (1) Grössen nur **XS–3XL**, der Shop führt heute
XXS–5XL. Das muss in die Grössenwahl der Vorbestellprodukte. (2) Im PDF steht beim Siebdruck
**„Brust links"**, angefragt war mittig mit 6 bzw. 16 cm; vor einem Auftrag korrigieren
lassen. (3) Offen: Führen sie 25/25/50 tatsächlich aus, oder gilt hart 100 je Druckgrösse?
Und zählen Sparker und Changer bei gleicher Motivgrösse zusammen auf die 100?
**Rückfrage dazu am 10.11.2026 um 15:15 gesendet** (Punkte 1–3 plus XXS/4XL/5XL), im laufenden
Faden, ausdrücklich **keine Bestellung**. Antwort steht aus.

### Was daraus für die Vorbestellung folgt

1. **Die 100 sind Labis Schwelle, keine Lieferantengrenze.** Produziert wird je
   Druckgrösse — Hoodie 16 cm und Shirt/Sweater 6 cm sind zwei Aufträge. Mindestmenge je
   Gruppe: X-Print 30, Prinovia 50, Heldenwerbung 100. Ein Balken „100" trägt das Risiko,
   dass eine Gruppe unter dem Minimum bleibt (Beispiel 80 Hoodies + 20 Shirts/Sweater).
   **Offen, Labis Entscheid:** A) ein Balken 100, Restrisiko trägt OneFam, oder B) zwei
   Balken (z. B. Hoodie x/50, Shirt & Sweater x/50).
2. **Prinovia hat keinen Changer im Siebdruck.** Mit Prinovia gäbe es den Sweater nur als
   Radder 2.0 oder gar nicht.
3. **Lieferzeit:** 10–15 Werktage Produktion + Sammellieferung + Packen + Versand (+ CH:
   nach Basel mit Einfuhr). „Ca. 4 Wochen nach Ende" ist knapp; Vorschlag: verbindlich
   „spätestens 6 Wochen nach Ende". EU verlangt einen Termin, bis zu dem geliefert wird.
4. **Shirtee.Cloud nicht anbinden** — wäre ein zweites Sync-System neben PodOS. Mit
   Sammelversand und Eigenversand nicht nötig.
5. **Steuer:** Sammellieferung an eine DE-Adresse = Lieferung in Deutschland mit 19 % USt.
   (nach der Registrierung in Konstanz als Vorsteuer abziehbar — Herleitung vom 10.11.2026). Der CH-Teil müsste direkt als Ausfuhr nach Basel gehen. → Treuhänder,
   `docs/behoerden-mwst-zoll.md`.
6. **Andruck vor dem Start der Vorbestellung**, sonst wird nur mit Mockups verkauft.

### zahls.ch für die Vorbestellung — im Konto nachgesehen am 10.11.2026

Labi angemeldet, Claude hat nur gelesen und nichts gespeichert.

- **Zahlungsanbieter:** Payrexx Pay aktiv (Modus Live, Zahlungen und Auszahlungen grün).
  Payrexx Pay Plus ist nicht aktiviert. Währungen CHF und EUR.
- **Aktive Zahlungsarten:** Mastercard, Visa (beide mit C2P), Apple Pay, Google Pay,
  Samsung Pay, TWINT, PostFinance Pay. **Kauf auf Rechnung („Invoice") ist NICHT
  aktiv.** **TWINT „später zahlen"** muss bei Payrexx eigens beantragt werden
  (Formular, 3–7 Werktage). Beantragt ist es nicht, also vermutlich aus. Im Konto
  ist es nicht direkt ablesbar.
- **Gebühren** wie am 24.09. (`shop-und-pool-details.md`): Karten DOMESTIC/INTRA 2,90 % +
  0.30, INTER 4,10 % + 0.30, TWINT 2,90 % + 0.30 (BNPL 3,90 %), Rechnung 2,90 % (min. 1.50),
  PostFinance 2,90 % + 0.30, Pay by Bank 0,50 % (min. 0.50).
- **Erstattung** (Payrexx-Doku „Rückerstattung und Teilrückerstattung", zahls.ch ist
  Payrexx Pay):
  - **Die Gebühr der ursprünglichen Zahlung bleibt beim Händler.** Die Erstattung selbst
    kostet nichts. Bei 100 Hoodies sind das je rund CHF 2.68.
  - Eine **Frist nennt die Doku nicht**. Bis die Erstattung ankommt, dauert es je nach
    Kartenaussteller bis zu 10 Tage.
  - Erstatten lässt sich alles aus Payrexx Pay ausser Rechnung und Krypto. TWINT geht
    auf das Bankkonto hinter der App. Hat der Kunde die App oder die Bank gewechselt,
    schlägt es fehl. Beträge auf 5 Rappen runden.
  - ⚠️ **Erstattet werden kann nur, wenn genug Guthaben im zahls-Konto liegt.**
    Aufladen geht nur per Banküberweisung über ein Support-Ticket, **mindestens 200**
    CHF/EUR. Eine einmal durchgeführte Erstattung lässt sich nicht stornieren.
- **Auszahlung:** **monatlich am 31. Tag**, enthalten sind E-Commerce-Zahlungen älter
  als 8 Tage. In der Einstellung steht die Häufigkeit nur als Text, eine Auswahl wird
  nicht angeboten. Auszahlungskonten: CHF auf ein Schweizer Konto, EUR auf ein
  deutsches Konto. Guthaben heute überall 0.00, noch nie eine Auszahlung.

**Folge für die Vorbestellung:** Läuft die Vorbestellung über ein Monatsende, ist das
Geld bei Fristende schon ausgezahlt. Für eine Sammelerstattung müsste es dann erst
wieder eingezahlt werden. Möglichkeiten: die Frist so legen, dass sie **vor** dem
nächsten 31. endet und die Erstattung vor der Auszahlung läuft; **zahls fragen**, ob sich
die Auszahlung für die Zeit der Vorbestellung aussetzen lässt; oder die Einzahlung
vorher einplanen. Quelle:
docs.payrexx.com/merchant/zahlungen/funktionalitaeten/rueckerstattung.

### Shop-Befund 08.11.2026 (nur lesend gemessen)

- WooCommerce 10.9.4, WordPress 7.1.4, **13 aktive Plugins** (CLAUDE.md nennt 9 — veraltet):
  classic-widgets, code-snippets 3.9.6, duplicate-post, fluent-smtp, honeypot, https-redirection,
  instant-images, polylang, woo-multi-currency (CURCY) 2.2.15, woocommerce, wordpress-importer,
  wp-super-cache, zahls-ch-payment-gateway 2.0.7. Inaktiv: akismet, divi-builder, vod-infomaniak,
  woocommerce-gateway-stripe. **Kein Vorbestell-Plugin.**
- Zahlwege: nur `zahls` aktiv („Kreditkarte, TWINT und Mobile Pay"); bacs, cheque, cod aus.
- Webhooks: id 2 `order.updated` → `connector.api.podos.io/v1/woocommerce/orderUpdated`,
  id 4 `order.updated` → `onefam.ch/api/woo/webhook`, beide aktiv. **PodOS bekommt jede
  Bestellung**, auch künftige Vorbestellungen. Kein PodOS-Plugin im Shop.
- Albanien POD: Shirt 3168 (82 Variationen), Sweater 2722 (94), Hoodie 2681 (84), alle
  `publish`, XXS–5XL, 9–10 Farben. Keine PodOS-Kennung in den Produkt-Metadaten sichtbar.
- Wartelisten: Shop-Länderliste `Albania` **confirmed 0**; onefam.ch `waitlist` confirmed 0,
  pending 0, `alt` 2. **Beide Listen sind leer.**
- Pool-Webhook: unbekannte `product_id` → Kosten über `defaultCogsPct` bzw. 0 → zu hohe
  Pool-Gutschrift. Für Vorbestellprodukte vorher `product_costs` per neuer Migration füllen.

## 🎬 26.10.2026: Hero-Video und Ladezeit im Mobilfunk

**Video steht bis zum Scrollen** (Labi, Safari privat am Mac und iPhone):
- Mac/Safari: behoben mit mehrfachem play()-Anstoss + Videos ohne Tonspur (Originale mit Ton
  in `onefam-material/videos/hero-original-mit-ton`). webm 10,6 → 9,5 MB, mp4 18,8 → 17,7 MB.
- iPhone (iOS 18.7): mit einer Messroute (`?diag=1`, wieder entfernt) gemessen — iOS lädt das
  Video **gar nicht** (src leer, networkState 0) und lehnt jedes play() mit `NotAllowedError` ab,
  bis der Bildschirm berührt wird. Auf aimeleondore.com genauso → **Sperre des Geräts**, nicht
  der Seite. „Bewegung reduzieren" aus: keine Änderung. **Bestätigt:** Auf einem anderen
  iPhone 13 startet das Video sofort — es liegt nur an Labis Gerät (Update auf iOS 27.2 läuft). Das 1-px-Scrollen als Gegenmittel hat nichts gebracht, ist raus.

**Ladezeit im Mobilfunk** (gemessen: Handy 393 px, 5 Mbit/s, 150 ms, 25 s):
- `philosophy-bg.svg` wog 3,3 MB (PNG 4096 px darin) und lud sofort als CSS-Hintergrund
  (fertig nach 9,4 s). Jetzt `marmor-bg.webp`, 60 KB, fertig nach 1,4 s; Vergleich PSNR 53 dB.
  Original in `onefam-material/designs/marmor-hintergrund`.
- Handy bekommt `hero-mobil.mp4` (960 × 540, H.264 CRF 28, 4,4 MB) über `<source media>`.
- Bilder gesamt am Handy: 2'611 KB → 225 KB.

## 🏢 20.10.2026: Infomaniak geprüft — Verträge, DMARC, loco-motive.ch

**Verträge zur Auftragsverarbeitung jetzt vollständig** (Infomaniak, Resend, Supabase) in
`~/Projekte/onefam-material/vertraege/` mit `LIESMICH.md`. Infomaniak-DPA im Manager unter
Einstellungen → Legal certificates → „Generate the DPA“ auf Labinot Bajrami erzeugt (8 S., FADP
Art. 9 / DSGVO Art. 28, gültig ohne Unterschrift, 2026-10-20); dazu Nutzungsbedingungen und die
Bedingungen für Webhosting, My WordPress Site, Mail und Domains. Kontoadresse bei Infomaniak war
„4058 **Baser**“ → auf „Basel“ korrigiert (Labi hat dabei der Nutzungsbedingungs-Klausel des
Formulars zugestimmt), DPA neu erzeugt.

**DMARC-Berichte** (8, von Infomaniak, 26.07.–19.09.2026, an info@onefam.ch): `@onefam.ch` 9 Mails,
alle DKIM **und** SPF bestanden, nur Infomaniak-Server (u. a. 45.157.188.23 = INFOMANIAK-NETWORK) —
**kein Missbrauch**. `@shop.onefam.ch` 26.–27.07.: 5 Mails abgewiesen (ohne Signatur, Shop-Anfang,
vier Tage nach Einrichtung) — seither keine mehr. DNS heute: `onefam.ch` SPF nur
`include:spf.infomaniak.ch`, DMARC `p=none`; `send.onefam.ch` SPF `amazonses.com` (Resend);
`_dmarc.shop.onefam.ch` gibt es nicht mehr. Später erwägen: `p=quarantine`.

**loco-motive.ch** wird gebraucht: Der QR-Code auf den alten Visitenkarten zeigt auf
`loco-motive.ch/connect`. Gemessen: `http://loco-motive.ch/connect` → 308 https → 307 (Vercel-
Domain-Weiterleitung) `onefam.ch/connect` → 308 (`vercel.json`) `onefam.ch/` → 307 `/de` → 200.
Bezahlt bis **08.11.2028** (CHF 32.05 für 3 Jahre, 25.10.2025). Hosting bezahlt 17.08.2026 (TWINT)
bis 19.08.2027, onefam.ch registriert 03.06.2023, verlängert jeweils Anfang Juni. Neue IBAN von
Infomaniak (altes Konto zu seit 15.10.2026) betrifft nur manuelle Überweisungen.

## ✒️ 19.10.2026: Zwei Schriften statt drei, Geschichte in EB Garamond

In der Vorschau (Zweig `vorschau-schrift`, nur lokal) gegen „heute" und „zwei Schriften" gewählt:
- Erzählung bei „Warum" in EB Garamond, 21 px, Zeile 1,6, Weiss 85 % — wie ein Brief neben dem
  Sofortbild. Alles Sachliche bleibt Satoshi.
- Satz „Menschen vergessen, was sie gekauft haben. Aber nie, wo sie dazugehört haben." in allen
  vier Sprachen gestrichen (Labi: „wirkt so komisch generiert" — er stammte von Claude, 17.10.).
  „Nicht lauter. Echter." folgt direkt auf „Daraus wurde OneFam." (24 px statt Satz + 32 px).
- Cabinet ganz raus aus allen öffentlichen Seiten: Zitatzeichen der Philosophie (Garamond-„,
  104 px), Handymenü (Garamond 32 px), Fusszeilen-Claim (Garamond 20 px, normal geschrieben wie
  im Hero, ausgeglichen), FAQ-Fragen (Satoshi 500 — in der Vorschau übersehen, nachgezogen).
  Gemessen: auf der Startseite nur noch zwei Schriften (Garamond 21 Elemente, Satoshi 74).
- Fliesstext: Zeilenabstand 1,75 statt 1,625, Laufweite 0.012em (hell auf Schwarz wirkt
  Text fetter und enger).

## 📷 19.10.2026: Echtes Sofortbild statt erzeugtem Bild bei „Warum"

Das Bild bei „Warum wir das machen" war mit Higgsfield Soul 2 erzeugt (Juli 2026) — neben der
Geschichte „kleine, handverlesene Treffen" las es sich wie ein Beleg von damals. Ersetzt durch
ein echtes Sofortbild von einem der Abende: zwei Freunde, Arm in Arm (einer ist Labi, der
andere ist einverstanden; das Original-Sofortbild hat er). Quelle: Handyfoto 999 × 1775
(WhatsApp-verkleinert), Rahmen oben/rechts abgeschnitten → Foto unverändert ausgeschnitten,
Rahmen neu gesetzt (Instax mini 46:62), 3,2° gedreht, dunkler Schatten — dieselbe Bildsprache
wie die Ansichtskarte. `public/assets/why-sofortbild.webp` (1000 px, 90 KB); `why-nacht.jpg`
entfernt (in Git-Historie). Alt-Text neu in allen vier Sprachen. Bei 1440 px 420 px breit,
bei 390 px 343 px, keine seitliche Scrollleiste.
Verworfen, mit Grund in `~/Projekte/onefam-material/designs/sofortbild-warum/LIESMICH.md`:
Kuss-Foto (07.05.2020), IMG_4438 (28.02.2021, Fluchtwegplan eines Lokals im Lockdown) und das
Gruppen-Sofortbild (Zigaretten, Aschenbecher, Spiegelung). Weiter gesucht: Bilder von Abenden
mit Frauen, ohne Zigaretten — für „Ein Raum…" und den Family Code.

## 🏞 18.10.2026: Ansichtskarte über der Vision

Über „Irgendwann reisen wir gemeinsam." steht jetzt eine Ansichtskarte: gedeckter langer Tisch
am Hafen, Stühle warten auf Gäste. Higgsfield, GPT Image 2.5, high, 2k, transparent — 2,75 Credits
für zwei Entwürfe (Guthaben danach **≈ 93 Credits**). Labi hat sie gegen „drei Karten" (Hafen,
Bergpass, Altstadt) gewählt. Keine Schrift, kein Ortsname (die Vision verspricht kein Ziel).
Nachbearbeitet: (1) Schatten des Modells war hellbraun → auf #0A0A0A ein Leuchten (Glow ist
unerwünscht) → Schattenpixel schwarz; (2) Original war das bunteste Bild der Seite (Sättigung
0,46 / Helligkeit 0,65) → Fassung „Mitte" 0,35 / 0,55, wie das Foto „Warum" (0,35).
`public/assets/vision-karte.webp` (1600 px, 306 KB), `alt=""` (schmückend). Ausgeliefertes Bild
gegen beide Fassungen gemessen: es ist die neue. Quellen und Vergleich:
`~/Projekte/onefam-material/designs/ansichtskarten-vision/`. **Echte Fotos** (Treffen aus der
Corona-Zeit) sucht Labi noch heraus → `~/Downloads/onefam-fotos`; Einwilligung erkennbarer
Personen beachten.

## 🧵 18.10.2026: Startseite „Roter Faden" — neu geordnet statt gekürzt

**Etiketten einheitlich Gold (am selben Tag):** Die kleinen Etiketten über den Überschriften
waren uneinheitlich (Family Code Gold, Philosophie 12 px hellgrau, die übrigen grau). Labi
befürchtete, dass man sie übersieht; in der Vorschau (Zweig `vorschau-etiketten`, nur lokal)
gegen „alle Grau" gewählt. Jetzt alle sieben: Gold, 14 px, halbfett, Laufweite 0.22em —
wie vorher nur „Code of Conduct". Grau wäre auf der hellen Büste der Philosophie fast
verschwunden. Hero-Kicker „Woher kommst du?" unverändert Gold. Bei 390 px in DE/EN/FR/ES
jedes Etikett einzeilig, keine seitliche Scrollleiste.

**Überschriften als Aussagen (am selben Tag):** Die drei Etiketten-Überschriften sind jetzt
Aussagen, das Etikett steht klein darüber (`label`). Wer nur Überschriften liest, liest die
Geschichte: Raum → Gefühl → Zeichen.
- „Was ist OneFam?" → **„Ein Raum, in dem man sich nicht erklären muss."** (EN „A space where
  you don't have to explain yourself.", FR „Un espace où l'on n'a pas à s'expliquer.", ES „Un
  espacio donde no tienes que explicarte.")
- „Warum wir das machen" → **„Ein Gefühl, das überallhin mitkommt."** (EN „A feeling that goes
  everywhere with you.", FR „Un sentiment qui t'accompagne partout.", ES „Un sentimiento que
  te acompaña a todas partes.")
- „Häufige Fragen" → **„Was du wissen solltest."** (EN „What you should know.", FR „Ce qu'il
  faut savoir.", ES „Lo que deberías saber.") — bewusst nicht „Kein Kleingedrucktes" (Regel 7).
- Herkunft: „nicht erklären müssen" aus dem Family Code (lange Fassung), „überallhin" aus der
  Geschichte. `max-w-[22ch] text-balance`: alle drei in allen Sprachen 1–2 Zeilen bei 1440
  und 390 px (mit 18ch stand „muss." allein in Zeile 3).

Labis Einwand: Kürzen ist nicht das Ziel, der Besucher soll den roten Faden verstehen. Die
Kürzungs-Zahl war ohnehin falsch gemessen (sichtbar 578 statt 1'029 Wörter, eingeklappte
Texte mitgezählt — korrigiert in `docs/REFERENZ-brandsite.md`). Neue Reihenfolge, in der
Vorschau (Zweig `vorschau-kuerzen`, nur lokal) gewählt: Hero → Was ist OneFam → Warum →
Stücke → Philosophie → Family Code → Vision/Reise → FAQ → Join. Die beiden Kacheln unter
„Was ist OneFam?" sind aufgelöst, nichts gestrichen: „Tiefe statt Small Talk" (doppelt
mit dem Family Code) hängt als Satz am Intro, „Haltung statt Fassade" steht als
`product_bridge.haltung` bei den Stücken — alle vier Sprachen. Abstand „Was ist OneFam?" →
„Warum" von 256 auf 128 px (gemessen 128–140 px). Lokal geprüft: Reihenfolge und Texte
DE/EN/FR/ES, 390 px ohne seitliche Scrollleiste.

## 🔤 18.10.2026: Startseite in EB Garamond — „edel" nach Messung

Fünf Referenzen (Aimé Leon Dore, Casablanca, Bode, Soho House, Patek Philippe) gegen
onefam.ch vermessen → `docs/REFERENZ-brandsite.md`, Skript `tools/referenz-messen.js`.
Labi hat in einer Vorschau (Zweig `vorschau-edel`, **nur lokal, nicht gepusht**) die
Variante „Serife mit EB Garamond" gewählt. Auf `main`: Schrift `app/fonts/EBGaramond-*.woff2`
(Fontsource 5.3.0, Latin, OFL), Token `font-serif`; Hero, alle h2/h3 der Startseite,
Zitat und Pointe in EB Garamond 400; Textspalten 31rem/28rem. Gegen die Vorschau
nachgemessen (60 Elemente, 1440 und 390 px). Am selben Tag auch die Unterseiten: h1 von `/join`,
Bestätigen/Abmelden, Login, Mein Bereich, AGB/Datenschutz/Impressum (dort auch die
Abschnittstitel) und die Erfolgsmeldungen der Formulare — alle 200, angesehen. Cabinet nur
noch in Menü, Fusszeilen-Beschriftung, geparkten Voting-Bausteinen. Offen: Abschnitte
kürzen nicht entschieden; Shop folgt später.

## ✉️ 18.10.2026: Warteliste onefam.ch mit doppelter Bestätigung

**Vorher:** `/join` trug jede Adresse sofort ein — auch fremde. Die Datenschutzerklärung
versprach einen Abmeldelink „in jeder E-Mail", den es nicht gab. Labis Vorgabe: „es braucht
überall die doppelte Bestätigung". (Der Shop hat sie seit Juli, Snippet 18.)

**Jetzt:** Eintragen → Zeile `status='pending'` + Mail (Resend, Sprache der Seite) → Klick →
`/[locale]/join/bestaetigt` setzt `confirmed`. Abmelden über `/[locale]/join/abmelden` mit
**Knopf** (nicht beim Aufruf — Virenscanner öffnen Links vorab), löscht die Zeile ganz.
Link gilt 30 Tage, unbestätigte Zeilen werden bei jeder Eintragung aufgeräumt, gleiche Adresse
frühestens alle 10 Minuten eine neue Mail. Antwort ist immer „schau in dein Postfach", auch
für schon Bestätigte (keine Auskunft, wer drin ist). Versandfehler wird gemeldet.
Dateien: `app/actions/join.ts`, `lib/warteliste.ts`, `lib/email/send.ts`
(`sendWaitlistConfirmEmail`), `app/[locale]/join/{bestaetigt,abmelden}/page.tsx`,
`components/WaitlistForm.tsx` (Sprache als verstecktes Feld), Texte `waitlist`,
`waitlist_mail`, `waitlist_seiten` in allen vier Sprachen, Datenschutz §6 ergänzt (Stand
„Oktober 2026").

**Migrationen:** `0017` (Spalten `status/lang/confirm_token/token_sent_at/confirmed_at/
unsub_token`) **am 18.10.2026 per Supabase-MCP angewendet** — gemessen: alle 12 Spalten da,
die 2 Altzeilen (03.08. und 07.09.2026) stehen auf `alt` (nie bestätigt → nicht anschreiben).
`0018` (öffentliche Einfüge-Policy weg) **nach dem Deploy am 18.10.2026 angewendet** —
gemessen: 0 Policies, RLS an; ein anonymer POST auf `/rest/v1/waitlist` mit
`status: confirmed` antwortet **401**. Deploy live nach 45 s (Push `7b9afdd..6af7b57`):
`/join` DE/EN/FR/ES mit neuen Texten, `/de/join/bestaetigt` und `/join/abmelden` 200.
`EMAIL_FROM` in Vercel von Labi neu gesetzt (Anzeige „Updated just now", Production;
Wert geschützt, nicht lesbar).
**Echter Test durch Labi, 18.10.2026 (Gmail, DE, mit Name):** Mail verschickt 22:55:12 UTC,
Absender „OneFam", im **Posteingang** (nicht Spam); bestätigt 22:55:49 (37 s) → Zeile
`confirmed`, Abmeldetoken da; danach über den Mail-Link abgemeldet → Zeile **vollständig
gelöscht**, in der Tabelle nur noch die 2 Altzeilen (`alt`). Damit ist auch `EMAIL_FROM`
belegt.
**Resend-Protokoll (nachgeprüft 18.10.2026):** Preisseite resend.com/pricing, Zeile „Data
retention": **30 Tage** auf Free, Pro und Scale (Enterprise „Flexible"). Die API hat **keinen
Endpunkt zum Löschen** einer verschickten Mail (nur abrufen, auflisten, geplante ändern oder
abbrechen). Inhalte gar nicht speichern geht nur als Zusatz für **50 $/Monat**, und erst ab
einem Monat Pro/Scale und mehr als 3 000 Mails. Folge: Bestätigungsmails — auch die von
Abgemeldeten — liegen 30 Tage bei Resend. Für die Anwaltsprüfung: Datenschutzerklärung nennt
nur „ein Dienstleister"; AV-Vertrag (DPA) von Resend herunterladen (Doku
`knowledge-base/downloading-documents`). Eine Vergleichsseite (nuntly.com) nennt 3 Tage —
widerspricht der offiziellen Preisseite, nicht übernommen.

**Lokal getestet** (Produktionsbau, synthetische Zeile `@example.invalid`, danach über die
Abmeldeseite gelöscht, 0 Reste): falscher Token → „funktioniert nicht"; richtiger →
„Willkommen in der Fam.", Zeile `confirmed`; zweiter Klick → „schon dabei"; EN-Pfad ohne
Präfix geht; 31 Tage alt → „abgelaufen"; Abmelden FR ungültig / DE Frage + Knopf → gelöscht →
ES „Te has dado de baja". **Nicht lokal getestet: der Mailversand selbst** (bräuchte eine
echte Adresse).

**⚠️ Vor dem Push prüfen:** In Vercel muss `EMAIL_FROM` eine Adresse auf `onefam.ch` sein
(DNS hat die Resend-Einträge: `resend._domainkey`, `send.onefam.ch`). Steht dort noch
`onboarding@resend.dev`, liefert Resend nur an den Kontoinhaber — alle anderen bekämen
„Wir konnten dir gerade keine Mail schicken". Claude kann die Variablen nicht lesen (403).

**Shop-Fusszeile (18.10.2026):** Das Feld „Subscribe To Our Emails / Newsletter abonnieren"
war tot — kein `<form>`, kein Skript; wer eine Adresse eintrug, dem passierte nichts. In
Snippet 11 in allen **25** Seitenvorlagen ersetzt durch einen Knopf `<a class="pill"
href="https://onefam.ch/join">Join the Fam →</a>` unter der Überschrift „Be part of it"
(neuer OF_I18N-Schlüssel in allen 25 Kopien: DE „Sei dabei", FR „Fais-en partie", ES „Forma
parte"). Snippet 11: 2 545 647 → **2 555 787**, nach Neuladen gemessen, aktiv. **Keine
Sicherung im Browser** (localStorage voll) — rückgängig über die drei festen Ersetzungen.
Live ausgeloggt: 10 Seiten (`/`, `/de/`, `/fr/`, `/es/`, `/shop-by-country/`, `/albania/`,
`/about-us/`, `/privacy-policy/`, `/contact-us/`, `/onefam-logo/`) alle 200, Knopf da, Feld weg.

**Shop-Startseite (18.10.2026), Snippet 11 → 2 548 484** (nach Neuladen gemessen, aktiv):
„Four countries are ready — more will follow." entfernt (Labi: „man sieht ja, was da ist");
FAQ Währung jetzt nur CHF/EUR (vorher „EUR, PLN, CZK, DKK und NOK" — gibt es nicht); FAQ
Support „wir antworten innerhalb von 48 Stunden" (je 25 OF_I18N-Kopien + FAQ-Daten);
Kartentitel der Startseite übersetzt über `ofFeatName()` + `window.OF_NACHTRAG` (DE
„Albanien Hoodie", FR „Albanie/Argentine/Andorre", ES „Afganistán") — die Daten in `feat`
bleiben englisch, weil `ofLink()` und die Preise darüber laufen. Live gemessen DE/EN/FR/ES:
Links und Preise unverändert (CHF 75/65/40/75), keine Fehler.
**Zweite Runde Shop-Startseite (18.10.2026), Snippet 11 → 2 565 557** (nach Neuladen, aktiv),
Labi hat Weg **B** gewählt (bei 21 Ländern bleiben): FAQ „Wohin" nennt „derzeit 21 Länder"
statt „ganz Europa"; „Lieferzeit" ohne USA und „weitere internationale Ziele"; „Versand"
mit den echten Pauschalen aus den WooCommerce-Zonen (DE CHF 7 · AT/BE/CZ/DK/FR/IT/LI/LU/NL/
PL/ES 12 · HR/EE/LV/LT 16 · CH/GB 18 · FI/NO/PT 26, „in deiner Währung im Warenkorb");
„Zahlungsarten" = zahls.ch mit Visa, Mastercard, TWINT, Apple Pay, Google Pay, PostFinance
(so im einzigen aktiven Gateway `zahls` beschrieben); info@onefam.ch in „Ändern", „Defekt",
„Support"; „weiß" → „weiss" (2×); „Nur ein Zeichen. Trag deins." (EN „Wear yours.", FR
„Porte le tien.", ES „Lleva el tuyo."). Live DE/EN/FR/ES gemessen: 10 FAQ, keine USA, 3×
info@, keine Fehler.
**Über-uns-Seite Shop (18.10.2026), Snippet 11 → 2 562 682** (nach Neuladen, aktiv), alle vier
Sprachen (je 25 OF_I18N-Kopien + englische Quelle): Versprechen „gemacht wird, wofür sich genug
Leute eintragen" → „je mehr sich für ein Land eintragen, desto eher kommt es" (wie die
Wunschwand); unter „Worauf wir gebaut sind" erst das Fundament, dann die Mitbestimmung;
„in Albanien liegt der Doppeladler mitten im Lachen" → „ein Gesicht, das lacht — und in seinem
Lachen liegt die Flagge deines Landes" (Labi: gilt für jedes Land); „der Person, die es teilt"
→ „jemandem mit derselben Herkunft"; „One Family." → „One Fam."; kurzer Strich → langer.
Live DE/EN/FR/ES gemessen, keine Fehler. Die Albanien-Seite behält ihren eigenen Satz „Der
Doppeladler liegt mitten im Lachen" — dort ist er richtig.

**Kontaktseite Shop (18.10.2026), Snippet 11 → 2 576 954** (nach Neuladen, aktiv): Einleitung
nennt info@onefam.ch und „Wir antworten innerhalb von 48 Stunden" (25 OF_I18N-Kopien + Quelle);
Meldung nach dem Absenden ebenfalls 48 Stunden statt „ein bis zwei Werktage" (MSG.ok im
Formularskript); Feld „Nachricht *" mit Sternchen (neuer Schlüssel „Message *", 25 Kopien);
Datenschutz-Hinweis unter dem Formular per Skript mit Link je Sprache (`/privacy-policy/`,
`/de|fr|es/privacy-policy/`, alle 200). Live DE/FR/ES gemessen. Nicht abgeschickt (wäre eine
echte Nachricht). **Für die Anwaltsprüfung:** Die Datenschutzerklärung des Shops ist eine
allgemeine Vorlage — sie nennt „Contact details" und „Contact Us", aber das Kontaktformular
nicht eigens.

**Seite „Nach Land shoppen" (18.10.2026), Snippet 11 → 2 576 969** (nach Neuladen, aktiv):
Satz über der Wunschwand ohne „NN Länder sind fertig" (KT, alle vier Sprachen, einheitlich
langer Strich); Fenstertext kürzer und gleich wie die Wand: „Trag dich ein und sag uns, dass
du CC willst. Je mehr ihr seid, desto eher kommt es — und du erfährst es zuerst." (WTXT.i,
FR ohne männliche Form: „tu le sauras en premier"). Live DE gemessen inkl. Artikel („die
Türkei"); FR/ES im Code geprüft (die Seite wählt die Sprache über das Cookie `ofl`, das im
Browser auf DE steht). Unbewohnte Gebiete (Antarktis u. a.) bleiben auf Labis Wunsch drin.

**Albanien / Produktseiten (18.10.2026):**
- **Snippet 26** „Kopf-/Fusszeile auf Shop-Seiten" (von Labi freigegeben): auch dort war das
  Newsletter-Feld tot (Produkt, Warenkorb, Konto). Die Fusszeile steckt base64-kodiert im
  Code (Block 2 von 11); entschlüsselt, Feld durch „Sei dabei" + Knopf „Join the Fam →" auf
  onefam.ch/join ersetzt, wieder kodiert (Rundweg geprüft). Übersetzungen „Sei dabei" in den
  Wortlisten en/fr/es ergänzt. 48 885 → **49 524**, aktiv. Live: Produktseite DE/FR/ES
  („Sei dabei" / „Fais-en partie" / „Forma parte"), `/warenkorb/`, `/mein-konto/` — Knopf da,
  Feld weg. (`/cart/`, `/my-account/` sind 404 — die Seiten heissen deutsch.)
- **Snippet 68** „Produkttexte je Motiv (T8)": „Bangladesch - GOTS" → „Bangladesch — GOTS"
  (3×, Shirt/Sweater/Hoodie, nur DE), Länge unverändert 71 053, aktiv. Die Texte stehen
  bewusst im Snippet und nicht im Produkt — PodOS überschreibt Produktbeschreibungen.
- **FAQ Lieferzeit** an Versandrichtlinie und Produktseite angeglichen: „2–4 Werktage
  Produktion, danach 1–3 Werktage Versand; CH/GB/NO Zollabfertigung kann Zeit dazugeben"
  (vorher 2–5 + bis 8). Snippet 11 → **2 566 238**, nach Neuladen, aktiv.
- Länderseite Albanien unverändert gut. Farbnamen (Heather Grey usw.) bleiben englisch —
  Herstellernamen Stanley/Stella. Rückgabe-Ausschluss in „Versand und Rückgabe" → Anwalt.

**⚠️ Bei der Umstellung auf Siebdruck/Stick** (Labi 18.10.: „kein POD, nur Vorbestellung und
limitierte Anzahl") ist die FAQ „Lieferzeit" („Jedes Teil wird auf Bestellung gefertigt,
2–5 Werktage") falsch und muss neu geschrieben werden — ebenso AGB/Widerruf für
Vorbestellungen. Heute noch nicht geändert, weil der Shop derzeit noch über PodOS liefert.
~~**Offen — Liefergebiet:**~~ (erledigt mit Weg B) Labi sagte „weltweit", WooCommerce verkauft aber nur an **21
Länder** (`woocommerce_allowed_countries = specific`; Zonen DE 7 · Kern/West-EU+LI 12 ·
Ost-EU/Baltikum 16 · CH/UK 18 · FI/NO/PT 26; Restwelt-Zone ohne Methode). FAQ „Wohin liefert
ihr?" (nennt 21 Länder, aber „ganz Europa") und „Lieferzeit" (nennt USA) widersprechen sich —
**nicht geändert**, bis entschieden ist, ob der Shop wirklich weltweit öffnet.
**Verträge** abgelegt in `~/Projekte/onefam-material/vertraege/` (Resend-DPA signiert,
Supabase-DPA + TIA, LIESMICH.md).

**Join-Texte (18.10.2026), alle vier Sprachen:** „Hier fängt es an. …" statt „OneFam wächst
gerade erst."; Knopf „Ich bin dabei" / „I'm in" / „J'en suis" / „Me apunto" statt
„Auf die Warteliste"; „Kein Kauf nötig" auf /join nur noch einmal (Liste: „Kostenlos und
ohne Kaufpflicht"; der Hinweis unter dem Knopf nur noch in der kurzen Fassung auf der
Startseite); Meta-Beschreibung ohne Doppelung. Login-Hinweis bleibt (Labi: Mitbestimmung
soll von Anfang an dabei sein).

## 🗂 17.10.2026: Nachträge aus der Auswertung aller 26 Chats

Alle Chats vom 14.06. bis 17.10.2026 wurden vollständig ausgewertet und mit `docs/`
abgeglichen. Das Ergebnis liegt **nur lokal** in `docs/privat/GESAMT-alle-chats.md`
(Ordner in `.gitignore`, weil das Repo öffentlich ist und die Auswertung Bank-, Rechnungs-
und Privatdetails enthält). Teil A dort listet je Chat, was in keinem Dokument stand.
Hier das, was für die Arbeit zählt:

**Korrigiert (an Ort und Stelle, mit Vermerk):**
- „Die Schweiz ist der Heimatmarkt“ (Abschnitt Basiswährung) — Labi hat das am 08.09.
  zurückgewiesen; durchgestrichen und richtiggestellt.
- Werbevideo: gültig ist **v20**, nicht v15; Higgsfield-Endstand **3 517 Credits** nach v19,
  nicht 3 937.
- Diese Hauptüberschrift stand noch auf 08.10.2026.
- `docs/deploy-vercel.md`: Adresse ist `webseite-one-fam.vercel.app` (mit Bindestrich), 3×.
- `docs/handover-shop-pool.md` verwies auf zwei gelöschte Shopify-Dokumente.

**⚠️ Material liegt nicht mehr in `~/Downloads`** (Aufräumen 11.10.2026, geprüft 17.10.):

| alt | neu |
|---|---|
| `~/Downloads/onefam-eps` | `~/Projekte/onefam-material/designs/onefam-eps` (253 × .eps, 215 MB) |
| `~/Downloads/loco-motive_Logo_rgb_flags_final 2.pdf` | `~/Projekte/onefam-material/docs/…` |
| `~/Downloads/onefam-werbung` | `~/Projekte/onefam-material/werbung/onefam-werbung` |
| `~/Downloads/Designs`, `One Fam Fonts` | `~/Projekte/onefam-material/designs/…` |
| `~/Downloads/OneFam Mockups` | `~/Projekte/onefam-material/mockups/…` |
| `~/Downloads/OneFam_Margenrechner_20260807_1.xlsx` | `~/Projekte/onefam-material/kalkulation/…` |
| `~/Downloads/OneFam_Stickfassung_1-5mm_Uebersicht.pdf` | `~/Projekte/onefam-material/stickerei-druck/…` |

Nachgezogen: `CLAUDE.md` (Regel 14) und die Standardpfade in `tools/motiv-finden.py`,
`tools/sieb-messen.py`, `tools/stickfassung/lauf_alle.py`. Die **älteren Abschnitte dieser
Datei nennen weiter die alten Pfade** (22× `onefam-werbung` allein) — beim Lesen umdenken.
Nicht gefunden: `~/Downloads/REALLY_FROM_albanien_v20_wortmarke-verlauf.mp4`.
Die frühere Zählung „254 Dateien“ (22.09.) enthielt eine Nicht-EPS-Datei; heute 253 EPS.

**Bisher nirgends festgehalten:**
- **Liechtenstein** (08.09.): Versandpauschale 12 CHF (Schweiz 18), Hoodie im Warenkorb
  87 CHF (Schweiz 93), Shirt 52 CHF (58). Shirt-King rechnet Liechtenstein wie Österreich,
  5,70 / 7,72 EUR. **Offen:** ob Liechtenstein einfuhrseitig wie die Schweiz behandelt wird.
- **Geldspielrecht** (22.06., ausdrücklich keine Rechtsberatung): Geldspiel nach Art. 3 BGS
  = Einsatz + Gewinn + Zufall. Ist eine Auslosung an einen Kauf gekoppelt, gilt der Kaufpreis
  als Einsatz — **ein Opt-in ändert daran nichts**, auch nicht, wenn der Preis aus eigenem
  Gewinn oder über einen Verein kommt. Wege: Gratisteilnahme gleichwertig ohne Kauf (das ist
  `/join`), oder Kleinlotterie über Verein mit kantonaler Bewilligung (Art. 33 ff. BGS, nur
  gemeinnützig). Empfehlung damals: Shop und Verein trennen, **vor Launch
  Unterstellungsanfrage bei der Gespa**, Anwalt für Geldspielrecht. → gehört zur
  Anwaltsprüfung, bevor Auswahl oder Voting zurückkommen.
- **Supabase pausiert im Gratis-Tarif von selbst** (20.07.2026: `INACTIVE`, Neustart über
  `restore_project` ~5 Min.). Kann wieder passieren, wenn die Seite länger ohne Zugriffe ist.
- **`components/Countdown.tsx`** stammt aus der Voting-Zeit (15.06.), wird nirgends
  eingebunden. CLAUDE.md lehnt Countdown-Timer ab — liegt geparkt wie `HowItWorks` & Co.
- **Git, 24.09.2026:** Gegenstelle `kaito` entfernt (Repo „not found"), seine Zweige als Tags
  `archiv/kaito-fix-width-overflowing` (`1bb9a19`) und `archiv/kaito-overflow-fix` (`c7c45fe`);
  `claude/brave-ritchie-fwnlgw` und fünf alte Zweige gelöscht. **Tags lösen bei Vercel keinen
  Bau aus, Zweig-Pushes eine Vorschau.**
- **Druck, aus der Printful-Recherche (08.09.):** DTF-Aufpreis bei Printful ~1,25 $;
  US-Alternativen Lane Seven, Los Angeles Apparel. Öffentlicher Siebdruck-Richtwert
  (21.09.): ab 50 Stück 3,10 € für eine Farbe.
- **Kirgisistan:** Übergabe nennt 18,6 %, die CSV 16,8 % — ungeklärt.
- **Python-Umgebung für die Bildmessung** (25.09.: numpy 1.26.4, cv2 4.11.0, skimage 0.24.0)
  lag im flüchtigen Sitzungsordner; ein fester Ort ist nie festgelegt worden.
- **Länder-Warteliste, offen:** Mehrfachwahl (2–3 Länder pro Person) nie entschieden. Ob die
  Datenschutzerklärung das 14-tägige FluentSMTP-Mailprotokoll nennen muss → Anwaltsprüfung.
- Zwei private Vorgänge aus OneFam-Chats gehören in `~/Dossiers`, nicht hierher.

**Labis Linie zu Käufern und Auswahl (17.10.2026, für die Anwaltsprüfung):** An der
späteren Auswahl für die gemeinsame Reise können **auch Nichtkäufer** teilnehmen und
gleichberechtigt zufällig ausgewählt werden. Käufer bekommen nur weiche Vorteile —
**Mitbestimmung beim Reiseziel**, aber **kein Geld und keine Bevorzugung**. Damit wäre der
Weg „Gratisteilnahme gleichwertig ohne Kauf" (Art. 3 BGS, siehe oben) gemeint. Die FAQ
„Bringt mir ein Kauf irgendeinen Vorteil?" widerspricht sich heute selbst („Nein" + Vorteil);
Vorschlag liegt bereit, **bewusst nicht eingebaut** bis zur Freigabe:
„Kein Geld, keinen Preis und keine Bevorzugung. Wer bei uns kauft, soll später mitbestimmen
dürfen, wohin die gemeinsame Reise geht – mehr nicht." Öffentlich bleibt es bis dahin bei
„keine Auswahl, keine Verlosung" (trust-first).

**Startseite überarbeitet (17.10.2026), alle vier Sprachen:** Philosophie neu („…Wer an dich
glaubt, bevor du es selbst tust, ist Familie.", Zeilen per `text-balance`); „Was ist OneFam?"
ohne „keine klassische Clothing-Brand"; Karten „Haltung statt Fassade." / „Tiefe statt
Small Talk."; „Warum wir das machen" mit „Menschen vergessen, was sie gekauft haben. Aber
nie, wo sie dazugehört haben." statt zwei Sätzen; Hero-Unterzeile ohne doppeltes „für
alle"; Fusszeile DE „Seiten / Rechtliches / Folge uns", „Start", „Über uns", „Häufige
Fragen" (FR/ES „À propos", „Sobre nosotros", „Réseaux"/„Redes"). Kopfzeile ebenso:
DE „Über uns", „Code", „Häufige Fragen", „Shop"; FR „À propos", ES „Sobre nosotros". Bei 800 px
(Umbruch zum Menü) gemessen: keine Überlappung, kein Zeilenumbruch, keine Querscrollbalken.

## 🆕 17.10.2026: Länderwunsch — EIN System, und zwar das im Shop

**Was passiert ist:** Am 17.10. wurde auf `onefam.ch/join` ein Länderwunsch-Feld gebaut
(Supabase `waitlist.country_wish`, Migration `0016`), gepusht und live gemessen. **Erst
danach** fiel auf, dass `shop.onefam.ch/shop-by-country/` dasselbe längst kann — Verstoss
gegen Arbeitsregel 1. Noch am selben Tag auf Labis Entscheidung wieder zurückgebaut:
Feld, Admin-Zählung, `lib/laenderwunsch.ts` und die Ergänzungen in Datenschutz und
Nutzungsbedingungen (alle vier Sprachen, Stand wieder „August 2026"). **Geblieben:**
„Nur deine E-Mail ist Pflicht" unter dem Formular (statt „Eine E-Mail, sonst nichts").

**Die Spalte `waitlist.country_wish` bleibt in der Datenbank** — angewendete Migrationen
werden nie geändert. Sie ist leer und ungenutzt; wer sie loswerden will, schreibt eine
neue Migration. `0016` lief über den SQL-Editor des Dashboards (der Supabase-MCP brach
am direkten SQL-Weg viermal mit „Connection terminated due to connection timeout" ab,
obwohl Projektabfragen gingen und REST antwortete — 200 in 7,0 s, später 0,48 s).

**Das Shop-System (gemessen 17.10.2026, nirgends sonst dokumentiert):**
- Jede nicht kaufbare Kachel ist ein `<button class="cotile soon">` und öffnet das
  Fenster `#csm`: Titel „<Land> – Bald verfügbar", E-Mail, Knopf „Ich will <Land>".
- `POST /wp-json/onefam/v1/waitlist` mit `{email, country, lang}` → **Bestätigungsmail
  (Double-Opt-in)**. Zähler: `GET /wp-json/onefam/v1/waitlist/count?country=<Name>` →
  `{ok, confirmed}`; angezeigt erst ab 10 Bestätigten. Ziel `WZIEL=50`, Text
  „Kommt, sobald sich 50 Leute eingetragen haben" — ein festes Versprechen.
- Danach Teilen-Knöpfe (WhatsApp, Telegram, Facebook, Link kopieren).
- Stand 17.10.: Kosovo, Albania, Germany, Switzerland, Turkey, Italy, Portugal je **0**.

**Umgesetzt 17.10.2026 in Snippet 11** („OneFam Seiten (Router v4 – final)", per REST mit
Nonce, zwei Speicherungen; Länge 2 533 425 → 2 536 665 → **2 536 796** Zeichen, nach jedem
Neuladen nachgemessen, aktiv). Sicherung des alten Codes im Browser von Labi:
`localStorage['of_sicherung_snippet11_17102026']` auf `shop.onefam.ch` (wp-admin).
1. Kachel-Abzeichen auf den Länderkacheln → **„Mitentscheiden"** / „Have a say" /
   „Participe" / „Participa". Neuer Schlüssel `"Have a say"` in allen **25** Kopien des
   Wörterbuchs `OF_I18N` (hängt hinter dem letzten Eintrag „Dinos el tuyo…"). Die
   Signature-Kacheln (`bald()`) behalten „Bald verfügbar" — dort sind es echte Produkte.
2. Fenster: Abzeichen ebenfalls „Mitentscheiden", Titel nur noch der Landesname (vorher
   „Kosovo – Bald verfügbar").
3. `WZIEL` **50 → 100** (Siebdruck ab 100 Stück je Motiv). Ziel- und Zählertext ohne
   Lieferversprechen: „Ab 100 Einträgen planen wir die Auflage." / „NN von 100 — ab 100
   planen wir die Auflage." (EN/FR/ES entsprechend). Auch der Teilen-Text versprach
   „dann kommt die Kollektion" → „je mehr wir sind, desto eher kommt es".
4. **Tiefenlink fürs Wunschfenster:** `https://shop.onefam.ch/shop-by-country/#wunsch-<name>`
   — `<name>` = englischer Name aus `data-n`, ohne Akzente, alles ausser a-z/0-9 → `-`.
   Beispiele: `#wunsch-kosovo`, `#wunsch-bosnia` (**nicht** bosnia-and-herzegovina),
   `#wunsch-turkey`, `#wunsch-curacao`, `#wunsch-antigua-barbuda`. Mit Sprachpräfix
   (`/de/shop-by-country/#wunsch-kosovo`) kommt das Fenster in der Sprache.

**Live gemessen** (ausgeloggt per curl + Chrome): `/shop-by-country/` 200, alle neuen
Stellen je 1×, ein „Coming soon"-Abzeichen übrig (Signature, gewollt); `/`, `/albania/`,
`/about-us/`, `/onefam-logo/` 200. Im Browser: DE Kosovo, FR Bosnien, EN Portugal,
DE Curaçao öffnen sich über den Link mit richtigem Abzeichen und Zieltext. **Falle beim
Messen:** Chrome übersetzt fremdsprachige Seiten selbst (`<html class="translated-ltr">`)
— dann stehen deutsche Texte auf `/es/`, ohne dass die Seite falsch ist.

**Zweite Runde 17.10.2026 — alle drei offenen Punkte erledigt (von Labi freigegeben):**

| Snippet | Länge danach | Was |
|---|---|---|
| 11 | 2 538 051 → **2 538 511** | Satz über der Wand ohne Versprechen („… je mehr ihr seid, desto eher kommt es"; EN/FR/ES auch in der ersten Hälfte auf „du entscheidest mit" angeglichen — vorher „is up to you"). Fenster: Landesname über `LN(c)` in der Sprache der Seite. Tiefenlink öffnet erst nach `DOMContentLoaded`. Datenschutz: neuer Abschnitt **„Country Waitlist"** vor „How We Disclose…", Datum **October 17, 2026** |
| 42 | 187 622 → 192 155 → **192 360** | Übersetzungen des neuen Abschnitts (FR siezt wie der übrige Rechtstext, ES duzt), neues Datum; dazu `window.OF_NACHTRAG=M` — die Ländertabelle war in der IIFE gekapselt, `T()` kannte darum keine Ländernamen |
| 18 | 17 426 → **18 401** | Teilen-Text der Bestätigungsseite ohne „dann kommt die Kollektion"; Mail-Betreff, Mail-Text und Bestätigungsseite nennen das Land übersetzt über `onefam_wl_land()` (liest `of_nachtrag_teil('kern')` aus Snippet 42, sonst englischer Name). Gespeichert und gezählt wird weiter der englische Name |

Gemessen: alle Längen nach Neuladen gleich Soll, alle aktiv, kein `code_error`. Live:
`/de/privacy-policy/` zeigt „Länder-Warteliste" an vierter Stelle mit drei Absätzen und
„Zuletzt aktualisiert: 17. Oktober 2026"; FR und ES ebenso übersetzt; EN-Quelltext
enthält den Abschnitt. Fenster: FR „Je veux Bosnie", DE „Ich will Türkei". Zähler
`confirmed: 0`, falscher Bestätigungs-Token → 410. Alle geprüften Shop-Seiten 200.
**Nicht getestet:** eine echte Anmeldung mit Mail — das hätte eine Mail an eine fremde
Adresse geschickt. Die Ländertabelle wurde stattdessen im Browser geparst (112 Länder,
Bosnia → Bosnie/Bosnien), und `onefam_wl_land()` fällt bei jedem Fehler auf den
englischen Namen zurück.

**Sicherungen** (Browser von Labi, `shop.onefam.ch`): `of_sicherung_snippet11_17102026`
(Stand vor allem) und `…_b` (vor der zweiten Runde). Für Snippet 42 schlug die Sicherung
fehl (Speicher voll) — die Änderungen dort sind reine Ergänzungen und lassen sich
gezielt herausnehmen.

**Dritte Runde 17.10.2026 — Artikel vor Ländernamen** („Ich will Türkei" → „Ich will die
Türkei", „Je veux Bosnie" → „Je veux la Bosnie", „I want Netherlands" → „I want the
Netherlands"). Liste `LA`, Schlüssel = englischer Name aus `GRID`: **DE 49** ganze
Akkusativformen (gebeugt: „die Vereinigten Staaten", „das Vereinigte Königreich"), **FR 199**
Artikel (le/la/l’/les; ohne Artikel bleiben 49 Inseln und Kleinstaaten wie Cuba, Malte,
Singapour), **EN 32** („the"), ES keiner. **Kosovo bewusst ohne Artikel** im Deutschen
(„der/das Kosovo" ist uneinheitlich, amtlich artikellos).
- Snippet 11 → **2 545 449** Zeichen: `LA` + `LNS(c)` für alle Sätze im Fenster (Titel bleibt
  ohne Artikel). Teilen-Überschrift umgestellt, sonst hiesse es „dass es die Türkei gibt":
  „Hilf mit, dass es OneFam für CC gibt" (EN/FR/ES entsprechend).
- Snippet 18 → **25 403** Zeichen: dieselbe Liste als Nowdoc in `onefam_wl_land()`, für
  Mail-Betreff, Mail-Text und Bestätigungsseite. FR-Artikel nur, wenn der Name aus der
  Ländertabelle übersetzt ist (sonst stünde „le Greenland"). Die Liste wurde beim Einbau
  **aus der live ausgelieferten Seite** gelesen — beide Kopien sind gleich. **Wer eine
  ändert, ändert die andere mit** (steht in beiden Kommentaren).
- Live gemessen: DE „Ich will die Türkei", „Ich will die Vereinigten Staaten", „Ich will
  Kosovo"; FR „Je veux l’Allemagne"; EN „I want the Netherlands". Alle Shop-Seiten 200,
  Zähler antwortet, falscher Token 410, kein `code_error`.
- **Echter Mailtest 17.10.2026, 18:05 (Labi, iPhone, Gmail):** Fenster nach dem Eintragen
  „Hilf mit, dass es OneFam für die Türkei gibt"; Mail kommt an, Absender „OneFam",
  Betreff **„Bestätige deine Anmeldung für die Türkei"**, Text „…die OneFam-Kollektion für
  die Türkei kommt"; nach dem Klick Bestätigungsseite „Danke — du stehst jetzt auf der
  Liste für die Türkei". Zähler danach `{"confirmed":1}` für Turkey. 18:17 Abmeldelink
  angetippt → Seite „Abgemeldet", Zähler wieder **0**. Ganzer Ablauf getestet.
- **Abmeldelink war in Gmail unsichtbar** — unsere Schuld: Snippet 18 setzte ihn hinter
  `-- ` (Signatur-Trenner), Gmail klappt das unter „•••" weg. Behoben 17.10.2026: der
  Abmeldesatz steht jetzt **über dem Gruss**, ohne Trenner (Snippet 18 → **26 038** Zeichen;
  die Texte in `onefam_wl_texts()` unverändert, der Gruss wird als letzter Absatz
  abgetrennt). Simuliert mit den echten Texten (DE/FR), Shop-Seiten 200.
- **Zweiter echter Test 17.10.2026, Gmail-Adresse eines Bekannten, Australia, DE:**
  eingetragen 17:59:05, bestätigt 17:59:33 (Serverzeit), Export zeigte `confirmed` mit
  Abmeldelink. Nach seiner Abmeldung gemessen: Export 0 Einträge, Zähler Australia
  `{"ok":true,"confirmed":0}` (ausgeloggt). Ob der Abmeldesatz in Gmail jetzt **sichtbar**
  war, ist nur durch ihn zu sagen — er hat den Link gefunden und benutzt.
- **Mail-Protokoll (FluentSMTP) hielt Kopien trotz Abmeldung.** Gemessen 17.10.2026:
  Protokoll an, Aufbewahrung 14 Tage, Versand über `mail.infomaniak.com`; im Protokoll 3
  Mails, darunter beide Testmails. Labis Vorgabe: „gelöscht soll gelöscht überall sein".
  Snippet 18 → **29 339** Zeichen (Sicherung im Browser: `of_sicherung_snippet18_17102026_maillog`):
  neue `onefam_wl_maillog_loeschen()` löscht in `{prefix}fsmpt_email_logs` alle Zeilen an
  die Adresse (Spalte `to`, gesucht als `"adresse"`); aufgerufen bei der Abmeldung und bei
  `of_waitlist_del` (mit `mail=` auch, wenn die Adresse nicht mehr auf der Liste steht).
  Die Antwort zeigt jetzt `| Mail-Protokoll N`. Gemessen: aktiv, Shop-Seiten 200 ohne
  Fehler, Leerlauf mit `niemand@example.invalid` → „Mail-Protokoll 0". **Das echte Löschen
  einer Protokollzeile ist noch nicht geprüft** — nächster Test durch Labi: eintragen,
  abmelden, dann muss das Protokoll keine Mail mehr an seine Adresse zeigen.
  Ausserhalb der Reichweite: Postfach des Empfängers, Server-Protokolle von Infomaniak.
- **Englische Ländernamen in Mails — behoben 17.10.2026.** Betreff war „…für Australia".
  Ursache: `onefam_wl_land()` lud nur `of_nachtrag_teil('kern')` (112 Einträge), darin aber nur
  **28 der 250** Länder der Wunschwand. Der Rest steht in `'laender'` (372 Einträge, keine
  Überschneidung mit `kern`); das Wunschfenster bekam schon immer beide (`window.OF_NACHTRAG`,
  484 Schlüssel). Gemessen vorher: **186** Länder hätten in der Mail den englischen Namen
  gezeigt, obwohl eine Übersetzung da ist. Snippet 18 → **29 868** Zeichen, lädt jetzt beide
  Teile (Sicherung: `of_sicherung_snippet18_17102026_laender`). Shop-Seiten 200, Export 200.
  Die Mail selbst ist erst beim nächsten echten Test zu sehen.
- **In keiner Liste (34):** Angola, Aruba, Bahamas, Burkina Faso, Burundi, Costa Rica, Ghana,
  Gibraltar, Guam, Guatemala, Guyana, Honduras, Jersey, Kiribati, Kosovo, Laos, Liberia, Mali,
  Mayotte, Montserrat, Nauru, Nicaragua, Nigeria, Niue, Paraguay, Samoa, Sri Lanka, Togo,
  Tokelau, Tonga, Tuvalu, Uruguay, Vanuatu, Venezuela. Die Namen sind in DE/FR/ES fast alle
  gleich wie EN (Ausnahme FR „Libéria"). Folge: im Französischen fehlt der Artikel („pour
  Ghana" statt „pour le Ghana"), weil der Artikel nur bei übersetztem Namen gesetzt wird.
  **Nachgetragen am 17.10.2026** in Snippet 42, Teil `'laender'` (je Land ein Eintrag und eine
  „/ Land"-Fassung wie bei den übrigen): 372 → 440 Einträge, Snippet 193 239 → **199 639**
  Zeichen (Sicherung im Tab: `sessionStorage` `of_sicherung_snippet42_17102026`). Namen in
  allen vier Sprachen gleich, ausser FR „Libéria". Gemessen ausgeloggt: alle Shop-Seiten 200;
  `window.OF_NACHTRAG` 552 Schlüssel; von 250 Knöpfen der Wunschwand haben nur noch „Logo
  White" und „Logo Pink" keinen Eintrag (keine Länder). Live FR: „Je veux le Ghana", „Je veux
  le Libéria". Die Mail nimmt dieselbe Liste (Snippet 18 lädt `'laender'` mit).
  **FR-Artikel ergänzt (17.10.2026):** „les Samoa", „les Tonga", „le Vanuatu" — in beiden
  Kopien der Liste, Snippet 11 (`LA`, 2 545 601 → **2 545 647**, nach Neuladen gemessen) und
  Snippet 18 (`OFLA`, 29 868 → **29 914**). Kiribati und Tuvalu bewusst ohne Artikel (beide
  Formen sind gebräuchlich, nicht nachgeprüft). Live: „Je veux le Vanuatu"; Shop-Seiten 200.

### ⚠️ Vor der ersten Mail an die Länder-Warteliste

Bisher verschickt das System nur die **Bestätigungsmail**. Mails an die Liste („Die
Kollektion für Albanien ist da") gibt es noch nicht — Snippet 18 kann die Liste nur als CSV
ausgeben (`/wp-admin/?of_waitlist_export=GO2607`, Spalten email, country, lang, status,
angemeldet, bestaetigt). **Wer daraus Mails verschickt, muss in JEDE Mail einen sichtbaren,
persönlichen Abmeldelink setzen** — Schweiz UWG Art. 3 Abs. 1 lit. o („einfache und
kostenlose Ablehnungsmöglichkeit" in jeder Werbemail), EU/DE DSGVO Art. 7 Abs. 3 (Widerruf so
einfach wie die Einwilligung). Nicht hinter `-- ` und nicht im Kleingedruckten.
- ✅ Der persönliche Link steht seit 17.10.2026 **im CSV-Export als 7. Spalte `abmeldelink`**
  (`https://shop.onefam.ch/?ofwlx=<utok>`). Gemessen: Export 200, 7 Spalten. Der einzige
  Eintrag zurzeit ist ein alter Test („Testland", 24.07.2026, @onefam.ch, Status „alt" aus
  der Zeit vor dem Double-Opt-in) — **ohne** Abmeldelink, weil er nie einen `utok` bekam.
  **Am 17.10.2026 um 19:56 von Labi gelöscht** (Antwort „vorher 1 | entfernt 1 | nachher 0").
  Nachgemessen: Export 200, nur noch die Kopfzeile mit 7 Spalten, kein „Testland". Die
  Liste ist damit leer.
- Nur an `status = confirmed` schicken; `pending` hat nie bestätigt.
- Ob die Formulierung juristisch reicht, gehört zur offenen Anwaltsprüfung.

**Vierte Runde 17.10.2026 — Liste launchfest (Snippet 18 → 27 218, 11 → 2 545 601, 42 → 193 239):**
- **Datenverlust ab 5000 Einträgen behoben.** `array_slice($list, -5000)` warf beim
  Überlauf die ÄLTESTEN Einträge weg, auch bestätigte. Ersetzt durch
  `onefam_wl_aufraeumen()`: löscht nur `pending`, die älter als 30 Tage sind (Link
  abgelaufen); `confirmed` und Altbestand ohne Status nie. Läuft bei jeder Eintragung.
- **Täglicher Aufräum-Lauf (WP-Cron): bewusst weggelassen** — Labis Entscheid vom
  17.10.2026. Er hätte nur den Zeitpunkt geändert, nicht was gelöscht wird: abgelaufene
  `pending` verschwinden ohne ihn erst bei der nächsten Eintragung statt am Folgetag.
  Kein Risiko für Interessenten: gelöscht wird erst, wenn der 30-Tage-Link ohnehin tot
  ist; wer danach noch will, trägt sich neu ein. Nachrüsten wäre jederzeit möglich, falls
  die Liste lange ohne neue Eintragungen bleibt.
- **Speicherdauer in der Datenschutzerklärung ergänzt** (DSGVO Art. 13 Abs. 2 lit. a), alle
  vier Sprachen, live gemessen: „…unbestätigte Eintragungen löschen wir nach seinem Ablauf.
  Bestätigte Eintragungen bleiben gespeichert, bis du dich abmeldest oder wir die Liste
  für dieses Land nicht mehr brauchen."

## ⏰ Faellig am 12.10.2026: Antwort von Shirt-King pruefen

> ⚠️ **Überholt am 08.11.2026:** Robert hat am 14.10. mit einem Angebot geantwortet,
> dazu liegen Angebote von Prinovia und X-Print vor. Aktueller Stand ganz oben unter
> „Vorbestellung Albanien — Lieferanten und Shop-Befund".

**Am 08.10.2026 im Postfach nachgemessen — seit dem 22.09., 16:48 ist von
Heldenwerbung, Shirt-King und PodOS nichts eingegangen**, in keinem der vier
Konten. Christian hat im PodOS-Chat ebenfalls nicht geantwortet (von Labi
geprueft), vermutlich noch im Urlaub.

| Gesendet | Betreff | Antwort |
|---|---|---|
| 21.09., 17:52 | `Re: nfrage Siebdruck…` | ✅ 22.09., 16:48 |
| 21.09., 20:18 | **Ausfuehrer** (eigener Betreff) | ❌ 17 Tage |
| 22.09., 18:40 | **Preisanfrage Albanien** (eigener Betreff) | ❌ 16 Tage |
| **08.10., 08:39** | **Nachfassen, im alten Faden** | offen |

### ⚠️ Der Befund, der das kuenftige Vorgehen bestimmt

**Robert antwortet nur im laufenden Faden.** Die Ausfuehrer-Mail lag beim
Antworten am 22.09. schon 20 Stunden in seinem Postfach und wurde uebergangen,
ebenso danach die Preisanfrage. Beide hatten einen **eigenen Betreff**.

**Damit ist die Empfehlung vom 21.09. widerlegt.** Ein eigener Betreff war im
PodOS-Chat richtig (dort ging eine Frage unter, weil sie neben einem anderen
Thema stand) — **bei Robert bewirkt er das Gegenteil.** Kuenftig bei ihm im Faden
`Re: nfrage Siebdruck — Auflage aus Vorbestellungen…` bleiben.

### Wenn am 12.10. immer noch nichts da ist

**Kanal wechseln statt dritte Mail.** Robert hat eine WhatsApp-Nummer in der
Signatur: **+49 1579 2377639**, und er schreibt „#GernePerDu". Nach drei Wochen
ist ein Zweizeiler dort angemessen. **Das macht Labi selbst.**

### Was dadurch blockiert ist

| | |
|---|---|
| **Albanien-Drop** | kein Stueckpreis → keine Kalkulation, kein Termin |
| **Erstes Paket in ein Drittland** | Ausfuehrer-Rolle nicht schriftlich festgelegt |
| **Der Shop laeuft weiter auf DTG** | die DTF-Einstellung im PodOS-Backend ist seit dem 15.09. nicht gefunden |
| **94 Variationen** am White Logo Sweater (365, privat) | seit 21.09. weg, Christian gefragt, nicht repariert. Sollwert Gesamtbestand **3 218** ueber 42 Produkte |

→ `docs/entwuerfe/nachfassen-robert-08102026.md`

---

# Stand — 29.09.2026

## 🎬 Werbevideo Albanien — erster Laenderclip steht (28./29.09.2026)

**Gueltige Fassung: `~/Projekte/onefam-material/werbung/onefam-werbung/albanien/REALLY_FROM_albanien_v20.mp4`**
(Nachgetragen 17.10.2026 — hier stand v15; v16 bis v20 sind in `docs/REGEL-werbevideo.md`
beschrieben, v20 ist die letzte: 21,2 s, Wortmarke im Abbinder mit Verlauf.)
Urspruenglich:
(20,1 s, 1080 x 1920, mit Ton). Vollstaendiges Rezept mit allen Messwerten und
allen Sackgassen: **`docs/REGEL-werbevideo.md`**.

> ⚠️ **Die Videodateien liegen NICHT im Repo.** `~/Downloads/onefam-werbung/albanien/`
> (46 Dateien) ist nicht in Git gesichert — jeder Push nach `main` deployt, und
> Videodateien gehoeren nicht in ein Vercel-Projekt. **Wer den Rechner wechselt
> oder aufraeumt, verliert sie.** In Git steht nur das Rezept.

### Der Film

| Zeit | Bild | Text |
|---|---|---|
| 0–1,8 | Mann, traegt den Albanien-Sweater | „Where are you from?" |
| 1,8–3,0 | derselbe | „Zurich." |
| 3,0–5,2 | derselbe | „No — where are you **really** from?" (really in Gold) |
| 5,2–8,7 | Tirana, warm | In Albania, I'm the Swiss one. |
| 8,7–12,2 | Zuerich, kalt | In Switzerland, I'm the Albanian one. |
| 12,2–15,4 | Frau, traegt den Sweater | — |
| 15,4–18,8 | Mockup frontal, blendet aus Schwarz auf | So we made our own place. |
| 18,8–20,1 | Wortmarke, harter Schnitt | Clothing for people who belong… |

### Die drei Befunde, die am meisten Zeit gekostet haben

1. **Das Mockup als `image_references` geben, nicht als `start_image`.** Dann
   **traegt** der Mensch im Clip das Teil, statt dass ein Produktclip entsteht.
2. **Referenzbilder nie retuschieren.** Jede Reparatur am Stoff ist im Video
   sichtbar (ein anthrazitfarbener Kasten hinter dem Druck). Stimmt die
   Druckgroesse nicht, ein **anderes echtes Bild** nehmen.
3. **Bildmaterial aus dem Shop holen, nicht aus `~/Downloads/OneFam Mockups/_neu/`**
   — das ist ein alter Stand. Die Store-API liefert die aktuellen:
   `https://shop.onefam.ch/wp-json/wc/store/v1/products?search=albania`

### Offen

- **Labi sieht sich v15 an.** Danach weitere Clips (Ideen in `REGEL-werbevideo.md`:
  „The Name", „Three Days in a Car", „The Switch").
- **Musiklizenz vor dem Schalten klaeren.** Instagrams Bibliothek deckt nur
  organische Reels, **nicht** bezahlte Anzeigen.
- ⛔ **`~/Downloads/One Fam Fonts/newyork/NewYork PERSONAL USE.otf` darf nicht
  kommerziell verwendet werden.** Wo die Schrift im Einsatz ist, gehoert sie
  geprueft und ersetzt. Gueltig fuer Werbetexte ist **Outfit**.
- Higgsfield-Guthaben: ~~3 937~~ **3 517 Credits** nach v19 (Stand 29.09.2026, Start war 6 072;
  3 937 war ein Zwischenstand, nachgetragen 17.10.2026).

---

# Stand — 25.09.2026

Übergabe an die nächste Sitzung. Vor grösseren Aufgaben hier hineinsehen, vor
`/clear` oder `/compact` hier fortschreiben.

**Repo sauber, `main` deckungsgleich mit origin.**

---

## 🟢 Stand am 25.09.2026 — hier anfangen

**Am Foto eines bereits gedruckten Sweaters nachgemessen, welche Motivgroesse
Labi haben will — und was diese Groesse fuer die Verfahrenswahl bedeutet.**

### Die Messung am Foto (25.09.2026)

Vorlage: Foto eines **Changer-2.0-Sweaters in Schwarz mit dem Hauptlogo im
Markenverlauf**, DTG gedruckt, mit angelegtem Bandmass. Labi: „Groesse und
Position passt genau und so will ich es von der Groesse haben."

Bild 2000 x 1125 px. Massstab am Band abgelesen: **rund 31,5 px je cm**.

| | gemessen |
|---|---|
| Logobreite | **5,5–6,0 cm** |
| Logohoehe | **ca. 6,3 cm** |
| Strichstaerke der Gesichtslinie | **2,0–2,4 mm** |

Unsicherheit **±0,5 cm**: der Stoff woelbt sich, das Band liegt leicht schraeg.

**Gegenprobe, und sie stimmt:** Die Gesichtslinie ist auf allen 252 Motiven
2,9–3,1 mm breit **bei 8 cm Motivbreite** (`UEBERGABE-neuer-chat-21092026.md`).
Auf 5,6 cm herunterskaliert sind das 2,0–2,2 mm — genau der Messwert am Foto.
Die beiden Messungen kommen aus verschiedenen Quellen und treffen sich.

> ⚠️ **Die Zahl weicht von der hinterlegten Druckbreite ab.** Kanonisch stehen
> fuer den Sweater **6,9 cm** Breite und Motivmitte 15,1 cm unter dem Hals
> (`RUNBOOK-laenderlauf.md`, Tabelle „Druckmasse Modellbilder"). Gemessen sind
> 5,5–6,0 cm. Moegliche Gruende: Perspektive, oder die Signature-Linie ist
> kleiner angelegt als die Laenderlinie. **Nicht geklaert.** Fuer die
> Verfahrensfrage ist es gleichgueltig — die Strichstaerke bleibt in beiden
> Faellen ueber 2 mm —, fuer die Druckdatei nicht. **Einmal flach mit dem
> Lineal nachmessen.**

### Was diese Groesse fuer das Verfahren heisst

Roberts Grenzwerte vom 22.09.2026, je Verfahren:

| Verfahren | Mindeststrichstaerke | 2,0–2,4 mm gemessen |
|---|---|---|
| Digitaldruck (DTG/DTF) | 1,0–1,5 mm | klar darueber |
| Stick | 1,0–1,5 mm | klar darueber |
| Siebdruck | 0,5–1,0 mm | klar darueber |

**Die Groesse ist beim Hauptlogo bei keinem Verfahren der Engpass. Den Ausschlag
gibt der Verlauf.**

| Verfahren | Urteil fuer das Hauptlogo im Verlauf |
|---|---|
| **DTG** | **Bewiesen** — das Teil auf dem Foto ist DTG. Und das Schadensbild, das den ganzen Verfahrenswechsel ausgeloest hat, trifft es nicht: flaues Weiss gab es bei Motiven **mit viel Weiss** (`SKO25223869`, #4145). Das Verlaufslogo hat kein Weiss. |
| **DTF** | Geht, und der Lieferant empfiehlt es fuer genau diesen Fall („da deine Motive eher klein sind", 16.09.). Gleicher Preis, 5,50 € je Seite. Roberts DTF-Grenze („keine weichen transparenten Uebergaenge") greift nicht: der Markenverlauf ist deckend und laeuft nicht ins Transparente aus. |
| **Siebdruck** | Technisch machbar, praktisch nein. Der Verlauf wird zu Raster oder Farbstufen, jede Farbe ein eigenes Sieb, die Weissunterlage zaehlt mit. Dazu 100 Stueck Mindestmenge. Roberts Fazit: „eher unrentabel". |
| **Stick** | **Faellt aus.** `stick-und-druck-je-land.md`: „Das bunte Logo mit Farbverlauf laesst sich nicht sticken." Stick kennt Garnfarben, keinen fliessenden Uebergang — fuenf Markenfarben in einer 2 mm schmalen Linie sind kein Stickbild. Einfarbig ginge (das ist die White-Logo-Fassung). |

**Damit steht ein Widerspruch zur Entscheidung vom 16.09.2026 („ausschliesslich
Stick") im Raum.** Solange dieses Logo den Verlauf behaelt, ist Stick raus.
Entweder Verlauf und Druck, oder Stick und einfarbig — das ist eine
Markenentscheidung, keine technische.

**Und der naechste Schritt bleibt derselbe wie seit dem 15.09.:** Wenn DTF die
Antwort ist, muss die Umstellung im PodOS-Backend gefunden werden. Robert am
22.09.: „Wo genau diese Einstellung in deinem Backend vorzunehmen ist, weiss ich
aktuell leider nicht." Am 21.09. an fuenf Stellen vergeblich gesucht. Und sie
gilt fuer **alle** Farbvarianten, nicht nur die dunklen.

---

### Alle 252 Motive gegen die kleine Motivgroesse nachgemessen (25.09.2026)

**Anlass:** Traegt die Laenderlinie diese Groesse auch — und mit welchem
Verfahren? Vollstaendige Zahlen je Land:
`docs/sicherungen/kleinformat-messwerte-252.csv`.

**Methode.** `tools/sieb-messen.py`, Grenzen auf die Zielgroessen umgerechnet.
Die Kennzahl ist massstabsfrei: der Anteil unter `g` mm bei Motivbreite `B` cm
ist derselbe wie der Anteil unter `g × 8 / B` mm bei 8 cm.

| reale Verfahrensgrenze | bei 6,9 cm liest man Spalte | bei 5,6 cm liest man Spalte |
|---|---|---|
| Siebdruck 0,5 mm | 0,58 mm | 0,71 mm |
| Digitaldruck 1,0 mm | 1,16 mm | 1,43 mm |
| Digitaldruck 1,5 mm | 1,74 mm | 2,14 mm |

**Gegenprobe:** 1,0 mm und 1,5 mm wurden mitgemessen, obwohl sie schon vom
21.09.2026 vorliegen. **252 von 252 Werten stimmen auf die zweite
Nachkommastelle ueberein, groesste Abweichung 0,000.** Das Messverfahren trifft
also dasselbe wie damals.

| Fall | median | mittel | schlechtestes | unter 0,5 % | 2–5 % | **ueber 5 %** |
|---|---|---|---|---|---|---|
| 6,9 cm · Siebdruck 0,5 mm | 0,00 % | 0,85 % | 11,9 % | 198 | 21 | **15** |
| 5,6 cm · Siebdruck 0,5 mm | 0,00 % | 1,18 % | 17,7 % | 190 | 26 | **21** |
| 6,9 cm · Digitaldruck 1,0 mm | 0,08 % | 2,20 % | 28,1 % | 170 | 18 | **39** |
| **5,6 cm · Digitaldruck 1,0 mm** | 0,18 % | 2,75 % | 34,5 % | **158** | 22 | **43** |
| 6,9 cm · Digitaldruck 1,5 mm | 0,36 % | 3,48 % | 39,3 % | 136 | 23 | **54** |
| 5,6 cm · Digitaldruck 1,5 mm | 0,68 % | 4,61 % | 46,0 % | 110 | 33 | **64** |

Zum Vergleich die Bezugsgroesse 8 cm (`siebdruck-statt-stick.md`): bei 1,0 mm
**36** ueber 5 %, bei 1,5 mm **45**.

**Schlechteste bei 5,6 cm / 1,0 mm:** San Marino 34,5 · Nicaragua 30,9 ·
Mexiko 23,1 · Portugal 20,8 · Haiti 20,7 · Kambodscha 19,1 · Montenegro 18,6 ·
Serbien 18,3 · Ecuador 17,2 · Spanien 17,0. **21 Motive ueber 12 %.**

Es sind wieder die Wappenflaggen — dieselben wie beim Stick.

### Was das fuer die vereinfachten Fassungen heisst

**Die Vereinfachung ist auf 8 cm gerechnet und schrumpft mit.**

| Fassung | bei 8 cm | bei 6,9 cm | bei 5,6 cm |
|---|---|---|---|
| 1,5-mm-Fassung (die gueltige) | 1,50 mm | 1,29 mm | **1,05 mm** |
| 1,0-mm-Fassung | 1,00 mm | 0,86 mm | **0,70 mm** |

**Damit steht die 1,5-mm-Fassung bei 5,6 cm genau auf der Untergrenze des
Digitaldrucks** („1mm geht eben auch - 1,5mm ist halt besser"). Sie passt, aber
ohne Reserve. Die 1,0-mm-Fassung faellt bei beiden Groessen unter die Grenze —
sie waere nur noch Siebdruck.

**Wer Reserve will, braucht eine neu gerechnete Fassung:** 1,5 mm real bei
5,6 cm heisst **2,14 mm im 8-cm-Bezug**, bei 6,9 cm **1,74 mm**. Eine solche
Fassung ist nie gerechnet worden. Bekannt ist nur die Richtung: 1,0 mm → 238 von
252 bestehen, 1,5 mm → 251 von 252. Mehr Vereinfachung besteht besser, kostet
aber Detail.

> ⚠️ **Die beiden Kennzahlen sind nicht gegeneinander lesbar.** Die Messung oben
> zaehlt nach der **dicksten Stelle** eines Farbflecks, die Stickfassungs-
> Pipeline (`v2.messe()`) nach dem **Median der Skelett-Distanz** — sie urteilt
> strenger. Die 10 Motive ueber 5 % der 1,5-mm-Fassung und die 43 oben sind
> verschiedene Masse, keine Differenz.

### Wo die vereinfachten Fassungen liegen — und wo nicht

| | |
|---|---|
| Messwerte aller 252 | ✅ `docs/sicherungen/stickfassung-messwerte-252.csv` |
| Erzeugungscode | ✅ `tools/stickfassung/` |
| **Die Einzeldateien** | ❌ kein ZIP, keine SVG, keine PNG |
| **Die Uebersicht** | ✅ **am 25.09.2026 doch gefunden:** `~/Downloads/OneFam_Stickfassung_1-5mm_Uebersicht.pdf`, 9 Blaetter, alle 252 Motive der 1,5-mm-Fassung auf Misty Grey, je Motiv Farbzahl und Restanteil |

> **Korrektur zur ersten Suche desselben Tages.** Dort stand „nicht auf dem Mac".
> Das galt fuer das ZIP mit den Einzeldateien und gilt dafuer weiter — die
> **Uebersichts-PDF** war aber da. Gesucht worden war nach „stick", „1-5mm" und
> ZIP-Endungen; der Dateiname traegt „Stickfassung" mit Bindestrich-Variante und
> ist eine PDF. **Ein Suchmuster ist erst ein Befund, wenn geprueft ist, dass es
> das Richtige trifft.**
>
> **Was die Uebersicht kann und was nicht:** als Ansicht und als Beleg fuer ein
> Angebot reicht sie. **Als Druckvorlage nicht** — es sind Rasterbilder in einer
> Sammelseite, keine Einzeldateien.

**Die Neuerzeugung ist jetzt moeglich.** `cv2` und `skimage` fehlten; sie lassen
sich unter diesem Python 3.9 **nicht** systemweit nachruesten — das verfuegbare
`opencv-python-headless 4.9.0.80` ist gegen numpy 1.x gebaut, das System traegt
numpy 2.0.2, und der Import scheitert mit `numpy.core.multiarray failed to
import`. **Der Weg ist eine eigene Umgebung mit `numpy<2`**; die
System-Installation wurde wieder zurueckgenommen.

---

### Siebdruck mit Vorbestellung — was die kleine Motivbreite daran aendert (25.09.2026)

**Labi bringt den Siebdruck zurueck ins Spiel:** wenn er bei der neuen Breite
traegt, ist eine Vorbestellung als Drop kein Nachteil, sondern passt zum Stil der
Marke. Preis erst nach den Produktionskosten. Das aendert die Bewertung an drei
Stellen.

**1. Bei der kleinen Breite ist der Siebdruck das einzige Verfahren mit Reserve.**
Die vereinfachte Fassung haelt per Konstruktion 1,5 mm bei 8 cm — und schrumpft mit:

| Verfahren | Grenze (Robert, 22.09.) | bei 6,9 cm = 1,29 mm | bei 5,6 cm = 1,05 mm |
|---|---|---|---|
| **Siebdruck** | 0,5–1,0 mm | **traegt mit Reserve** | **traegt** |
| Digitaldruck DTG/DTF | 1,0–1,5 mm | im Band | **an der Untergrenze** |
| Stick | 1,0–1,5 mm | im Band | an der Untergrenze; unter 1 mm kein Satinstich |

**2. Die einheitliche Breite macht die 100 Stueck ueberhaupt erst erreichbar.**
Robert: Shirt, Sweater und Hoodie zaehlen zusammen auf die 100 — **aber nur bei
gleicher Druckgroesse**. Heute sind es zwei (6,9 und 16,6 cm), und damit zaehlten
sie **nicht** zusammen. Eine einheitliche Breite ueber alle drei Teile macht daraus
eine Druckgroesse; Roberts eigenes Rechenbeispiel ist 40 + 35 + 25 = 100.

> ⚠️ **Der Preis dafuer ist das grosse Hoodie-Motiv.** 16,6 cm auf rund 6 cm
> herunterzunehmen ist keine technische, sondern eine Produktentscheidung.

**3. Die Vereinfachung loest genau den Engpass, an dem der Siebdruck bisher
scheiterte — die Farbzahl.** Am Original waren es median 3, **hoechstens 26**
(Ecuador) — ein Ausschluss. Nach der Vereinfachung:

| Farben | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| Motive | 54 | 105 | 58 | 21 | 7 | 4 | 3 |

Auf dunklem Stoff zaehlt die Weissunterlage als zusaetzliches Sieb. Damit:
**3 Siebe 54 Motive · 4 Siebe 105 · 5 Siebe 58** — **217 von 252 mit hoechstens
fuenf Sieben**, hoechstens neun bei drei Motiven (Suedgeorgien, Guam, San Marino).

Der Restanteil unter 1,5 mm nach der Vereinfachung: median 2,3 %, **10 Motive ueber
5 %**, eines ueber 12 % (Kirgisistan 16,8 %, bekannter Sonderfall).

### Zwei Dinge, die vor einer Siebdruck-Zusage geklaert sein muessen

1. **Der Passer — unbeantwortet seit dem 21.09.** Die Flagge liegt *in* den
   Strichen, die Farben stossen direkt aneinander, jede ist ein eigener
   Siebdurchgang. Passgenauigkeit auf Textil erfahrungsgemaess 0,3–0,5 mm. Bei
   8 cm mit Ueberfuellung loesbar, bei 4 cm nicht mehr selbstverstaendlich —
   **5,6 bis 6,9 cm liegt dazwischen, und niemand hat es bestaetigt.**
2. **Die vereinfachte Fassung ist aus Pixeln vektorisiert** (`cv2.findContours`),
   also treppige Konturen. Fuer den Stick egal, der Puncher digitalisiert ohnehin
   neu. **Fuer einen Siebfilm nicht egal.** Entweder die Vereinfachung wird sauber
   im Illustrator-Master nachgezogen, oder die Treppen stehen im Sieb.

**Und der Drop kostet ausserhalb des Stueckpreises:** Lieferzeit 10–12 Werktage
statt der live zugesagten 3–7 (Produktseiten und Versandrichtlinie in vier
Sprachen neu), **Widerrufsausschluss faellt** (Vorratsware statt Print-on-Demand),
Vorkasse fuer noch nicht produzierte Ware, kein pauschaler Ueberschuss — ein
Ersatzstueck bei Mangel heisst neue Auflage. **Die verbraucherrechtliche Seite
gehoert zum Anwalt, nicht in diese Datei.**

---

## Stand am 24.09.2026

**Eine fremde Kritik an Landingpage und Shop wurde geprueft. Ergebnis: an den
Preisen ist nichts kaputt, und der staerkste Vorwurf beruhte auf einem Lesefehler.**
Der einzige echte Defekt — zwei tote Fusszeilen-Links — ist **noch am selben Tag
behoben und live nachgemessen**. **Beide Waehrungen sind jetzt vollstaendig
belegt**, CHF wie EUR, je 315 Abfragen ohne Abweichung.

### Was gemessen wurde — 24.09.2026, ausgeloggt, von aussen

**Laenderadressen.** `/mexico/`, `/brazil/`, `/peru/` antworten mit **302** auf
`/shop-by-country/`; `/albania/` mit **200**. Das ist **Absicht** — der Grund steht
als Kommentar im Quelltext der Shop-Startseite: „/brazil/ ist pausiert und leitet
mit 302 um." Die Slug-Falle aus `shop-preisanzeige.md` greift hier nicht, weil
hinter den pausierten Laendern kein erreichbares Produkt haengt.

**Laenderbestand.** Die Liste `GRID` auf `/shop-by-country/` hat **253 Eintraege,
davon 4 mit `"a":1`**: Afghanistan, Albania, Andorra, Argentina. Das `feat`-Objekt
der Shop-Startseite enthaelt **dieselben vier**. Mexico, Brazil und Peru stehen nur
in der unsichtbaren Slug-Tabelle `OF_PLINK` und im Uebersetzungswoerterbuch.

**Produkte.** 42 verlinkte Adressen einzeln abgerufen: **18 mit 200, 24 mit 404.**
Deckt sich mit 18 `publish` / 24 `private`. Kein pausiertes Land ist ueber einen
Direktlink kaufbar. Die drei `onefam-white-logo-*` sind unter den 404ern — das
passt zu den 94 verlorenen Variationen am White Logo Sweater (ID 365).

**Preise — 315 Abfragen, 0 Abweichungen.** Je Produkt jede Groesse und jede Farbe
ueber `?wc-ajax=get_variation`. 313 Antworten mit Preis, 2 Kombinationen gibt es
nicht (Andorra Hoodie).

| Produkt | Abfragen | gemessen (EUR) |
|---|---|---|
| Afghanistan Hoodie / Sweater / Shirt | 18 / 18 / 18 | 69.99 / 59.99 / 34.95 |
| Albania Hoodie / Sweater / Shirt | 18 / 19 / 18 | 69.99 / 59.99 / 34.95 |
| Andorra Hoodie / Sweater / Shirt | 15 (+2 gibt es nicht) / 16 / 18 | 69.99 / 59.99 / 34.95 |
| Argentina Hoodie / Sweater / Shirt | 15 / 16 / 16 | 69.99 / 59.99 / 34.95 |
| Logo Black Hoodie / Sweater / Shirt | 19 / 17 / 16 | 69.99 / 59.99 / 34.95 |
| OneFam Logo Hoodie / Sweater / Shirt | 19 / 19 / 18 | 69.99 / 59.99 / 34.95 |

**Kein 82,50, kein 71,50, kein 44,00.** Der Hauptpreis oben auf allen 18 Seiten
steht als *einzelner* Wert — bei einer kaputten Variation stuende dort eine Spanne.

**CHF am selben Tag nachgemessen — ebenfalls 315 Abfragen, 0 Abweichungen.**

Aus der Sandheraus-Messung mit `curl` kam EUR, weil dort weder Zeitzone noch
Schweizer IP vorliegen. **Ein VPN braucht es dafuer aber nicht:** die Waehrung
folgt zuerst der **Zeitzone**, und der eingebaute Browser laeuft auf Labis Mac —
`Europe/Zurich`, Schweizer Leitung, frisches Profil ohne Cookies. Das ist genau
ein Schweizer Erstbesucher. Der Shop setzt das Cookie dort von selbst auf CHF.

| Produkt | Hauptpreis | alle Varianten |
|---|---|---|
| alle 6 Hoodies (4 Laender + 2 Logo-Linien) | CHF 75.00 | 75 durchgehend |
| alle 6 Sweater | CHF 65.00 | 65 durchgehend |
| alle 6 Shirts | CHF 40.00 | 40 durchgehend |

315 Abfragen, **0 Abweichungen**, dieselben 2 nicht existierenden Kombinationen
wie in EUR (**Andorra Hoodie 5XL und 4XL in Bright Blue**). Damit sind beide
Waehrungen vollstaendig belegt: CHF **75/65/40**, EUR **69.99/59.99/34.95**.

**Auch die Stelle, die am 01.09.2026 kaputt war, ist gesund** — und das war von
aussen nie pruefbar: Kopfzeile CHF **und** Karten CHF, auf der Shop-Startseite
(4 Karten) wie auf der Laenderseite `/albania/` (3 Kacheln). **Kein einziger
Euro-Betrag** auf beiden Seiten. Das alte Fehlerbild — CHF im Kopf, `€69,99` in
den Karten — tritt nicht mehr auf.

Nebenbei im echten Browser bestaetigt: die heute reparierte Fusszeile zeigt
„Startseite → `/`" und „Nach Land shoppen → `/shop-by-country/`".

### Der eine echte Defekt — am 24.09.2026 behoben

In der Fusszeile der **Shop-Startseite** (nur dort) stehen zwei tote Links:

| Text | href |
|---|---|
| Home | `#` |
| Shop By Country | `#` |

`/shop-by-country/`, `/about-us/` und die Produktseiten haben eine andere
Fusszeile und sind sauber. Gegengeprueft und **in Ordnung**: „Discover the OneFam
story" zeigt auf `/about-us/`, „Follow on Instagram" auf das echte Profil.

**Der zweite Link ist der schlimmere** — „Shop By Country" ist der Haupteinstieg
in den Laden.

**Behoben am 24.09.2026** in Snippet 11 ueber die REST-Schnittstelle, mit
`X-WP-Nonce` aus `CODE_SNIPPETS.restAPI.nonce`, vollstaendiges Objekt inklusive
`active: true`.

Die Fusszeile steht **26× im Snippet**; 23 davon waren bereits richtig verlinkt.
Tot waren genau zwei Stellen:

| Offset im Snippet | gehoert zu |
|---|---|
| 44 243 | **Shop-Startseite** (h1 „For the ones who belong to more than one place") — live sichtbar |
| 259 327 | alter Vorlagenblock, erstes h1 „Argentina Shirt" — **auf keiner erreichbaren Seite** gefunden, also toter Code |

Beide auf `/` und `/shop-by-country/` gesetzt, genau wie die 23 gesunden.

**Nachgemessen, wie es die Speicher-Falle verlangt:**

- Antwort auf das Schreiben: **HTTP 200 mit leerem Rumpf** — sagt wie immer nichts.
- Nach dem Neuladen der Bearbeitungsseite: **2 496 742 Zeichen** (vorher
  2 496 710, erwartet +32). `active: true`, `scope: front-end`, `priority: 1`,
  Tags `onefam`/`router` unveraendert, `modified 2026-09-24 17:17:06`.
- Im Code: **0 tote Fusszeilen, 25 korrekte** (vorher 2 und 23).
- **Live und ausgeloggt gemessen:** auf der Shop-Startseite **kein einziges**
  `href="#"` mehr; die Fusszeile zeigt `/` und `/shop-by-country/`, beide
  antworten mit 200.
- Router unversehrt: `/`, `/shop-by-country/`, `/albania/`, `/about-us/`, `/de/`,
  `/fr/`, `/es/`, `/refund-policy/` alle **HTTP 200 mit `x-onefam-router: 1` und
  ohne PHP-Fehler**; `/produkt/albania-hoodie/` 200 (ohne Router-Kopf, das ist
  WooCommerce' eigene Vorlage und richtig so).

⚠️ **Der Warenkorb liegt auf `/warenkorb/`, nicht auf `/cart/`.** `/cart/`
antwortet mit 404 — vorher wie nachher, das ist keine Folge der Aenderung,
sondern die falsche Adresse. `/warenkorb/` antwortet mit 200.

### Was an der fremden Kritik dranhaengt — nicht noch einmal aufrollen

- „Landing nennt 4 Laender, Shop wirbt mit 14" — **falsch.** Die „14" im Shop ist
  die **14-taegige Rueckgabefrist** und „up to 14 business days" US-Versand.
- „Shop hebt Mexico, Brazil, Peru hervor" — **falsch**, siehe Laenderbestand.
- „Shop startet mit Germany/EUR" — **kein Fehler**, die Waehrung folgt dem Geraet.
- „Auf der Landing fehlen Preise" — **Absicht**, begruendet als Kommentar in
  `components/ProductBridge.tsx:67`.
- **Berechtigt bleiben:** Code of Conduct (11 Punkte, `values.items[0..10]`) kuerzen,
  Menschen statt Mockups zeigen, Shop und Landing optisch angleichen, deutsche
  Tooltips bei englischer Shop-Oberflaeche.
- **Der eigentliche Engpass**, den die Kritik nicht benennt: **4 von 253 Laendern
  sind live.** Daran haengt jede Conversion-Idee.

---

## ✅ Wortmarke im Verlauf für Video-Abbinder (29.09.2026)

Neue Datei **`public/assets/onefam-wortmarke-verlauf.svg`**, Begründung steht
ausführlich darin. Kurz:

- **Waagrechter Verlauf, nicht diagonal.** Bei einem 4,81:1 breiten Wort schneidet
  eine Diagonale den goldenen Anfang weg — das „o" fängt dann schon orange an.
  Waagrecht läuft die ganze Rampe: Gold beim „o", Violett beim „m".
- **Nur gross benutzen.** Im Abbinder ist die Wortmarke 112 px hoch, das sind
  **14,4 px Strich**. Im Nav sind es bei 20 px Höhe nur **2,6 px** — dort zerfällt
  der Verlauf in bunte Buchstaben, und der Kontrast gegen `#0A0A0A` fällt am
  violetten Ende von **16,03:1** (Creme) auf **3,56:1**.
- **Das Albanien-Reel ist umgebaut:**
  `~/Downloads/REALLY_FROM_albanien_v20_wortmarke-verlauf.mp4`. Der Abbinder
  schneidet hart bei **19,200 s** (bildgenau gemessen, keine Blende) und steht
  dann still. Ersetzt wurde nur die Wortmarke über eine Auflage-Kachel; die
  Zeile darunter bleibt Creme. Gegengemessen: vor 19,2 s **0,00 %** veränderte
  Pixel, danach 0,82 % — genau die Wortmarkenfläche. Ton unverändert kopiert.

### Zwei Fallen dabei

1. **`stats()` in sharp rechnet auf dem Eingangsbild** und ignoriert `extract()`.
   Wer einen Ausschnitt messen will, muss ihn erst in einen Puffer schreiben.
   Sonst kommt für jeden Ausschnitt derselbe Wert heraus.
2. **Ein Standbild als zweite ffmpeg-Quelle endet nach einem Einzelbild.** Mit
   `enable='gte(t,19.2)'` ist es dann längst zu Ende und die Auflage greift nicht
   — ohne Fehlermeldung. Es braucht **`-loop 1`** vor dem `-i` des Bildes.
3. **Ein langer Kommentar vor `<svg>` macht die Datei unlesbar** für sharp und
   libvips: das Tag rutscht aus dem Erkennungsfenster, Meldung „Input file
   contains unsupported image format". Abhilfe ist die XML-Zeile ganz oben, wie
   sie `logo-face-gradient.svg` schon hat.

---

## ✅ Instagram: Bio und Rasterregel festgelegt (25.09.2026)

Neue Datei **`docs/REGEL-instagram.md`** — dort steht alles. Kurz:

- **Bio neu**, Englisch, 125 von 150 Zeichen. Raus sind „good energy, real
  connections, real journeys" (drei Abstrakta, dasselbe Register wie die
  gestrichenen Family-Code-Tugenden), **„free"** (stärkstes Preissignal, zeigt
  ausserdem Richtung Gewinnspiel-Sprache) und **👇**.
- **Nur eine Sprache ins Profil.** Instagram hat ein Bio-Feld. Unnötig ist es
  ohnehin: `i18n/geo.ts` schaltet die Seite selbst um, wer aus Spanien tippt
  landet auf `/es`. Die drei anderen Fassungen sind für Beitragstexte und
  Story, nicht für die Bio — alle gemessen und unter 150 Zeichen.
- **Namensfeld** `OneFam — Clothing & Community` (29 von 30). Vorher stand dort
  „Global Community", während die Kategorie schon „Community" heisst.
- **Das grössere Problem ist das Raster, nicht der Text.** Drei Reels aus
  Nachtleben und Clublicht, kein einziges Stück zu sehen. Wer von der Seite
  kommt, erlebt denselben Sprung wie zwischen Seite und Shop.

**Noch nicht umgesetzt** — Bio und Namensfeld muss Labi im Profil selbst
eintragen, Zugangsdaten macht er. Beim Eintragen die richtigen Umlaute und
Akzente setzen, die Tabelle in der Regel-Datei ist ASCII.

---

## ✅ Stücke-Abschnitt neu bebildert — live (24.09.2026)

Der Abschnitt „Die Stücke" zeigt jetzt **zwei freigestellte Menschen auf
Schwarz**, ruhiger Blick, gleiches Teil, gleicher Massstab — nur das Zeichen
unterscheidet sich. Deploy `dpl_3n77M5`, live gemessen.

### Warum umgebaut wurde — zwei Beanstandungen von Labi

1. **Der helle Kasten.** Die Modellfotos standen im Rahmen aus `WhyWeDoThis`.
   Dort trägt er, weil dort eine dunkle Nachtaufnahme hängt; hier rissen zwei
   helle Studioflächen zwei leuchtende Kästen in die Seite.
2. **Die Gesichter.** Der Abschnitt sagt „kein Katalogstück, kein Logo zum
   Vorzeigen", der Family Code sagt „wer nur gesehen werden will, ist im
   falschen Raum" — und darunter stand ein breites Katalog-Lachen.

### Der Bildbestand — und was darin fehlt

**Der Shop kennt nur drei Ansichten: `frontal`, `Huefte`, `Taschen`.** Das sind
Bildausschnitte, **keine Ausdrücke**; alle Shopfotos tragen dasselbe Lächeln.
Neutrale Aufnahmen gibt es nur lokal und nur für **Argentinien** (je 16 Dateien
`_neutral` und `_lachend` in `~/Downloads`). Die Kombination aus **hellem Teil**
und **ruhigem Ausdruck** existierte nirgends — deshalb wurde generiert.

### Was generiert wurde

`nano_banana_pro`, `4:5`, `resolution: "4k"` → 3712×4608 bestätigt. Je **4 Credits**,
zusammen 8. Als Referenz jeweils das **bestehende Shop-Foto derselben Person**
(`media_import_url` auf die öffentliche Shop-Adresse), geändert nur Ausdruck und
Shirtfarbe. Danach `remove_background`; der zweite Auftrag stand rund vier Minuten
in der Warteschlange — nicht neu einreichen, er kam durch.

**Helles Teil ist Bedingung, nicht Geschmack:** ein schwarzes Shirt verschwindet
freigestellt auf `#0A0A0A`. Die Silhouetten kamen wieder 1,45× verschieden aus
dem Modell und wurden erneut aneinander ausgemessen — 66,3 gegen 67,3 Prozent
Subjektbreite, Kopfoberkante je 4,0.

### ⚠️ Drei Fallen, alle vom selben Typ: ein Kasten in falscher Helligkeit

1. **`/_next/image` liefert diese Dateien als `image/jpeg` aus.** JPEG kann kein
   Alpha — unter dem Freisteller kam der alte Studiogrund wieder zum Vorschein.
   **Das ist keine neue Falle:** die alten PNG-Mockups hatten dasselbe Risiko, es
   war nur nie aufgefallen. Gelöst mit `unoptimized` **und** Dateien fest auf
   `#0A0A0A` gerechnet.
2. **Dieselbe JPEG-Umwandlung drückt Fast-Schwarz von `rgb(10,10,10)` auf
   `rgb(0,0,0)`** — also ein leicht *dunklerer* Kasten statt eines hellen.
3. **Beim Ausblenden gegen die Seitenfarbe blenden, nicht gegen Schwarz.** Der
   erste Anlauf ergab unten `rgb(7,7,7)` und `rgb(6,5,8)` — ein feiner dunkler
   Schleier. Richtig ist `person*v + 10*(1-v)`.

**Prüfmethode, die alle drei gefunden hat:** das Bild im Browser auf eine Leinwand
zeichnen und die **vier Ecken und die untere Mitte** auslesen. Sie müssen exakt
`rgb(10,10,10)` sein. Am Entwurfsstand **und** über die Auslieferung messen — das
sind verschiedene Wege, und genau dort lag der Unterschied.

### ⚠️ Weisser Stoff trägt hier, aber nicht überall

Der Freisteller auf Schwarz **setzt ein helles Teil voraus**. Für Albanien geht
das auf, weil die Flagge rot-schwarz ist. **Bei einem Land mit Weiss in der Flagge
verschwindet die halbe Information** — eure eigene Bildregel. Dann trägt dieser
Weg nicht mehr, und es braucht ein anderes Teil oder einen anderen Hintergrund.

### Warum die Posen gleich bleiben

Nicht aus Bequemlichkeit: die Sektion lebt davon, dass **nur das Zeichen**
verschieden ist. Dazu nehmen die eigenen Regeln die üblichen Mittel ohnehin
heraus (kein Standbein, keine Oberkörperdrehung), und der flach gestempelte Druck
verlangt den Brustkorb frontal.

### Warum nachträglich abgestimmt statt neu generiert

Die Seite hat drei andere Bildmomente: Hero-Video dunkel, `philosophy.png` auf
Graustufen bei 55 Prozent, `why-nacht.jpg` körnige Nachtaufnahme. Die Modellfotos
waren die **einzigen hell ausgeleuchteten, voll gesättigten** Bilder — der Bruch
lag im Licht, nicht in der Haltung. Deshalb radialer Lichtabfall, Sättigung auf
84 Prozent, Abfall nach unten ab 58 Prozent der Höhe. **Licht lässt sich
nachträglich abstimmen, ein Gesicht nicht** — eine neue Generierung wäre ein
neuer Wurf gewesen. Die ungetonten Fassungen liegen daneben.

### Eine Lehre über das Messen selbst

Der harte untere Bildrand des Mannes maß sich als `rgb(19,22,32)` — dunkle Jeans
auf dunklem Grund, also scheinbar unauffällig. **Sichtbar war die Kante
trotzdem.** Ein Einzelpunkt ersetzt das Hinsehen nicht.

---

## ✅ Shop: Tooltips uebersetzt und Kicker eingebaut — live (24.09.2026)

Beides **nur im Shop** (Snippet 11), im Repo aendert sich dadurch nichts.
Stand nach allen Schreibvorgaengen des Tages: **2 533 425 Zeichen**,
`active: true`, Router auf neun Seiten 200 ohne PHP-Fehler.

### Die drei Tooltips

Bei englischer Oberflaeche blieben `title="Land suchen"`, `"Mein Konto"` und
`"Warenkorb"` deutsch, waehrend `aria-label` uebersetzt wurde. **Ursache:** der
Laufzeit-Uebersetzer greift über `querySelectorAll('[aria-label]')` und setzte
nur `aria-label` — `title` wurde **nirgends** gesetzt (0 Treffer für
`setAttribute('title'`).

**Behoben an der Wurzel**, nicht an den 75 einzelnen Attributen: die
Uebersetzerzeile zieht `title` jetzt mit, aber nur wenn das Element eines hat.
25 Kopien, alle mit identischem Kontext geprüft (gewoehnliche Anweisung, kein
`return`, kein Pfeilrumpf). **Die Zahlungs-Symbole bleiben unberuehrt** — sie
tragen `title` ohne `aria-label` und werden vom Selektor gar nicht erfasst;
live nachgeprüft: Visa, Mastercard, TWINT, PostFinance Pay, Apple Pay,
Google Pay unveraendert.

Live auf Englisch gemessen: `Search countries` / `My account` / `Cart` in
**beiden** Attributen, keine deutschen Reste.

### Der Kicker

„Where are you from?" steht jetzt über der Shop-Hero — der Komma-Gedanke kam
im Shop vorher **kein einziges Mal** vor. Werte eins zu eins von der Landing:
Satoshi 15 px, Gewicht 500, versal, 0,22 em gesperrt, Gold `#C9A84C`.
Uebersetzt über `OF_I18N` wie jeder andere Text, alle vier Sprachen im
Woerterbuch (25 Kopien):

| Sprache | Text |
|---|---|
| en | Where are you from? |
| de | Woher kommst du? |
| fr | D'où viens-tu ? |
| es | ¿De dónde eres? |

Der Hero steht **einmal** im Snippet, die Markup-Einfuegung daher 1× — der
Kicker erscheint nur auf `/`, `/de/`, `/fr/`, `/es/` und auf keiner Unterseite.

### ⚠️ Die Falle, in die ich dabei getappt bin

Der Einfuegepunkt `.markbox{` stand im Code als **`.hero .markbox{`**. Meine
Einfuegung landete damit **zwischen** `.hero ` und dem Rest — Ergebnis: die
Kicker-Regel hiess `.hero .kicker` (harmlos), aber **`.markbox` verlor seinen
`.hero`-Vorsatz** und hätte fuer jedes `.markbox` irgendwo gegolten. Sichtbar
kaputt war nichts, die Medienabfrage `.kicker` verlor aber gegen die
spezifischere Basisregel und blieb wirkungslos.

**Korrigiert:** beide Selektoren tragen jetzt `.hero`. Nachgemessen —
375 px: Kicker 13 px / 2,34 px gesperrt, `.hero .markbox` 203×203, kein
Querscroll. 1440 px: 15 px / 3,3 px, Gold, 225×225, Video laeuft.

**Lehre:** vor einer Einfuegung an einem CSS-Anker pruefen, **was unmittelbar
davor steht**. Ein Selektor-Vorsatz ist unsichtbar, wenn man nur nach dem
Ankerwort sucht.

---

## ✅ Knopfverlauf auf beiden Seiten gleich — Shop live, Landing nicht gepusht (24.09.2026)

Landing und Shop tragen jetzt **zeichengleich denselben Knopfverlauf**:
`#FAD649 0% · #EF8031 50% · #EB356A 88% · #C131BF 96% · #6B46F1 100%`.
Alle fünf Markenfarben, Magenta und Violett in der Ecke.

**Der Shop ist bereits umgestellt** (Snippet 11, 2 519 491 Zeichen, `active:true`,
Router auf neun Seiten weiter 200 ohne PHP-Fehler). Die Landing ist committet,
aber **nicht gepusht**.

### Was daran wichtig ist — drei Irrtümer hintereinander

1. **Der Shop war nie „Drift".** Ich hielt den dort verkürzten Verlauf für eine
   schlampige Kopie und wollte ihn „auf die Quelle setzen". Im Code stand ein
   Kommentar mit nachgerechneten Kontrastwerten — eine **bewusste Entscheidung**.
   Hätte ich sie überschrieben, wäre aus 4,95 : 1 ein Kontrastfehler geworden.
   **In diesem Snippet erst nach einem Kommentar suchen, dann urteilen.**

2. **Das Verlaufsende zu messen ist zu streng.** Bei 135 Grad sitzt die letzte
   Farbe in der unteren rechten Ecke, wo **gar keine Schrift steht**. Am Ende
   wären es 3,56 : 1; hinter der Schrift sind es mit den Originalstufen
   **4,31 : 1**. Mit dieser zu strengen Zahl war der volle Verlauf ursprünglich
   verworfen worden. **Massgeblich ist der schlechteste Punkt hinter der Schrift.**

3. **Welcher Knopf der schlechteste Fall ist, hängt von der Seite ab.**

   | | schlechtester Knopf | Schrift reicht bis |
   |---|---|---|
   | Landing | der **kleinste** (Kopfzeile, 149×52) | t = 0,776 |
   | Shop | der **breiteste mit dem längsten Text** (`btn-terra`, 336×51) | t = 0,874 |

   Eine Zwischenfassung mit 35/70/85 ergab auf der Landing 4,484 — durchgefallen.
   Eine mit 40/78/90 bestand auf der Landing und fiel im Shop mit **4,308** durch;
   sie war kurz live. **Wer die Stufen verschiebt, misst beide Seiten nach.**

### Messwerte der jetzigen Fassung

| | schlechtester Kontrast |
|---|---|
| Landing, drei Knöpfe bei 375 und 1440 px | **5,36 : 1** |
| Shop, vier Verlaufsflächen bei 1440 px | **4,97 : 1** |

Zum Vergleich: dreistufige Fassung 5,73 : 1, sah aber **sichtbar flacher aus**
und wurde deshalb verworfen — Farben wegzulassen war der falsche Weg.

### Was der Vergleich sonst ergab

Die Prämisse der fremden Kritik („zwei verschiedene Marken") stimmt **heute nicht
mehr**. Gemessen bei 1440 px: **Hintergrund `rgb(10,10,10)` auf beiden Seiten,
dieselben Schriften (Cabinet Grotesk + Satoshi), der Claim im Hero wortgleich.**
Offen bleiben:

| | Landing | Shop |
|---|---|---|
| Eckenrundung | 4 px | 40 px (`.pill`) — **bewusst so gelassen** |
| Überschrift | 76 px / 800 | 32 px / 700 |
| Fliesstext | `rgb(255,255,255)` | `rgba(237,231,214,.82)` — **besser, nicht angleichen** |
| Kicker „Woher kommst du?" | vorhanden | **fehlt** |

**Noch offen und schon abgesprochen:** die drei `title`-Attribute, die bei
englischer Oberfläche deutsch bleiben (`Land suchen`, `Mein Konto`, `Warenkorb`
— je 25× fest im Snippet, während `aria-label` über `[aria-label]` zur Laufzeit
übersetzt wird), und der Kicker über der Shop-Hero.

---

## ✅ Menschen statt Mockups — fertig, nicht gepusht (24.09.2026)

Der Abschnitt „Die Stücke" zeigt jetzt **getragene Teile statt schwebender
Mockups**. Vorher war auf der ganzen Startseite kein einziger Mensch zu sehen —
bei einer Marke über Zugehörigkeit.

**Es wurde nichts neu erzeugt.** Beide Fotos stammen aus dem Shop. Wer hier
weiterarbeitet, soll das wissen: **der Bestand ist gross.** Je Land, Teil und
Farbe liegen Modellfotos mit Frau und Mann in den Ansichten frontal, Hüfte und
Taschen bereit — allein das Albanien-Shirt hat 191 Bilddateien. Higgsfield
anzuwerfen ist für die vier Live-Länder **nicht nötig**.

### Albanien statt Mexiko — ein echter Fehler weniger

Die Startseite warb mit einem **Mexiko**-Shirt. `/mexico/` ist im Shop
**pausiert und leitet mit 302 um** (gemessen am 24.09.2026). Die Seite bewarb
also ein Stück, das niemand kaufen kann. Jetzt Albanien — erster Drop, und im
Text der Länder-Linie steht es ohnehin an erster Stelle.

### Die zwei Fallen dabei

1. **Die Länderfotos haben keinen Alphakanal, die Logo-Fotos schon.** Geprüft an
   Original *und* Zuschnitten: `OneFam_*`-Modellfotos sind auf hellem Studiograu
   flachgerechnet, die `hf_*`-Fotos der Logo-Linie tragen `ALPH`. Wer ein
   Länderfoto freigestellt auf Schwarz stellen will, muss es erst freistellen.
   **Gelöst ohne Freistellen:** das Logo-Foto wurde auf denselben
   Studiohintergrund gesetzt (radialer Verlauf nach den am Albanien-Foto
   abgetasteten Eckwerten, rgb 240/239/241 → 210/203/208).
2. **Das Albanien-Modell stand 1,45× grösser im Bild als das Logo-Modell.**
   Nebeneinander fällt das sofort auf. Beide Silhouetten wurden ausgemessen und
   auf **Subjektbreite 66,4 gegen 67,3 %** und **Kopfoberkante 4,1 gegen 3,9 %**
   gebracht. **Wer die Bilder tauscht, misst nach** — nicht nach Augenmass
   beschneiden.

### Darstellung — kein zweites Muster erfunden

Rahmen wie im Foto-Abschnitt `WhyWeDoThis`: `aspect-[4/5]`, weiche Ecke, dünne
Linie, dunkler Verlauf unten, damit das helle Studiobild im dunklen Abschnitt
nicht als leuchtender Kasten steht. Die Seite zeigt Fotos **nur so**.

### Nebenbei aufgefallen, nicht geändert

Das Modellfoto von **Logo Black** (schwarzes Zeichen auf weissem Shirt) zeigt
eine **Standbein-Pose mit leicht gedrehtem Oberkörper** — beides verbietet die
eigene Bildregel. Deshalb wurde für die Logo-Linie das Foto mit dem
Verlaufs-Zeichen auf Schwarz genommen: es steht gerade **und** passt farblich
zum Albanien-Shirt. Das Logo-Black-Foto steht weiterhin im Shop.

### Geprüft

`npx tsc --noEmit` sauber · `npm run lint` ohne Befund · keine Verweise mehr auf
`shirt-logo` / `shirt-mexico` · Auslieferung über `/_next/image` **200, 1080×1350,
69 und 48 KB** · **1440 px:** zwei Rahmen je 420×525, gleich gross, kein
Querscroll, beide Verläufe vorhanden · **375 px:** 343×429, 16 px Rand, kein
Querscroll · Bildbeschreibungen in allen vier Sprachen gesetzt.

**Gewicht: 1531 KB PNG → 157 KB WebP.**

⚠️ **Ein Commit statt vier.** Die Schlüssel heissen nicht mehr `shirt_logo` /
`shirt_mexico`, sondern `traeger_logo` / `traeger_albanien`. Je Sprache einzeln
committet wäre jeder Zwischenstand ein fehlender Schlüssel und damit ein Fehler
zur Laufzeit. Alle vier Sprachen sind in dem einen Commit fertig.

---

## ✅ Family Code umgebaut — fertig, nicht gepusht (24.09.2026)

Von elf Punkten auf **vier Regeln plus lange Fassung**, in allen vier Sprachen,
Bauteil mit umgebaut. **Keine offenen Lücken mehr.** Committed, wartet auf Labis
Wort zum Push.

### Warum überhaupt

Die elf Punkte waren **Tugenden, keine Regeln** — „Love & Respect", „Gratitude",
„Growth". Eine Tugend kostet nichts und schliesst niemanden aus; genau das soll
dieser Abschnitt aber tun. Sie waren ausserdem die einzige Stelle der Seite, die
in Allgemeinplätzen sprach, während der Rest scharf formuliert ist. **Die Länge
war nicht das Problem, der Inhalt war es.**

Die vier decken die elf vollständig ab: Love&Respect + Diversity → 01, Open
Communication + Conflict Resolution → 02, Support/Growth/Responsibility → 03,
Shared Moments/Gratitude/Safety/Community Service → 04.

```
01  Wir nehmen einander ernst
02  Wir sagen es dir ins Gesicht
03  Wir machen uns nützlich
04  Wir schützen den Raum
```

### Woher die lange Fassung kommt — wichtig für jeden, der sie anfasst

**Sie ist nicht erfunden.** Labi hat am 24.09.2026 auf die Seite
`shop.onefam.ch/about-us/` verwiesen, wo die Geschichte schon steht. Die lange
Fassung ist daraus **abgeleitet**, nicht dazuerfunden:

| Quelle auf /about-us/ | wohin es geflossen ist |
|---|---|
| „Es begann mit einem einfachen Gefühl — im richtigen Raum zu sein, … wo du dich nicht erklären musstest" | trägt **alle vier** Absätze; 01 direkt, 02 und 04 als Folgerung daraus |
| „Wir reden nicht übers Wetter. Wir fragen, woran du arbeitest" | 01 — stand dort schon wörtlich |
| „Welches Land als Nächstes kommt, entscheidest du mit" | 03 — belegt, dass Nützlichkeit schon läuft |
| „Du siehst es sofort, wenn es jemand anderes trägt" | 03 — das Zeichen eröffnet das Gespräch |
| „Kein Ort, zu dem man geht. Ein Gefühl, das man trägt." | Schlusssatz der langen Fassung |

**Zwei Stellen sind Herleitung, nicht Erlebnis:** Absatz 02 und 04. Sie stimmen
und tragen, aber je ein persönlicher Satz würde sie stärker machen — ein Moment,
in dem jemand Labi etwas Unangenehmes direkt gesagt hat (02), und einer, nach dem
der Raum ein anderer war, weil etwas nach draussen ging (04). **Kein Hindernis,
nur die beste Stelle für später.**

### Die dritte Wiederholung ist weg

Die Kachel „Fam statt Masse" in `what_is_onefam` ist **gestrichen** — ihr Text
(„Nicht für alle. Und genau das ist der Punkt.") brachte die Selbstauswahl-Formel
ein drittes Mal. Gemessen auf der gerenderten Seite: **sichtbar jetzt 0×.** Die
zehn Treffer im Rohtext sind Meta-Beschreibung, og- und twitter-Tag und die
RSC-Nutzlast — unsichtbar, und die Meta-Zeile bleibt bewusst.
`WhatIsOneFam.tsx` ging dabei von `md:grid-cols-3` auf `md:grid-cols-2`, sonst
stünde auf dem Desktop eine leere dritte Spalte.

### Geprüft

`npx tsc --noEmit` sauber · `npm run lint` ohne Befund in den beiden geänderten
Bauteilen · alle vier Sprachen liefern **4 Regeln, 2 Kacheln, 0 Lücken** ·
Akkordeon öffnet (`aria-expanded` wechselt, 6 Absätze) · **375 px:** kein
Querscroll, 16 px Rand, Titel 24 px, Kachel 343 px, Knopf 72 px hoch ·
**1440 px:** kein Querscroll, Titel 36 px, Textbreite 664 px ≈ 54 Zeichen, zwei
Kacheln je 661 px gleich hoch · Gold `rgb(201,168,76)`, also der Token.

### Sprachregel eingehalten — beim Ändern mithalten

Die Exklusivität ist durchgehend **Selbstauswahl** formuliert: „du merkst selbst,
ob du hier richtig bist". Nirgends steht, dass *wir* jemanden auswählen. Das ist
Absicht — „Auswahl" und „ausgewählt werden" sind für die geparkte
Reise-Mechanik reserviert, und diese Grenze darf der Code of Conduct nicht
verwischen.

**Kein Layout mit Icons zurückholen.** Elf Karten mit lucide-Icons im Zweispalter
war das Layout jeder SaaS-Funktionsliste — das hat mehr Prestige gekostet als
die Textlänge. Und **nicht die vier Regeln einklappen**: ein Manifest, das man
aufklappen muss, ist keines. Nur die lange Fassung klappt.

---

## Stand am Ende des 22.09.2026

**Vier Nachrichten sind draussen und warten auf Antwort.** Labi liest seine Mails
selbst, ein Waechter ist nicht noetig (`tools/postfach-waechter.sh` gibt es
trotzdem, falls doch einmal gebraucht).

| An wen | Wann | Worum |
|---|---|---|
| **Robert Koch**, Mail | 21.09., 20:18 | **Ausfuehrer** bei Drittlandsendungen — eigener Betreff |
| **Robert Koch**, Mail | 22.09., 18:40 | **Preisanfrage Albanien** — Siebdruck 100 Stueck, Stick 30 Stueck, Versandkosten je Paket, dazu vier bisher uebergangene Punkte |
| **HW-Christian**, PodOS-Chat | 21.09. | Was am 16.09. am White Logo Hoodie geaendert wurde |
| **HW-Christian**, PodOS-Chat | 21.09. | Die **94 verlorenen Variationen** |

**Christian ist im Urlaub** (Robert am 22.09.) — im Chat kommt vorerst nichts
zurueck. Robert antwortet erfahrungsgemaess innerhalb eines Tages.

### Die Entscheidung, die am 22.09. gefallen ist

**Albanien ist der erste Drop.** Grund: grosse Diaspora. Technisch ausserdem das
leichte Ende — **genau 2 Farben**, am Original-EPS gemessen **0,01 % Verlust bei
1,0 mm**, 0,35 % bei 1,5 mm. **Albanien braucht in keinem Verfahren eine
vereinfachte Fassung.**

### Was jetzt geht und vorher nicht ging

- **Die EPS-Druckdaten sind erreichbar:** `~/Downloads/onefam-eps`, 253 Dateien,
  215 MB. ⚠️ **`~/Documents`, `~/Desktop` und externe Datentraeger sind fuer
  Claude Code durch TCC gesperrt** — alles, was gelesen werden soll, muss unter
  `~/Downloads` liegen.
- **Motiv → Land ist automatisierbar:** `tools/motiv-finden.py` vergleicht das
  Farbprofil einer PDF-Seite mit allen EPS. Albanien: PDF-Seite 6 → „Kopie 5",
  Abstand 0,085 gegen 0,429 beim Zweitbesten. **Der Treffer gilt erst, wenn die
  Flaggenkachel stimmt** — das Skript schreibt sie zur Sichtpruefung heraus.

### Was als Naechstes ansteht

1. **Roberts Antwort auf die Preisanfrage abwarten.** Ohne Stueckpreis und
   Versandkosten keine Kalkulation und kein Drop-Termin.
2. **Die 94 Variationen am White Logo Sweater** (ID 365, privat) sind weg —
   **nicht repariert**, bis Christian antwortet. Sollwert des Gesamtbestands:
   **3 218 Variationen ueber 42 Produkte**, aktuell 3 124.
3. **DTF ist weiterhin nicht umgestellt.** Robert am 22.09.: Labi muss es je
   Artikel selbst tun, **fuer alle Farben**. Wo die Einstellung sitzt, weiss
   niemand — in der Oberflaeche an fuenf Stellen vergeblich gesucht.
4. **Die Stickfassungen gibt es nicht mehr als Dateien.** Das ZIP ist nirgends
   auf dem Mac; die Pipeline in `tools/stickfassung/` braucht `opencv-python`,
   `scikit-image` und `pdftoppm`, **alle drei fehlen**.
   → `docs/stickdateien-bestand-22092026.md`

---

## Das Wichtigste zuerst — offene Punkte

| # | Was | Warum eilig |
|---|---|---|
| 1 | ✅ **Bestellung #4145 ist geklärt — es war eine Testbestellung** | Am 03.09.2026 in beiden Konten belegt: der Inhaber hat selbst gekauft (PayPal, eigene Kreditkarte; Belege liegen vor) und an einen Angehörigen nach Rheinfelden (Baden) liefern lassen. **Kein fremder deutscher Kunde** — die Aussage „keine Verkäufe an deutsche Kunden" gegenüber Konstanz hält also, es ist nichts nachzureichen. **Was bleibt:** die Lieferung nach Deutschland hat stattgefunden und ist umsatzsteuerlich eine Lieferung. → `behoerden-mwst-zoll.md` |
| 2 | **Antwort aus Konstanz abwarten** | Anfrage am 03.09.2026 raus, Bestätigung da. Antwort kommt **per Post nach Basel oder telefonisch**, nicht per Mail. Formlos und damit unverbindlich — reicht das nicht, folgt § 89 Abs. 2 AO (gebührenpflichtig). |
| 3 | **Ausführer-Vereinbarung mit Shirt-King** | Der deutsche Zoll gibt schriftliche Festlegung vor. Vor dem ersten echten Paket in ein Drittland klären, nicht danach. Dazu: fakturieren sie Drittlandsendungen mit oder ohne deutsche USt.? |
| 3b | 🇨🇭 **Unterstellungserklärung Ausland — Entwurf liegt bereit, bewusst nicht abgeschickt** | **Nicht zu verwechseln mit der Anfrage ans Finanzamt Konstanz** (die ist am 03.09.2026 raus und wartet auf Antwort). Das hier ist die **Schweizer** Seite: ein **freiwilliger Antrag** an die ESTV Bern, kein Fragebogen — Anknüpfungspunkt wäre das bestehende Aktenzeichen ESTV-ID `052.0428.7495`, Geschäftsfall `65zq0017`. **Der Entwurf liegt in `docs/entwuerfe/anfrage-estv-unterstellungserklaerung.md`; abgeschickt wird er, sobald echte Bestellungen in die Schweiz laufen.** Am 08.09.2026 gerechnet: ein Schweizer Kunde zahlt für einen Hoodie **93 CHF im Shop plus 7.53 Einfuhrsteuer und Zustellgebühr — all-in rund 112 bis 120**. Mit eigener Einfuhr zahlt er **93 und fertig**, und es kostet **7 CHF Marge** statt 30, die eine Preissenkung unter die Zollfreigrenze kosten würde. Preise senken löst es **nicht**. Drei Annahmen darin sind unbelegt (Satz 8,1 %, Versand im Steuerwert, Höhe der Zustellgebühr). → `behoerden-mwst-zoll.md` |
| 4 | Widerrufsrecht anwaltlich prüfen | Pauschaler Ausschluss ist nach deutschem Verbraucherrecht vermutlich angreifbar. Vor Launch. **Das geplante Siebdruck-Modell gehört mit auf den Tisch** — bei vorproduzierter Auflage fällt das Argument ganz. → `druck-und-lieferant.md` |
| 5 | **PayPal-Altkonto bereinigen** | Der Zahlungsweg läuft bereits über Payrexx Pay (am 04.09.2026 nachgemessen), es fliesst nichts mehr über PayPal. Übrig bleibt das alte Händlerkonto mit 38,23 EUR Guthaben, das für den Shop nicht taugt. Einzelheiten beim Inhaber. **Nachtrag 10.11.2026 (Labi):** Das Konto wurde von PayPal **gesperrt**, weil ein verlangter Nachweis nicht erbracht werden konnte. Am 10.11.2026 nach Labis Anmeldung nachgesehen, nur gelesen: Das Konto ist **dauerhaft deaktiviert**. Verfügbar sind −0,01 EUR, **38,24 EUR sind einbehalten**. Der einzige Eingang ist die Zahlung vom 23.07. über +38,23 €, einen Abgang gibt es nicht. PayPal hält Restbeträge laut Hinweis „bis zu 180 Tage“ zurück, danach lassen sie sich abbuchen. Ab welchem Tag die 180 Tage zählen, steht dort nicht. **Das Geld ist also nicht weg, sondern gesperrt.** Abholen kann es nur Labi, mit einem hinterlegten Bankkonto. Begründung und Referenznummer der Sperre sind bewusst nicht hier, weil das Repo öffentlich ist. **Wiedervorlage 15.01.2027** (Erinnerung in der Erinnerungen-App von Labi angelegt). |
| 6 | **Shirt-King: Antwort auf die Rueckmail abwarten** | Robert hat am **15.09.2026** geantwortet: **DTF ist im Print-on-Demand umstellbar.** Die Umstellung der drei Artikel ist **am 15.09.2026 um 18:01 per Rueckmail beauftragt**, dazu Fragen zur einheitlichen Druckgroesse, zum Stick und dazu, ob Siebdruck und Stick die feinen Motive tragen oder DTG/DTF besser ist. **Nach der Umstellung: Testbestellung und Waschtest — macht Labi.** → „Shirt-King: Antwort und Rueckmail — 15.09.2026" unten, `druck-und-lieferant.md` |
| 7 | ⚠️ **Preise gesetzt — Ursache gefunden, aber nicht behoben** | Am 07.09.2026 standen **364 Variationen** wieder auf der alten Reihe (Logo-Shirt 35 statt 40, Logo-Sweater 60 statt 65; zwei der vier Produkte **oeffentlich verkauft**). Gesetzt und vollstaendig nachgemessen: 42 Produkte, 3 210 Variationen, **0 Abweichungen**. **Die Ursache liegt bei Shirt-King:** deren Schluessel „heldenwerbung-409340" (Lesen/Schreiben) schrieb heute zweimal die alten Preise zurueck. **Es kommt wieder, solange PodOS die alten Werte fuehrt.** → siehe „Preise: die Ursache" unten und Punkt 11 |
| 8 | ✅ **zahls.ch: EUR-Konto freigeschaltet — 24.09.2026** | Die Pruefung ist durch: im Assistenten steht „Sie haben Ihr Konto bereits eingerichtet", unter Payrexx Pay **Zahlungen gruen · Auszahlungen gruen**, der Sperrhinweis in den Auszahlungseinstellungen ist weg, aktivierte Waehrungen **CHF und EUR**. Die Erklaerung zum deutschen Konto wurde akzeptiert. **Ungetestet bleibt der erste echte Geldfluss** — es ist nie eine Auszahlung gelaufen, und beide Konten lauten auf eine Privatperson. → „zahls.ch nachgesehen" unten |
| 9 | ✅ **Hero umgebaut — erledigt 07.09.2026** | Marke jetzt als quadratischer Block ueber der Ueberschrift statt als formatfuellender Hintergrund; Laenderkacheln direkt hinter den Hero gezogen. Erstes Kleidungsstueck: **920 → 438 px** (Referenzfenster 1440 × 685), **1519 → 540 px** (390 × 844). Entschieden: Kacheln, **nicht** das Lifestyle-Bild — das zeigt Brasilien, und `/brazil/` ist pausiert. → unten „Hero umgebaut" |
| 10 | 🎨 **Shop-Design: Startseite fertig, Unterseiten offen** | Stand 08.09.2026: der Hinweis „weitere Laender folgen" ist als Zeile unter der Kachelreihe zurueck, in allen vier Sprachen (Seite 4 666 → **4 712 px**). Die doppelten Fusszeilen und die 18 Galeriebilder waren **keine Befunde** — nachgeprueft, siehe unten. Die Signature-Reihe auf `/shop-by-country/` steht ebenfalls auf **vier** Kacheln (Seite 13 501 → **13 215 px**). **Die 14 Router-Seiten gehoeren nicht hierher:** den acht umgeleiteten fehlen die Modellbilder, das ist ein Laenderlauf, kein Design (→ „Die 14 Router-Seiten nachgezaehlt"). Die Laenderwand ist am 08.09. von **11 706 auf 1 043 px** gekuerzt (Seite 13 215 → **3 063**, Handy 31 299 → **5 511**), die kaputte Suche behoben. Der Sprach-Cookie-Fehler ist behoben (Snippets 42 und 26 lesen jetzt die Adresse vor dem Cookie). Die Produktseite hat eine **neutrale Buehne** statt des warmen Cremes — die Fotos sitzen jetzt randlos. **Weiter offen:** die Karte ist 1 080 statt 1 360 px breit (erst neue Bildgroessen noetig), die Produktfotos brauchen einen **einheitlichen Hintergrund beim Ausgeben**, `/de/warenkorb/` und `/de/kasse/` verlieren ihr Sprachpraefix — **nachgemessen und bewusst nicht gebaut**, weil kein Link dorthin fuehrt, die Sprache ueber das Cookie erhalten bleibt und die Seiten `noindex` tragen. |
| 11 | ✅ **Preis-Rueckschreiben ist entschaerft — Snippet 108 stellt zurueck** | **Am 08.09.2026 zum dritten Mal passiert** (08:32–08:34, 188 Variationen, beide Sweater auf 60 statt 65; einer davon **publish**). Zurueckgesetzt und vollstaendig nachgemessen: 42 Produkte, 3 218 Variationen, 0 Abweichungen. **Neu belegt:** der Sync schreibt **nur den Basispreis**, und der ist **CHF** — die EUR-Festpreise bleiben unberuehrt. Die ankommenden Werte 35 / 60 sind die gerundeten **EUR**-Preise. **Deshalb waere „EUR-Preise in PodOS eintragen" der falsche Schluss.** Bitte an Shirt-King, in dieser Reihenfolge: **gar keine Preise schreiben**, sonst CHF 40 / 65 / 75 — und die Frage, ob PodOS ueberhaupt CHF fuehren kann. **Seit dem 08.09.2026 faengt Snippet 108 es ab** (geprueft: falscher wie leerer Preis springen sofort auf den Sollwert zurueck). Die Bitte an Shirt-King ist damit **kein Sperrpunkt mehr**, nur noch eine Information. |
| 12 | 🧵 **Stickerei: gemessen, und eine Frage bleibt offen** | Am 12.09.2026 selbst nachgesehen und zweimal gemessen. **Shirt-King bietet Stickerei — ab 30 Stueck je Motiv** (Website; im Kundenportal-Katalog steht sie nicht, sie laeuft ueber Anfrage). **Das Motiv:** Strichzeichnung mit unterbrochenen Strichen, die Flagge liegt **in** den Strichen; Strichbreite **4,6 mm** am Shirt, **11,1 mm** am Hoodie. Vorgabe von Labi: **es darf nichts weggelassen werden.** Danach gemessen (Anteil der Flaeche unter 1 mm): am Shirt **116 von 196** Motiven ohne Verlust, **26** verlieren ueber 5 % (schlechtestes San Marino, 39,6 %). **Am Hoodie kann die Webdatei es nicht beantworten** — ein Pixel waere dort 1,05 mm gross. **Dafuer braucht es die EPS-Dateien von der Platte „Labi extern", und dafuer muss Claude Code lokal auf dem Mac laufen.** → `stick-und-druck-je-land.md` |

### Nachtrag 21.09.2026 — was sich an diesen Punkten geaendert hat

| Punkt | Neuer Stand |
|---|---|
| **6** | **Robert hat am 16.09.2026 ein zweites Mal geantwortet** (lag ungelesen im Postfach). Kernsatz: **1 bis 1,5 mm Mindeststrichstaerke fuer alle Druck- UND Stickverfahren.** Siebdruck haelt er fuer „eher unrentabel", empfiehlt DTF. **Stick: 30 Stueck zaehlen ueber Shirt, Sweater und Hoodie zusammen** — die offene Frage ist beantwortet. Brustmotiv **8–10 cm**. Punchkosten und Stichpreis weiterhin **nicht** genannt. **Antwort ist am 21.09.2026, 17:52 raus.** → `druck-und-lieferant.md` |
| **7 / 11** | ✅ **Die Ursache ist gefunden und an der Wurzel behoben.** In PodOS stand die Signature-Linie auf **35 / 60 / 70**, die Laenderlinie auf 40 / 65 / 75. Die Preis-Wache zaehlte **3'430** Vorfaelle, am 21.09. um 11:26–11:27 ein Durchlauf ueber `onefam-white-logo-sweater` mit „60 statt 65". **Am 21.09. in PodOS auf 40 / 65 / 75 gesetzt**; seitdem steht der Zaehler still. **Aber dabei hat `OneFam White Logo Sweater` (365, privat) seine 94 Variationen verloren** — Gesamtbestand 3'218 → 3'124. Christian ist gefragt, **Antwort steht aus.** → `REGEL-preise.md` |
| **12** | Die Messung vom 12.09. an den Webdateien ist ueberholt. **Am 21.09. alle 252 Motive am Original gemessen** (`tools/sieb-messen.py`, neun Grenzen in einem Durchlauf): bei 0,3 mm liegt **kein einziges** Motiv ueber 5 %, bei Roberts 1,5 mm sind es **45**. Der Engpass des Siebdrucks ist **nicht die Feinheit, sondern die Farbzahl** — 31 Motive brauchen mehr als sechs Siebe, Ecuador 26. → `siebdruck-statt-stick.md`, `docs/sicherungen/siebdruck-messwerte-252.csv` |

**Neu aufgemacht am 21.09.2026:**

| # | Was | Stand |
|---|---|---|
| 13 | **DTF-Umstellung: Robert und Christian sagen Gegenteiliges** | Robert (15. und 16.09.): „koennen wir umstellen". Christian (16.09., PodOS-Chat): kann es **nicht global**, Labi muesse es **je Variante** selbst tun, es sei **farbabhaengig**. Deshalb ist seit dem 15.09. nichts passiert. **Labis Vorgabe: kein gemischtes Verfahren innerhalb einer Linie** — Christians Abkuerzung „nur die dunklen Farben" ist damit abgelehnt. In beiden Faeden gefragt. |
| 14 | **94 Variationen am White Logo Sweater verloren** | Beim Setzen der PodOS-Preise am 21.09., 16:46:37 Serverzeit. Produkt ist **privat**, Kunden sehen nichts. **Nicht repariert** — erst Christians Antwort abwarten, sonst wird Handarbeit doppelt gemacht. **Neue Regel: nach einer PodOS-Preisaenderung den Variationsbestand zaehlen, Sollwert 3'218 ueber 42 Produkte.** |
| 15 | ✅ **Ausfuehrer-Anfrage am 21.09.2026, 20:18 raus** — eigener Betreff, eigener Faden | Punkt 3 oben liest sich, als sei sie nie gestellt worden. Tatsaechlich hat Labi sie vor rund zwei Monaten im PodOS-Chat gefragt; Christian: „dein Fall ist sehr Speziell, muessen wir pruefen lassen". Danach hat sich der Begriff **„Spezialfall" auf das Shopify-Thema verschoben**, und mit dessen Erledigung galt auch die Zollfrage als erledigt. **Sie wurde nie beantwortet.** Deshalb am 21.09.2026 neu gestellt, getrennt und ohne anderes Thema daneben — vier Fragen: schriftliche Bestaetigung der Ausfuehrerrolle, Ausgangsvermerk fuer die Buchhaltung, Versandstandort (Teltow oder Partnerbetrieb), Fakturierung bei Drittlandsendungen. → `docs/entwuerfe/anfrage-ausfuehrer-heldenwerbung.md` |

### Nachtrag 22.09.2026 — Roberts dritte Antwort

| Punkt | Neuer Stand |
|---|---|
| **13** (DTF-Widerspruch) | ✅ **Aufgeloest.** Robert am 22.09.: „hier gab es leider eine Misskommunikation" — **Labi muss es je Artikel selbst umstellen**, und zwar **fuer alle Farben**, „da sonst unterschiedliche Druckbilder zwischen DTG und DTF entstehen". Damit ist Labis Vorgabe vom Lieferanten bestaetigt. **Wo die Einstellung sitzt, weiss Robert nicht** und erkundigt sich. |
| **2** (Stickpreise) | ⚠️ **Halb beantwortet. Punchkosten: 65 € einmalig je Motiv.** Garn: 100 % Polyester. **Der Stueckpreis fehlt weiter** — Robert braucht dafuer „1:1 die finalen Motive inklusive der gewuenschten Stickgroesse". |
| **Stick als POD** | ❌ **Erledigt, negativ.** „Wir bieten kein POD im Stickbereich an, auch wenn die Option im Backend eventuell noch angezeigt wird. Das werden wir noch anpassen." Das OFM-Feld unter *Advanced* fuehrt zu nichts. **Stick bleibt eine Auflage ab 30 Stueck.** |
| **Strichstaerke** | ✅ **Endlich je Verfahren.** Digitaldruck und Stick **1,0–1,5 mm**, **Siebdruck 0,5–1,0 mm**. Korrigiert die Pauschalauskunft vom 16.09. → `docs/siebdruck-statt-stick.md` |
| **DTF-Pflege** | ✅ Auf links, max. 30–40 °C Schonwaschgang, mildes Feinwaschmittel, kein Weichspueler, keine Bleiche. Gehoert in Produktbeschreibung und Pflegeetikett. |

**Die Zahl, die zaehlt: 65 € Punchkosten je Motiv.** Alle 252 zu punchen waeren
**16 380 €**, bevor ein Teil gestickt ist. Ein einzelnes Land kostet 65 € plus
30 Stueck Mindestmenge — **das spricht fuer das Drop-Modell und gegen einen
Vollausbau.**

**Zum zweiten Mal nicht geliefert:** die Druckdateien zu `SKO25223869` und `#4145`.

---

**Am 21.09.2026 abends, nach vollstaendiger Durchsicht des PodOS-Chats:**

| # | Was | Stand |
|---|---|---|
| 16 | ✅ **Retouren sind beantwortet — und sie kosten** | Christians Antwort lag seit rund sechs Tagen in einem eingeklappten Thread. **Keine Erstattung der Produktionskosten bei Ruecksendung**, ausser bei Reklamation; die Ware geht zurueck an OneFam. **Der Pool-Anteil wird zurueckgebucht, COGS und Versand bleiben haengen.** Gehoert ins Kostenmodell und in die Widerrufs-Abwaegung. |
| 17 | ✅ **Connector-Fehler behoben, #5164 erstattet** | Wortlaut des Fixes liegt vor: PodOS uebernimmt eine WooCommerce-Bestellung erst, wenn dort der Zahlungsstatus bestaetigt ist. Die Gutschrift von 42,82 € ist auf der Kreditkarte eingegangen. **Punkt erledigt.** |
| 18 | ⚠️ **Vorbestellungen bringen ueber PodOS keinen Preisvorteil** | Christian woertlich: „Da innerhalb der Cloud, es keine Staffeln gibt, wuerden Vorbestellungen keinen preislichen Vorteil mit sich bringen." **Das Drop-Modell rechnet sich nur ausserhalb der Cloud** — als Auflage bei Shirt-King direkt (Siebdruck ab 100, Stick ab 30). |
| 19 | ❓ **Rohteil `STSU178` — Freischaltung hakte, Ausgang unbekannt** | Vor drei Monaten: `STSU177` freigeschaltet, bei `STSU178` wurde die Aenderung nicht uebernommen, Entwickler informiert. **Ob es je erledigt wurde, steht nirgends.** Relevant, falls der Rohteilwechsel kommt. |

→ Alles belegt in `docs/podos-chat-vollstaendig-21092026.md`

---

**Der Trichter bleibt geparkt** (freie Auswahl, Käufer-Voting) bis zur rechtlichen
Freigabe. Nicht als toten Code aufräumen.

**Am 06.09.2026 wurde der Shop gründlich überarbeitet** — Preise, Sprachen, Schriften,
Menü, Hero. Alles Einzelne steht weiter unten unter „Shop-Design unter der Lupe"; die
Sollwerte aus fünf Referenzshops in `REFERENZ-shopdesign.md`.

---

## Was zuletzt gemacht wurde — neueste zuerst

### Shop nachgemessen gegen eine fremde Kritik — 24.09.2026

Landingpage und Shop wurden von aussen kritisiert. Geprueft wurde jede
nachpruefbare Behauptung: 42 Produktadressen, 315 Variantenpreise, die
Laenderliste, die Umleitungen und vier beanstandete Links. **Kein Preisfehler,
keine verwaiste Kaufseite, die Mexico-Umleitung ist gewollt.** Uebrig blieben zwei
tote Fusszeilen-Links auf der Shop-Startseite — **noch am selben Tag in Snippet 11
behoben** (2 496 710 → 2 496 742 Zeichen, live gegengemessen). Alle Zahlen stehen
oben im Abschnitt vom 24.09.2026.


### Shirt-King: Antwort und Rueckmail — 15.09.2026

**Robert Koch hat am 15.09.2026 um 15:18 geantwortet.** Das Entscheidende:
**DTF ist fuer unsere drei Artikel im Print-on-Demand umstellbar.** Profile je
Artikel oder Motiv gibt es dort nicht. Im Siebdruck zaehlen Shirt, Sweater und
Hoodie **zusammen** auf die 100 Stueck, aber **nur bei gleicher Druckgroesse**.
Heute sind es 6,9 und 16,6 cm, also zwei. Alle Antworten stehen als Tabelle in
`druck-und-lieferant.md`.

**Rueckmail am 15.09.2026 um 18:01 gesendet** (T-Online, selber Verlauf), mit
Labis Freigabe. Inhalt: DTF-Umstellung beauftragt; welches Verfahren bei
`SKO25223869` und #4145 lief, plus deren Druckdateien; empfohlene einheitliche
Druckbreite; Stickkosten und Mindestmenge; und **ob Siebdruck und Stick die feinen
Motive detailliert tragen oder DTG/DTF besser ist**. Mitgeschickt sind vier Motive
(White, Albanien, Montenegro, San Marino) und die Uebersicht. Die Mail nennt sie
ausdruecklich **Anschauung, keine Druckdateien**. Im Quelltext der gesendeten Mail
geprueft: jede der fuenf Dateien genau einmal.

**Zwei Befunde nebenbei:**

- **Die Motive waren am 03.09.2026 gar nicht mitgegangen.** Laut Gesendet-Ordner
  hatte die Mail um 13:51 keinen Anhang und die um 14:08 nur zwei Fotos. Die Doku
  hatte „mit den Motiven als Vektor-PDF" notiert; das ist korrigiert.
- **„Das Weiss deckt bei allen Teilen nicht" gilt nicht uneingeschraenkt.** Labi:
  Der Drummer-Hoodie `SKO24209460` (05.10.2024) war **Albanien auf Schwarz, DTG,
  und sah gut aus**. Er ist deshalb aus der Mail genommen. Albanien hat aber kaum
  Weiss, der Druck belegt also die Farben, **nicht die Weissdeckung**.

**Aus Labis Entwurf vor dem Senden gestrichen:** „8 cm Motivbreite", „12,2 cm
Rahmen" und eine Tabelle „duennste tragende Farbflaeche" (2,06 mm Median, 0,24 mm
San Marino). Die 80 mm sind die am 12.09. als falsch erkannte Zahl, die mm-Werte
sind nirgends belegt. **Nicht wieder verwenden.**

**Fallen beim Senden ueber Apple Mail per AppleScript:**
- **Ein sichtbares Antwortfenster holt sich die Tastatur.** Was Labi gleichzeitig
  in Claude tippte, landete zweimal oben im Mailtext („N das", „eg"). Deshalb
  ohne Fenster anlegen (`reply … without opening window`, nicht `visible`), den
  Inhalt pruefen und direkt `send`.
- **`mail attachments` einer gesendeten Mail zeigt falsche Namen** (San Marino
  doppelt, White fehlte). Belastbar ist nur der Quelltext (`source`,
  `filename=`).

**Offen:** Roberts Antwort auf die Rueckmail. Nach der DTF-Umstellung:
Testbestellung und Waschtest, beides macht Labi.

### PodOS-Schluessel und COGS-Abgleich: bewusst ueberholt, nicht verloren — 14.09.2026

**Kurz:** Der Abgleich „Kosten von PodOS synchronisieren" in `/admin/pool` laeuft
nicht, und das ist **kein verlorener Stand**, sondern Folge einer bewussten
Entscheidung. Die Produktionskosten kommen seit dem 01.09.2026 **von Hand aus dem
Margenrechner**, nicht aus PodOS.

#### Was am 14.09.2026 gemessen wurde

| | |
|---|---|
| `/admin/pool` (angemeldet) | meldet „**PodOS-API noch nicht konfiguriert**", **kein** Sync-Knopf |
| Vercel `webseite-one-fam` | `PODOS_API_KEY`, `PODOS_PROJECT` (beide geschuetzt), `PODOS_API_BASE`, `PODOS_COST_FIELD` — **alle vorhanden**, „Production and Preview", angelegt 4. Juli |
| Produktion auf `onefam.ch` | Commit `4108140` vom 08.09.2026 — also **nach** dem 4. Juli gebaut |
| Code seit dem ersten Commit (21.06.) | liest exakt `PODOS_API_KEY` / `PODOS_PROJECT` — kein Namenswechsel |
| Vercel `onefam-kennzahlen` | keine Variablen |
| `.env.local` lokal | keine PODOS-Zeilen |
| Make.com | keine PodOS-Verbindung |
| `product_costs` | **42** Eintraege, alle Quelle `kalkulation-20260807`: Hoodie 30.17, Sweater 24.76, Shirt 14.12 |
| `cost_config` 2026 | Anteil **10 %**, Gebuehr 2,9 % + 0.30 |

**Schluss:** Namen stehen in Vercel, die Seite haelt PodOS trotzdem fuer nicht
eingerichtet → **mindestens einer der beiden Werte ist leer**. Nicht einsehbar
(geschuetzt), aber jede andere Ursache ist ausgeschlossen.

#### Wie es dazu kam — aus den Sitzungsprotokollen

1. **04.07.2026** (Sitzung „Shopify intigration"): P2 samt PodOS-Client gebaut. Der
   Schluessel war da noch **ausstehend bei Christian**. Anteil auf 20 % gesetzt;
   Inhaber-Entscheidung: **mit Kosten warten, bis echte Werte da sind**. Die
   PodOS-Variablen stammen von diesem Tag — offenbar ohne echten Schluessel.
2. **01.09.2026** (Migrationen `0010`–`0013`): Kosten **von Hand** hinterlegt,
   Anteil auf **10 %**. Schluessel = WooCommerce-`product_id`, weil **der Shop keine
   einzige SKU fuehrt** (`shop-und-pool-details.md`). In `stand.md` steht dazu
   woertlich: „unsere Kosten kommen aus `product_costs` (Margenrechner), **nicht**
   aus PodOS".

#### Warum der Abgleich ohnehin nicht passen wuerde

- **SKU gegen Produktnummer:** der Abgleich schreibt nach PodOS-SKU, der Pool sucht
  nach WooCommerce-`product_id`. Selbst mit gueltigem Schluessel wuerden die
  PodOS-Zeilen **keiner Bestellung zugeordnet**.
- **Er verschluckt Fehler:** `fetchProductCosts` faengt jeden Fehler mit
  `catch { break; }` ab. Ein falscher Schluessel ergibt „erfolgreich, nichts
  geschrieben" — kein 401, keine Meldung. **Ein „es passiert nichts" nach dem
  Klick ist deshalb kein Befund.**
- **Ueberschreib-Risiko:** bei gleicher SKU ersetzt der `upsert` einen Handwert.

#### Wer das wieder anfasst

Nur sinnvoll, wenn Kosten kuenftig **automatisch** aus PodOS kommen sollen. Dann
in dieser Reihenfolge: (1) Abgleich so umbauen, dass er Fehler meldet und nur
„gesetzt/leer" anzeigt, (2) SKU-Zuordnung zu `product_id` klaeren,
(3) Private Secure Key aus PodOS → Projects → Settings → **API Settings** in
Vercel eintragen und neu bereitstellen. **Bis dahin ist nichts zu tun.**

#### Nebenbefunde vom selben Tag

- **Retouren bei PodOS:** Christian am 14.09.2026 im Faden gefragt, ob physische
  Ruecksendungen ueber API oder Ereignis kommen. **Geld** bei Erstattung/Storno ist
  schon geloest: WooCommerce-Webhook bucht `refunded`/`cancelled`/`failed` zurueck
  (`reversePoolForOrder`). Die Detailseiten der PodOS-API-Doku laden nicht
  (Ladekreis), eine oeffentliche Doku gibt es nicht.
- **Supabase-Werkzeug:** jede SQL-Abfrage, auch `select 1`, lief in einen
  Verbindungs-Timeout — die Live-Seite las ihre Daten zur selben Zeit normal. Ein
  Werkzeug-, kein Datenbankproblem.
- **Vercel-Logs** reichen im Hobby-Tarif nur **1 Stunde** zurueck.


### Stickbarkeit an den EPS-Druckdaten nachgemessen — 12.09.2026

**Die Messung an den Webdateien ist ersetzt.** Gemessen sind jetzt die **253 EPS** der
Länderkollektion von der externen Platte, gerendert mit Ghostscript auf 1 142 bis
1 146 px Motivbreite — **0,145 mm je Pixel am Hoodie, 0,060 am Shirt**, beides unter
der 0,20-mm-Schwelle, ab der das Messskript warnt.

**Hoodie 166 mm:** 213 von 253 unter 0,5 % Verlust (152 davon exakt 0,00), 20 · 16 ·
**4 über 5 %** (Portugal 7,1 · Haiti 6,9 · Serbien 6,5 · Spanien 6,2).
**Shirt/Sweater 69 mm:** 173 · 28 · 20 · **32 über 5 %**, schlechtestes San Marino 25,7.

**Der Befund, der zählt:** die alte Tabelle war in **beide** Richtungen falsch — an
denselben 196 Ländern werden 114 jetzt niedriger, **36 höher** gemessen. Argentinien
stand in der besten Gruppe und liegt am Shirt bei 12,8 %. Die Warnung „zu grob
aufgelöst" galt nicht nur dem Hoodie, sondern **auch der 69-mm-Tabelle** (0,44 mm/px).

**Zwei Dinge sind offen:** Mayotte liegt zweimal vor, und ein Motiv (Kopie 99) ist
keinem Land zuzuordnen. Russland fehlt in der Sammlung ganz.

Alles Einzelne mit Länderlisten: `stick-und-druck-je-land.md`. Die freigestellten
Motive liegen unter `~/Documents/onefam-stickmessung/motive/`, ausserhalb des Repos.


### Motive nachgemessen — und die Hoodie-Frage bleibt offen — 12.09.2026

**Eine eigene Annahme ist umgefallen, und eine uebernommene Zahl war falsch.**
Die Laendermotive sind **keine** Flagge hinter einem Gesicht, sondern eine
**Strichzeichnung** mit unterbrochenen Strichen; die Flagge liegt **in** den
Strichen. Und die Motivbreite ist **nicht** 80 mm — kanonisch gemessen stehen im
`RUNBOOK-laenderlauf.md`: **Hoodie 166 mm, Sweater und Shirt je 69 mm**.

| Messwert | Shirt / Sweater | Hoodie |
|---|---|---|
| Druckbreite | 69 mm | **166 mm** |
| Strichbreite | **4,6 mm** | **11,1 mm** |
| Motivflaeche | rund 1 250 mm² | rund **7 240 mm²** |
| Stiche (Faustwert) | rund 1 900 | rund **11 000** |

**Labis Vorgabe: es darf nichts weggelassen werden.** Damit faellt die mittlere
Gruppe („vereinfacht sticken") weg, und gemessen wird nur noch eines: **der Anteil
der Motivflaeche in Teilen, die schmaler als 1 mm sind** — unter dieser Grenze gibt
es keinen Satinstich.

| Verlust am Shirt | Motive |
|---|---|
| unter 0,5 % — ohne Weglassen stickbar | **116** |
| 0,5 bis 2 % | 35 |
| 2 bis 5 % | 19 |
| ueber 5 % | **26** |

Schlechteste: San Marino 39,6 %, Serbien 21,6 %, Sri Lanka 19,2 %, Kambodscha 18,5 %,
Bhutan 18,1 %, Afghanistan 16,7 %.

**Am Hoodie rechnet dieselbe Messung fuer alle 196 Motive 0,00 % heraus — und das
ist ein Artefakt, kein Befund.** Die Webdatei hat 158 px Motivbreite; bei 166 mm ist
**ein Pixel 1,05 mm** gross, feineres kann darin gar nicht vorkommen. Die Richtung
stimmt (der Hoodie loest sehr viel), belegen laesst es sich **nur an den
EPS-Dateien** auf der externen Platte — und dafuer muss Claude Code **lokal auf dem
Mac** laufen, aus der Cloud-Sitzung gibt es keinen Zugriff darauf.

**Drei Grenzen hebt die Groesse nicht auf:** die Nadel (unter 1 mm kein Satinstich,
Schrift braucht 4 bis 5 mm), die **Farbwechsel im Strich** (bis 18 Hauptfarben je
Motiv), und die **Stichmasse** am Hoodie (rund 11 000 Stiche sind steif, schwer und
gehen in den Preis).

**Stickerei bei Shirt-King ist belegt:** angeboten **ab 30 Stueck je Motiv**. Damit
ist Stick **kein Print-on-Demand**, sondern eine Auflage — fuer die **Signature**
erreichbar, fuer 252 Laendermotive nicht.

**Zur Haltbarkeit, weil es verwechselt wird:** DTG **blaettert nicht ab**, es
**verblasst** — die Tinte sitzt in der Faser. Was sich loesen kann, ist die
**DTF-Folie**, weil sie aufliegt.

**Garn:** **trilobales Polyester** statt Viskose. Viskose glaenzt staerker, wird
aber nach mehreren Waeschen matt. Recherche, nicht gemessen.

### Stickerei, Modellwechsel und Stick-oder-DTG je Land — 12.09.2026

> **Teilweise ueberholt vom Eintrag darueber (gleicher Tag, spaeter).** Gueltig bleibt
> hier alles zum **Modellwechsel** und zu den Preisen. Ueberholt sind die
> Motivbeschreibung (Flagge dahinter) und die Einteilung 60/112/24 — beides ist
> nachgemessen worden.

Zwei KI-Sitzungen (eine ohne, eine mit Projektzugriff) sind in
**`docs/druck-und-lieferant.md`** aufgenommen — wieder **dort** und nicht als
neue Datei, weil die Datei DTG, DTF, Siebdruck und Shirt-King schon behandelt.
**Als Recherche- und Einschaetzungsstand gekennzeichnet, nicht als Befund.**

**Der eigentliche Gewinn steckt im Stick:** die einfarbige Signature (Logo
Black, Logo White, Volltoene) laesst sich sticken, und **Garn deckt immer**.
Damit waere das Weiss-auf-Schwarz-Problem der Signature geloest — **ohne**
Siebdruck und **ohne** die Mindestmenge 100. Das bunte Logo mit Verlauf geht
nicht. Bei den Laendern lohnt Stick nur fuer wenige: jedes Motiv muss einmal
aufbereitet werden, und das kostet je Motiv — bei 252 Laendern ist das der
Kostentreiber.

**Drei Punkte der Analyse waren falsch und sind dort richtiggestellt:** die
Laendermotive sind **Flaechen** (Gesicht plus Flagge), keine Linien oder Routen;
**Stick steht nicht im Shirt-King-Katalog** (acht Optionen, Preisstand
16.03.2026) und waere separat anzufragen; und **DTG oder DTF ist nicht frei
waehlbar**, sondern haengt fest am Rohteil.

**Zum Modellwechsel (Creator 2.0 → Freestyler, Cruiser 2.0 → Slammer):**
gerechnet, aber nicht empfohlen. Einkauf **+6,72 €** und **+10,54 €** je Stueck,
Herstellkosten damit **14,12 → 21,52 CHF** (Shirt) und **30,17 → 41,77 CHF**
(Hoodie, Slammer; Striker 51,20). Die Verkaufspreise 75 / 65 / 40 sind gesetzt,
der Wechsel geht also **voll zulasten der Marge und des Pool-Anteils**. Dazu
kaemen eine **neue Kosten-Migration** (0010 ist angewendet und wird nie
geaendert), die Pruefung von `item_kind` in der Versandstaffel und **alle
Modellbilder neu**, weil Druckmasse und Ghost-Referenz je Schnitt geeicht sind.
Der **„Ledger" aus der Analyse existiert im Katalog nicht.**

**Nebenbei aufgenommen, rechtlich zu pruefen (Arbeitsregel 12):** die Analyse
haelt einen Namenskonflikt mit der Hostel-Kette *Onefam Hostels*
(`onefamhostels.com`) fuer unproblematisch, weil Marken nur fuer ihre Waren- und
Dienstleistungsklassen geschuetzt sind (Spezialitaetsprinzip) und Beherbergung
etwas anderes ist als Bekleidung. **Das ist eine KI-Einschaetzung, keine
Auskunft** — vor dem Launch gehoert eine Markenrecherche dazu, und die gehoert
nicht in eine KI-Antwort.

### Druckverfahren und Printful: Richtung festgehalten — 08.09.2026

Eine KI-Recherche zu DTG/DTF/Siebdruck und zu Printful als moeglichem Lieferanten
ist in **`docs/druck-und-lieferant.md`** aufgenommen — bewusst **dort** und nicht
als neue Datei, weil die Datei DTG, DTF, Siebdruck und Shirt-King bereits
ausfuehrlich behandelt. **Printful und Stanley/Stella fehlten darin komplett.**

**Als Recherchestand gekennzeichnet, nicht als Befund** — nichts davon ist bei
Printful nachgemessen.

#### Die Verfahrensrichtung

| Motiv | Verfahren |
|---|---|
| OneFam-Zeichen, einfarbig | **DTG** |
| Verlaufsmotiv | DTG, auf tiefschwarz eher **DTF** |
| Laenderlinien, mehrfarbig | **DTF** |
| spaeter Caps / Mischgewebe | **DTF** |

**Das bestaetigt nur, was in der Datei schon stand:** die Zuordnung scheitert
heute daran, dass Creator 2.0, Changer 2.0 und Cruiser 2.0 bei Shirt-King **fest
als DTG** im Katalog stehen. Siebdruck bleibt draussen, solange
Print-on-Demand laeuft.

#### Der Vergleich ist ungewoehnlich sauber moeglich

Printful fuehrt **dieselben drei Stanley/Stella-Modelle**. Die Netto-Rohteilpreise
bei Shirt-King sind bereits abgelesen (6,64 / 16,30 / 21,22 €) — es fehlt nur die
Printful-Seite.

#### Vier Nebenwirkungen eines Wechsels, festgehalten

1. **Die Steuerfrage verschiebt sich, sie verschwindet nicht.** Der Vorbehalt in
   `behoerden-mwst-zoll.md` haengt daran, dass die Ware **in Teltow** startet.
   Produziert Printful in Lettland oder Spanien, waere die Anfrage an Konstanz
   womoeglich gegenstandslos — und dieselbe Frage stellte sich neu.
2. **Das Preis-Rueckschreiben waere weg** — vier belegte Vorfaelle, alle aus dem
   PodOS-Sync. **Der staerkste sachliche Punkt fuer Printful.**
3. **Der Shop muesste neu bestueckt werden** — 42 Produkte, ueber 3 200
   Variationen, Slugs, EUR-Festpreise, die Kacheln in Snippet 11. Wochen, nicht
   Tage.
4. **Nie beide Wege parallel** — zwei Fulfiller auf denselben Preisfeldern ist
   genau das Problem, das gerade eingefangen wurde.

#### Entschieden ist damit nichts — und das ist der Punkt

Die Weiche haengt an **offenem Punkt 6**: der unbeantworteten Anfrage an
Shirt-King vom 03.09.2026. War die DTG-Einrichtung fehlerhaft, liefert DTG ohne
jeden Wechsel. Laesst sich auf DTF umstellen, ist die Verfahrensfrage geloest.
**Erst wenn eine der beiden Antworten ausfaellt, wird Printful zur ernsten
Option** — dann mit Testbestellung derselben drei Modelle, nicht nach Prospekt.


### Preis-Wache zurueckgesetzt — 08.09.2026

| | vorher | jetzt |
|---|---|---|
| Vorfaelle | **367** | **0** |
| Protokollzeilen | 50 | 0 |
| Letzte Pruefung | 2026-09-08 20:36:34 | **unveraendert** |

**Vorher gesichert:** `docs/sicherungen/preis-wache-protokoll-vor-reset-08092026.md`
— die 50 Zeilen sind Beleg fuer den vierten Preis-Vorfall und waeren sonst
verloren gewesen.

#### Was die 50 Zeilen zeigten

| | |
|---|---|
| Zeitraum | **20:35:54 bis 20:36:24** — 30 Sekunden |
| Produkt | **ausschliesslich** `onefam-white-logo-shirt` (ID 466, **privat**) |
| Variationen | **50**, IDs 467 bis 516, fortlaufend |
| Muster | **ausschliesslich** „35 statt 40" |

50 Variationen in 30 Sekunden mit fortlaufenden IDs — ein maschineller Durchlauf,
kein Einzelzugriff. 35 ist der gerundete EUR-Preis (34,95) im CHF-Feld, dasselbe
Muster wie „60 statt 65" am Morgen.

#### „Letzte Pruefung" bleibt mit Absicht stehen

Der Reset loescht Zaehler und Protokoll, **nicht** `of_preis_wache_zuletzt`. Das
ist richtig: der Wert haengt in Snippet 106 an einem `$lebenszeichen` und wird
beim **Lauf** der Wache gesetzt, nicht beim Vorfall. Er beantwortet die Frage
„laeuft die Wache ueberhaupt noch?" — und die soll ein Reset nicht loeschen.

#### ⚠️ Eine eigene Aussage von vorhin war zu absolut

Weiter oben stand, die Wache sei „von aussen nicht auslesbar". **Genauer:** eine
eigene Ansicht gab es nicht, aber Snippet 106 nennt in seinem Kopfkommentar
selbst einen Weg — **Einstellungen → Alle Einstellungen (`options.php`)**, die
Rohliste aller WordPress-Optionen. Unbequem, aber vorhanden. Snippet 109 ersetzt
das nicht, es macht es lesbar (gefiltert, ausgewertet, mit Reset).

**Lehre:** vor „gibt es nicht" den Kopfkommentar des betroffenen Snippets lesen —
die frueheren Sitzungen haben ihre Wege dort notiert.

#### Ein Detail zur Bedienung

Der erste Mausklick auf den Zuruecksetzen-Knopf loeste **nicht** aus; erst ein
gezieltes Absenden des Formulars ueber den Knopf wirkte. Wer die Seite von Hand
bedient und nichts passieren sieht: einfach nochmal klicken und die Meldung
„Zaehler und Protokoll zurueckgesetzt" abwarten.


### Preis-Wache ist auslesbar — und liefert sofort einen Befund (08.09.2026)

**Neu: Snippet 109 „OneFam Preis-Wache: Ausgabe unter WooCommerce"**, aktiv,
Scope `admin`. Erreichbar unter **WooCommerce → OneFam Preis-Wache**
(`/wp-admin/admin.php?page=onefam-preis-wache`).

Zeigt letzte Pruefung, Zaehler und Protokoll; ein Knopf setzt beides zurueck.
**Reines PHP, kein JavaScript** — Arbeitsregel 9; das Zuruecksetzen laeuft ueber
ein POST-Formular mit `check_admin_referer`. Berechtigung `manage_woocommerce`
wird **zweimal** geprueft, weil `add_submenu_page` nur den Menuepunkt ausblendet
und die Adresse direkt aufrufbar bleibt.

#### ⚠️ Der erste Blick korrigiert die Einschaetzung von vorhin

Eine halbe Stunde zuvor stand hier, der Schluesselzugriff um 20:36 „kann ein
blosser Lesezugriff gewesen sein". **Das war falsch.** Die Wache protokolliert:

| | |
|---|---|
| Letzte Pruefung | **2026-09-08 20:36:34** |
| Vorfaelle seit dem letzten Zuruecksetzen | **367** |
| Protokollzeilen (Ringpuffer) | 50 |

Beispielzeilen: `2026-09-08 20:36:24 | onefam-white-logo-shirt | Variation 467 |
35 statt 40` — **das bekannte Muster:** 35 ist der gerundete EUR-Preis, der im
CHF-Feld landet.

**Es war also ein echter Sync mit Schreibzugriff, kein Lesen.** Und
`onefam-white-logo-shirt` steht danach wieder sauber: **92 Variationen, 0
Abweichungen, alle CHF 40** — Snippet 108 hat sie zurueckgestellt, ohne dass es
jemand bemerkt haette. Das Produkt ist ausserdem **privat**, es entstand also
kein Schaden im Laden.

#### Damit ist der PodOS-Vorbehalt weitgehend ausgeraeumt

Der Beweis, der heute Nachmittag noch fehlte, liegt jetzt vor:

1. Um **20:36** lief ein Sync, der **Preise geschrieben** hat — 367 Vorfaelle
   protokolliert, kein Zweifel mehr an der Aktivitaet.
2. **Snippet 108 hat sie alle korrigiert**, nachgemessen: 0 Abweichungen.
3. **Die Galeriebilder hat derselbe Sync nicht angefasst** — keine der 61
   entfernten Anhang-IDs ist zurueck, alle neun Produkte auf Sollwert.

**Ein Sync mit Schreibrechten hat Bilder also nachweislich nicht
zurueckgeschrieben.** Restrisiko bleibt, dass ein *anderer* Sync-Typ (etwa ein
vollstaendiger Produktabgleich statt eines Preis-Laufs) sich anders verhaelt —
die Sollwerte zum Nachzaehlen stehen im Eintrag darueber.

#### Der Zaehler wurde bewusst NICHT zurueckgesetzt

367 ist die Summe seit dem Bau von Snippet 106 am 07.09.2026. Wer ihn auf Null
stellt, sieht den naechsten Vorfall sofort als neuen — das ist der Sinn des
Knopfes. **Erst nachmessen, dann zuruecksetzen**, sonst verschwindet ein
laufender Vorfall in der alten Summe.

#### Nachgemessen nach dem Anlegen

| | |
|---|---|
| Startseite · Produktseite ausgeloggt | **200**, kein PHP-Fehler im Rumpf |
| wp-admin eingeloggt | **200**, kein PHP-Fehler, Menuepunkt vorhanden |
| Snippet 109 | **aktiv**, Scope `admin` |


### PodOS-Sync: Bilder sind NICHT zurueckgeschrieben — geprueft 08.09.2026, 22:42

Der offene Vorbehalt („schreibt ein Sync auch Galeriebilder zurueck?") ist erstmals
gemessen. **Ergebnis: nein.**

| Produkt | Soll | Ist | zurueckgekehrte Bilder |
|---|---|---|---|
| Argentinien Sweater 1963 | 33 | **33** | 0 |
| Argentinien Hoodie 1787 | 32 | **32** | 0 |
| Argentinien Shirt 2985 | 37 | **37** | 0 |
| Afghanistan Shirt 3786 | 45 | **45** | 0 |
| Afghanistan Hoodie 2566 | 38 | **38** | 0 |
| Afghanistan Sweater 2668 | 43 | **43** | 0 |
| Andorra Sweater 3888 | 35 | **35** | 0 |
| Andorra Hoodie 3968 | 37 | **37** | 0 |
| Andorra Shirt 3108 | 46 | **46** | 0 |

**Keine der 61 entfernten Anhang-IDs ist wieder in einer Galerie.**

Mitgeprueft, weil ein Sync sich dort zuerst zeigt:

| | |
|---|---|
| Variationen der neun Produkte | **678**, exakt wie am Nachmittag gezaehlt — **keine neu angelegt** |
| CHF-Preise ueber alle 678 Variationen | **0 Abweichungen** (40 / 65 / 75 je nach Produkt) |

#### Es war auch tatsaechlich Aktivitaet da — das macht den Befund erst belastbar

Ein „nichts passiert" waere wertlos, wenn gar kein Sync gelaufen waere. Deshalb
der Schluessel nachgesehen:

**Schluessel ID 3 „heldenwerbung-409340 – API" (Lesen/Schreiben) zuletzt benutzt:
08.09.2026, 20:36 Uhr.** Die Bildloeschungen liefen um 18:45, 19:08, 19:35 und
20:36; gemessen wurde um **22:42** — also gut zwei Stunden nach dem letzten
Zugriff mit dem Schreibschluessel, und die Bilder sind weiterhin weg.

#### Was damit NICHT bewiesen ist

Der Zeitstempel sagt nur „Schluessel benutzt", **nicht** „vollstaendiger
Produkt-Sync gelaufen". Der Zugriff um 20:36 kann ein blosser Lesezugriff
gewesen sein. Die drei bekannten Preis-Rueckschreibungen waren jeweils grosse
Aktionen (zuletzt 188 Variationen) und fanden **morgens** statt.

**Der Vorbehalt ist damit abgeschwaecht, nicht ausgeraeumt.** Nach dem naechsten
belegten Sync erneut zaehlen — die Sollwerte stehen in der Tabelle oben.

#### Die Preis-Wache laesst sich von aussen nicht auslesen

Snippet 106 schreibt seine Befunde in **`wp_options`**
(`of_preis_wache_zuletzt`, `of_preis_abweichungen_zaehler`,
`of_preis_abweichungen`), hat aber **keine REST-Route, keine Admin-Seite und
keinen GET-Parameter**. Der Zaehler — der zeigen wuerde, ob Snippet 108
zwischendurch eingreifen musste — ist deshalb nur ueber die Datenbank oder ein
zusaetzliches Snippet zu sehen. **Wer die Wache regelmaessig auswerten will,
muss ihr zuerst eine Ausgabe geben.**


### Signature-Satz neu geschrieben — 08.09.2026

**Vorher:** „Nicht jeder gehoert zu genau einem Land. Das OneFam-Zeichen tragen
alle — heute in Farbe und Schwarz, bald in weiteren Farben."

**Jetzt:** „**Ein Zeichen, kein Land. Wer es traegt, weiss warum — wer es
erkennt, gehoert dazu.**"

| Sprache | neuer Satz |
|---|---|
| EN | A mark, not a country. Those who wear it know why — those who recognise it belong. |
| FR | Un signe, pas un pays. Qui le porte sait pourquoi — qui le reconnaît en fait partie. |
| ES | Un signo, no un país. Quien lo lleva sabe por qué — quien lo reconoce pertenece. |

#### Warum der alte Satz nicht trug

Er war eine **Beschreibung** und endete beim **Lagerbestand** („heute in Farbe
und Schwarz, bald in weiteren Farben"). Das ist Information, kein Grund zu
kaufen. Der neue behaelt die Information (die Linie ohne Landesbezug) und setzt
den Zugehoerigkeits-Kern der Marke als Distinktion ein.

#### ⚠️ Eine Dopplung, die fast entstanden waere

Der erste Entwurf griff zur Figur „fuer X gibt es kein Wort — nur ein Zeichen".
**Genau dieser Satz steht bereits auf derselben Startseite** („Fuer das Gefuehl,
an einem Ort zu leben und an einem anderen zu fehlen, gibt es kein Wort. Nur ein
Zeichen — damit deins dabei ist."), rund 700 Zeichen weiter im Code.
Vor dem Texten geprueft und verworfen. **Wer hier weiterschreibt, sollte die
Startseite vorher nach vorhandenen Bildern absuchen** — die Marke hat wenige,
starke Figuren, und zweimal dieselbe entwertet beide.

#### Umfang

Der Satz stand **zweimal** im Snippet: im `SIG`-Block der Startseite (Position
~39 246) und in einem zweiten Block (~171 858), dessen Route `/signature/`
derzeit **404** liefert. **Beide** geaendert, damit sie nicht auseinanderlaufen,
falls die Seite spaeter live geht. Mal vier Sprachen = **acht** Ersetzungen.

#### Nachgemessen

| | |
|---|---|
| Zeichenlaenge nach dem Neuladen | **2 496 710** — exakt berechnet (vorher 2 497 068, −358) |
| Snippet | weiter **aktiv** |
| neue Saetze im Code | je **2×** (beide Bloecke), alle vier Sprachen |
| alte Saetze | in **allen vier Sprachen weg** |
| die acht Kachelbilder | **unberuehrt**, stichprobenartig geprueft |
| **Live ausgeloggt**, `/`, `/de/`, `/fr/`, `/es/` | alle vier neuen Saetze im HTML, alter Text nirgends |


### Wechsel Mann/Frau in Reihe 1 hergestellt — 08.09.2026

| | vorher | jetzt |
|---|---|---|
| Afghanistan | Sweater Rot, **Frau** (`Frau_frontal`) | Sweater Rot, **Mann** (`Mann_Taschen`) |
| Andorra | Hoodie Viva Yellow, **Mann** (`Mann_frontal`) | Hoodie Viva Yellow, **Frau** (`Frau_frontal`) |

**Reihe 1 steht jetzt auf Mann → Frau → Mann → Frau.** Farben und
Kleidungsstuecke sind **unveraendert** — nur die abgebildete Person wechselt.
Die ausdruecklich gewaehlten Bilder fuer Albanien und Argentinien bleiben
unangetastet.

#### Eine eigene Fehlaussage, korrigiert

Zuvor stand hier, „eine einzige Aenderung an Argentinien" wuerde den Wechsel
herstellen. **Das war falsch.** Aus Mann → Frau → Frau → Mann wird durch einen
Tausch bei Argentinien Mann → **Mann** → Frau → Mann — immer noch kein Wechsel.
Noetig sind **zwei** Aenderungen, und zwar an Position 3 und 4.

#### Warum diese beiden Posen

`Mann_Taschen` und `Frau_frontal` stehen beide **symmetrisch** — Gewicht auf
beiden Fuessen, Huefte gerade. Die Alternativen (`Mann_Huefte`, `Frau_Huefte`)
sind Standbein-Posen und widersprechen der Bildregel.

#### ⚠️ Hier haette die uebliche Pruefung versagt

**Die Zeichenlaenge blieb exakt gleich** (2 497 068 vorher wie nachher) — weil
`Red_Frau_frontal` und `Red_Mann_Taschen` gleich viele Zeichen haben, ebenso
`VivaYellow_Mann_frontal` und `VivaYellow_Frau_frontal`.

**Damit taugt die Laengenpruefung in diesem Fall nicht als Beleg.** Wer nur sie
heranzieht, kann nicht unterscheiden zwischen „gespeichert" und „gar nichts
passiert". Belegt haben es hier die **Namensproben** im Code und die
**Live-Messung**:

| | |
|---|---|
| neue Namen im `collage`-Bereich | beide **vorhanden** |
| alte Namen im ganzen Code | beide **weg** |
| Albanien und Argentinien in Reihe 1 | **unberuehrt** |
| alle vier Bilder der Reihe 2 | **unberuehrt** |
| **Startseite ausgeloggt** | Mann · Frau · Mann · Frau bei Schwarz · Aqua Blue · Rot · Viva Yellow |

**Merke:** bei gleich langen Ersetzungen ist die Laenge nur ein
Plausibilitaetstest, kein Nachweis.


### Nachgesteuert: Afghanistan und Andorra in „Ausgewaehlte Laender" — 08.09.2026

| | vorher | jetzt |
|---|---|---|
| Afghanistan Shirt (Frau) | Green Bay (hell) | **Glazed Green** (dunkel), Pose `Frau_Huefte` |
| Andorra Hoodie (Mann) | Cotton Pink | **Rot**, Pose `Mann_frontal` |

**Der Wechsel bleibt** Frau/Mann/Frau/Mann, das Produkt hinter jeder Kachel
ebenfalls (Link, Name und Preis unveraendert).

**Die Aenderung bei Afghanistan raeumt einen eigenen Vorbehalt aus:** auf dem
hellen Green Bay war das **weisse** Motiv blass — auf Glazed Green steht es
klar. Bei Andorra sitzt das blau-gelbe Motiv auf Rot sehr kontrastreich.

**Stand beider Reihen:**

| Land | Reihe 1 (Laenderkacheln) | Reihe 2 (Ausgewaehlte Laender) |
|---|---|---|
| Albanien | Mann · Schwarz · Hoodie | Frau · Weiss · Hoodie |
| Argentinien | Frau · Aqua Blue · Shirt | Mann · Mindful Blue · Sweater |
| Afghanistan | Frau · Rot · Sweater | Frau · **Glazed Green** · Shirt |
| Andorra | Mann · Viva Yellow · Hoodie | Mann · **Rot** · Hoodie |

Acht verschiedene Bilder. Rot kommt zweimal vor, aber bei **verschiedenen
Laendern und verschiedenen Kleidungsstuecken** — kein doppeltes Bild.

#### Nachgemessen

| | |
|---|---|
| Zeichenlaenge nach dem Neuladen | **2 497 068** — exakt berechnet (vorher 2 497 073, −5) |
| Snippet | weiter **aktiv** |
| die beiden anderen Bilder der Reihe | **unberuehrt** |
| die vier Bilder der Reihe 1 | **unberuehrt**, einzeln geprueft |
| **Startseite ausgeloggt** | alle vier Dateinamen der Reihe 2 im HTML, **keiner** der beiden alten |
| Preise | **CHF 75 · 65 · 40 · 75**, unveraendert |

Beide alten Namen kamen diesmal **nur noch einmal** im ganzen Code vor (die
`fcard`-Doppelungen betrafen die urspruenglichen Schwarz-Bilder, nicht die am
08.09. gesetzten) — trotzdem wieder positionsgenau im `feat`-Bereich ersetzt.


### „Ausgewaehlte Laender" entschwaerzt — 08.09.2026

Die zweite Reihe auf der Startseite (Produktkacheln mit Preis) zeigte **alle
vier Kleidungsstuecke in Schwarz**. Jetzt vier Farben, dazu ein sauberer Wechsel
Frau/Mann/Frau/Mann:

| | Produkt | Person | Farbe |
|---|---|---|---|
| 1 | Albania Hoodie | **Frau** | **Weiss** |
| 2 | Argentina Sweater | **Mann** | **Mindful Blue** |
| 3 | Afghanistan Shirt | **Frau** | **Green Bay** |
| 4 | Andorra Hoodie | **Mann** | **Cotton Pink** |

**Bewusst andere Farben als in der Kachelreihe darueber** (Schwarz, Aqua Blue,
Rot, Viva Yellow) — sonst stuende dasselbe Kleidungsstueck zweimal auf einer
Seite. Das Produkt selbst ist durch den Link festgelegt und wurde nicht
geaendert; nur das Bild.

#### ⚠️ Hier war blindes Ersetzen gefaehrlich

Anders als bei der Kachelreihe kommen diese Dateinamen **mehrfach** im Code vor
(zwei- bis dreimal), und `fcard` steht **528×** im Snippet — dieselbe Kachelform
wird auch ausserhalb der Startseite benutzt.

**Gemessen statt angenommen:** die Startseiten-Bilder liegen im `feat`-Objekt
zwischen Position **47 000 und 51 000**; die uebrigen Vorkommen liegen bei
1,3 bis 1,8 Millionen und gehoeren zu `fcard`-Bloecken anderer Seiten. Ersetzt
wurde deshalb **positionsgenau** (von hinten nach vorn, damit sich die Positionen
nicht verschieben) statt per `replace`.

**Der Beleg, dass es gewirkt hat, ohne Fremdes zu treffen:** die Zahl der
Vorkommen ausserhalb sank bei jedem Namen um **genau eins** (2→1, 3→2, 2→1,
2→1).

#### Nachgemessen

| | |
|---|---|
| Zeichenlaenge nach dem Neuladen | **2 497 073** — exakt berechnet (vorher 2 497 043, +30) |
| Snippet | weiter **aktiv** |
| die vier neuen Namen im `feat`-Bereich | alle **vorhanden** |
| die vier Bilder der Kachelreihe darueber | **unberuehrt**, einzeln geprueft |
| **Startseite ausgeloggt** | alle vier neuen Dateinamen im HTML, **keiner** der alten |
| Preise in der Reihe | **CHF 75 · 65 · 40 · 75**, unveraendert |

Vierter Schreibvorgang in Folge mit **Status 200 und leerem Rumpf** — bei diesem
Snippet der Normalfall.

#### Ein Detail fuer das naechste Mal

Die Karten dieser Reihe sind im gelieferten HTML **nicht** ueber `a.fcard`
auffindbar (die Klasse sitzt auf einem anderen Element), und die Bilder sind
**nicht** die Produkt-Hauptbilder — beim Afghanistan-Shirt zeigt die Kachel
`Frau_frontal`, das Produkt-Hauptbild ist aber `Freihaengend`. Wer hier misst,
sucht am besten direkt nach den Dateinamen.


### Afghanistan-Kachel auf den roten Sweater gesetzt — 08.09.2026

Auf Zuruf: `OneFam_Afghanistan_Sweater_Red_Frau_frontal_4k-1-768x953.webp`
statt des gruenen Hoodies. Zugeordnet ueber die Thumbnail-Position — bei Rot hat
der Afghanistan-Sweater genau **fuenf** Bilder, so viele wie im Screenshot
sichtbar, und Position 2 ist `Frau_frontal`.

**Stand der Reihe jetzt:**

| | Land | Person | Farbe | Teil |
|---|---|---|---|---|
| 1 | Albanien | Mann | Schwarz | Hoodie |
| 2 | Argentinien | Frau | Aqua Blue | Shirt |
| 3 | Afghanistan | Frau | **Rot** | Sweater |
| 4 | Andorra | Mann | Viva Yellow | Hoodie |

Vier verschiedene Farben, drei verschiedene Kleidungsstuecke. Das Motiv steht
auf jedem Bild kontrastreich: weiss auf Rot, gold auf Hellblau, rot auf Schwarz,
blau-rot auf Gelb.

**Der Wechsel Mann/Frau bleibt unterbrochen** (Mann → Frau → Frau → Mann). Zweimal
darauf hingewiesen, beide Male wurde bewusst ein Frauenbild gewaehlt — damit ist
es eine Entscheidung, kein Versehen. Wer ihn spaeter doch herstellen will,
braucht **nur eine** Aenderung: Argentinien zurueck auf
`AquaBlue_Mann_frontal` oder Afghanistan auf ein Maennerbild.

#### Nachgemessen

| | |
|---|---|
| Zeichenlaenge nach dem Neuladen | **2 497 043** — exakt berechnet (vorher 2 497 051, −8) |
| Snippet | weiter **aktiv** |
| die drei anderen Kacheln | **unberuehrt**, einzeln geprueft |
| **Startseite ausgeloggt** | liefert das neue Bild, Links unveraendert |

Dritter Schreibvorgang in Folge mit **Status 200 und leerem Rumpf** — das ist bei
diesem Snippet der Normalfall und kein Fehlerzeichen. Belastbar sind allein
Zeichenlaenge und Live-Messung.


### Kacheln Albanien und Argentinien auf Zuruf getauscht — 08.09.2026

Zwei der vier Kacheln wurden auf ausdruecklich benannte Bilder gesetzt:

| | vorher (Farbrunde) | jetzt |
|---|---|---|
| Albanien | Sweater Cotton Pink, **Frau** | Hoodie **Schwarz**, **Mann** |
| Argentinien | Shirt Aqua Blue, **Mann** | Shirt Aqua Blue, **Frau** (`Frau_Taschen`) |

Afghanistan (Glazed Green, Frau) und Andorra (Viva Yellow, Mann) sind
**unberuehrt** — beim Schreiben mitgeprueft.

#### ⚠️ Damit ist der Wechsel Mann/Frau unterbrochen

Die Reihe steht jetzt auf **Mann → Frau → Frau → Mann**. Zwei Frauen in der
Mitte. Die Vorgabe „immer ein Mann, eine Frau, im Wechsel" ist damit nicht mehr
erfuellt.

**Ohne neue Bilder aufloesbar**, beide Dateien sind vorhanden und in `768x953`
geprueft (HTTP 200):

| | statt | waere |
|---|---|---|
| Afghanistan | `GlazedGreen_Frau_frontal` | `OneFam_Afghanistan_Hoodie_GlazedGreen_Mann_frontal_v3_4k-768x953.webp` |
| Andorra | `VivaYellow_Mann_frontal` | `OneFam_Andorra_Hoodie_VivaYellow_Frau_frontal_4k-1-768x953.webp` |

Ergebnis waere **Mann → Frau → Mann → Frau** bei unveraenderten Farben.
**Nicht ausgefuehrt** — die beiden Kacheln waren nicht beauftragt.

#### Nachgemessen

| | |
|---|---|
| Zeichenlaenge nach dem Neuladen | **2 497 051** — exakt berechnet (vorher 2 497 055, −4) |
| Snippet | weiter **aktiv** |
| **Startseite ausgeloggt** | beide neuen Bilder ausgeliefert, Links unveraendert |
| Farben jetzt | Schwarz · Aqua Blue · Glazed Green · Viva Yellow |

**Der leere Rumpf trat wieder auf** (Status 200, 0 Byte) — wie beim ersten Mal
ohne Aussagekraft; belegt haben es erst Laenge und Live-Messung.

**Eine Falle am Rande:** die Navigation aus einer Produkt-Bearbeitungsseite
heraus wurde von einem „Seite verlassen?"-Dialog blockiert, weil dort vorher
eine Bildvorschau ins DOM geschrieben worden war. `force` half nicht;
`window.onbeforeunload = null` und `location.replace(...)` schon. Es gingen
keine echten Bearbeitungen verloren — auf der Produktseite war nichts geaendert
worden.

#### Zur Bildwahl von Albanien

Albanien ist damit wieder ein dunkles Kleidungsstueck. **Das ist hier kein
Rueckschritt:** das rote Wappen steht auf Schwarz sehr kontrastreich — deutlich
besser lesbar als auf dem roten Sweater, an dem die Farbrunde vorher gescheitert
war. Der Preis dafuer ist eine Farbe weniger in der Reihe.


### Laenderkacheln der Shop-Startseite: vier Farben statt dreimal Schwarz — 08.09.2026

Die vier Kacheln unter dem Hero zeigten **dreimal denselben schwarzen Hoodie**
(Argentinien, Afghanistan, Andorra), nur Albanien war ein weisses Shirt — trotz
eines Sortiments mit sehr vielen Farben. Der Wechsel Frau/Mann/Frau/Mann war
schon vorher richtig und ist geblieben.

| | vorher | jetzt |
|---|---|---|
| Albanien (Frau) | Shirt **Weiss** | Sweater **Cotton Pink** |
| Argentinien (Mann) | Hoodie **Schwarz** | Shirt **Aqua Blue** |
| Afghanistan (Frau) | Hoodie **Schwarz** | Hoodie **Glazed Green** |
| Andorra (Mann) | Hoodie **Schwarz** | Hoodie **Viva Yellow** |

Nebenbei wechseln jetzt auch die Kleidungsstuecke (Sweater, Shirt, Hoodie,
Hoodie) statt dreimal Hoodie.

#### Wo das steht — und warum es schwer zu finden war

**Snippet 11 „OneFam Seiten (Router v4 – final)"**, als `background-image` in
`a.ctile` innerhalb `section.collage`. Die Bilder sind **fest verdrahtete
Dateinamen**, kein Produktbezug.

Die Suche kostete einen Umweg: die Kacheln benutzen **keine `<img>`-Elemente**,
deshalb fand die naheliegende Suche nur die Produktkacheln weiter unten. Und
`ctile` kommt in **keinem** der 54 aktiven Snippets vor — ausser in Snippet 11,
das wegen seiner Groesse nicht mitdurchsucht werden kann.

#### Die Farbwahl, und warum Albanien nicht Rot wurde

Jede Farbe greift eine Flaggenfarbe des Landes auf: Argentinien hellblau,
Afghanistan gruen, Andorra gelb.

**Fuer Albanien war Rot die naheliegende Wahl** (die Flagge ist rot) — und
falsch. Am Bild geprueft: auf rotem Stoff **verschwindet das rot-schwarze
Wappen fast vollstaendig**. Genau die Regel „Motive immer auf hellem und auf
dunklem Stoff ansehen". Sieben Albanien-Farben nebeneinandergelegt; Salbeigruen
zeigte das Motiv am klarsten, kollidiert aber mit Afghanistans Gruen. Gewaehlt
wurde **Cotton Pink**: hebt sich klar von Hellblau, Gruen und Gelb ab, und das
Wappen bleibt lesbar.

#### Die 2,4-MB-Falle ist wieder aufgetreten — und die Pruefung hat sie gefangen

Das Schreiben ueber REST antwortete mit **Status 200 und leerem Rumpf**, genau
wie dokumentiert. **Diese Antwort sagt nichts darueber aus, ob gespeichert
wurde.** Erst die beiden vorgeschriebenen Pruefungen belegen es:

| | |
|---|---|
| Zeichenlaenge nach dem Neuladen | **2 497 055** — exakt der berechnete Wert (vorher 2 497 039, +16) |
| Snippet danach | weiter **aktiv** |
| alle vier alten Dateinamen | **weg** |
| alle vier neuen Dateinamen | **drin** |
| **Startseite ausgeloggt gemessen** | alle vier Kacheln liefern die neuen Bilder, Links unveraendert (`/albania/`, `/argentina/`, `/afghanistan/`, `/andorra/`) |

**Vor dem Schreiben geprueft:** jeder der vier alten Dateinamen kam im
2,4-MB-Code **genau einmal** vor — sonst waere die Ersetzung nicht eindeutig
gewesen. Und alle vier neuen Bilder liefern in der Groesse `768x953`
**HTTP 200**; ohne diese Groesse waere die Kachel leer geblieben.

#### Der Weg zurueck

| Land | alter Dateiname |
|---|---|
| Albanien | `OneFam_Albanien_Shirt_White_Frau_frontal_4k-768x953.webp` |
| Argentinien | `OneFam_Argentinien_Hoodie_schwarz_Mann_frontal_4k-768x953.webp` |
| Afghanistan | `OneFam_Afghanistan_Hoodie_schwarz_Frau_frontal_v3_4k-768x953.webp` |
| Andorra | `OneFam_Andorra_Hoodie_schwarz_Mann_frontal_4k-1-768x953.webp` |

Alle vier liegen unter `/wp-content/uploads/2026/08/`; nur der Dateiname im
`url(...)` wurde getauscht.


### Neunzehn Modellbilder aus den drei Andorra-Produkten — 08.09.2026

| Produkt | ID | vorher | entfernt | jetzt |
|---|---|---|---|---|
| Sweater | 3888 | 39 | 4 | **35** |
| Hoodie | 3968 | 42 | 5 | **37** |
| Shirt | 3108 | 56 | 10 | **46** |

**Sicherung:** `docs/sicherungen/galerien-andorra-vor-08092026.md`. Dateien
bleiben in der Mediathek, keine der Variationen (76 / 82 / 80) war betroffen.

#### Anthracite beim Shirt: eine Farbe ohne Modellbild — bewusst

**Alle sechs Anthracite-Modellbilder** des Shirts sind raus (`Frau_frontal`,
`Frau_Taschen`, `Frau_Huefte`, `Mann_frontal`, `Mann_Taschen`, `Mann_Huefte`).
Vor dem Loeschen nachgefragt, weil damit eine ganze Farbe ohne Modellbild
dasteht — **ausdruecklich bestaetigt**, zusammen mit „keine neuen mehr
produzieren".

**Nachgemessen, was ein Besucher sieht:** das freihaengende Shirt wird als
Hauptbild ausgeliefert (600 × 745), die Thumbnail-Leiste ist leer. Kein leerer
Zustand. Zweiter Fall dieser Art nach dem Afghanistan-Hoodie in Weiss.

Beim **Hoodie in Anthracite** ist der Mann komplett weg; Frau bleibt mit
`Frau_Taschen` und `Frau_Huefte`.

#### Die Unregelmaessigkeit bestaetigt sich

Auch Andorra hat **drei bis sieben Ansichten je Farbe** — wie Afghanistan, anders
als Argentinien. Damit ist klar: **die Regelmaessigkeit von Argentinien war die
Ausnahme.** Wer ein weiteres Land aufraeumt, holt je Farbe die tatsaechliche
Liste aus der Schnittstelle, bevor er ueber die Thumbnail-Position zuordnet.

**Zwei Screenshots hatten zwei umrandete Thumbnails** (eines aktiv, eines unter
dem Mauszeiger) — beide am Bild aufgeloest: beim Hoodie in Schwarz lacht die Frau
mit haengenden Armen (`Frau_frontal`), beim Shirt in Worker Blue lacht sie mit
Haenden in den Hosentaschen (`Frau_Taschen`).

#### Nachgemessen

| | |
|---|---|
| `wc/v3` frisch gelesen | **35 / 37 / 46**, keines der 19 mehr enthalten |
| Hauptbilder | alle drei unveraendert `schwarz_Freihaengend` |
| Shirt, Farbumschalter | weiter **alle neun** Farben |
| **ausgeloggt gemessen**, alle drei | keiner der 19 Dateinamen mehr im HTML |
| Preise | Shirt **CHF 40.00** · **€ 34.95**, Sweater **€ 59.99**, Hoodie **€ 69.99** — Soll-Reihe, **kein** Fehlerbild |

### Bilanz aller neun aufgeraeumten Produkte — 08.09.2026

| Land | vorher | entfernt | jetzt |
|---|---|---|---|
| Argentinien | 129 | 27 | 102 |
| Afghanistan | 141 | 15 | 126 |
| Andorra | 137 | 19 | 118 |
| **Summe** | **407** | **61** | **346** |

**Es werden keine neuen Bilder erzeugt** — fuer alle drei Laender ausdruecklich
bestaetigt. Alle 61 Dateien liegen weiter in der Mediathek, jede Galerie ist
ueber `docs/sicherungen/` vollstaendig zurueckdrehbar.

**Zwei Farben stehen jetzt ohne Modellbild da:** Afghanistan-Hoodie in Weiss und
Andorra-Shirt in Anthracite. Beide zeigen das Kleidungsstueck freihaengend.


### Fuenfzehn Modellbilder aus den drei Afghanistan-Produkten — 08.09.2026

| Produkt | ID | vorher | entfernt | jetzt |
|---|---|---|---|---|
| Shirt | 3786 | 47 | 2 | **45** |
| Hoodie | 2566 | 46 | 8 | **38** |
| Sweater | 2668 | 48 | 5 | **43** |

**Sicherung:** `docs/sicherungen/galerien-afghanistan-vor-08092026.md` — alle drei
Reihenfolgen vollstaendig. Dateien bleiben in der Mediathek, **keine** der
Variationen (84 / 86 / 86) war betroffen.

#### ⚠️ Die Falle, die hier fast zugeschnappt waere

**Die Afghanistan-Galerien sind NICHT regelmaessig aufgebaut.** Bei Argentinien
hatte jede Farbe exakt sieben Ansichten — deshalb liess sich die
Thumbnail-Position dort mit einer **festen Tabelle** aufloesen (1 Freihaengend,
2 Frau_frontal, 3 Frau_Taschen, 4 Frau_Huefte, 5 Mann_frontal, 6 Mann_Taschen,
7 Mann_Huefte).

**Hier hat jede Farbe zwischen zwei und sieben Ansichten.** Der Hoodie in Weiss
hatte nur `Freihaengend` und `Mann_frontal`. Waere die Argentinien-Tabelle blind
uebernommen worden, haette „Position 2" bei Weiss auf `Frau_frontal` gezeigt —
ein Bild, das es dort gar nicht gibt.

**Richtig ist: je Farbe die tatsaechliche Liste aus der Schnittstelle holen.**
Das gilt fuer jedes weitere Land, das so aufgeraeumt wird — die Regelmaessigkeit
von Argentinien ist die Ausnahme, nicht die Regel.

#### Zwei Farben sind danach sehr duenn

| | |
|---|---|
| **Hoodie Weiss** | nur noch `Freihaengend` — **kein Modellbild mehr** |
| **Hoodie Rot** | nur noch `Freihaengend` und `Frau_frontal` |

**Nachgemessen, was ein Besucher bei Weiss sieht:** das freihaengende Produktbild
wird weiter als Hauptbild ausgeliefert (600 × 745), die **Thumbnail-Leiste ist
leer** — normales Verhalten, wenn nur ein Bild da ist. Also **kein leerer
Zustand**, aber die schwaechste Darstellung im ganzen Shop. Bewusst so gelassen:
es werden keine neuen Bilder erzeugt.

#### Nachgemessen

| | |
|---|---|
| `wc/v3` frisch gelesen | **45 / 38 / 43**, keines der 15 mehr enthalten |
| Hauptbilder | alle drei unveraendert `schwarz_Freihaengend` |
| gerenderte Seite (Hoodie) | Schwarz 7, Rot 2, Weiss 1 Bild — Farbumschalter weiter mit **allen neun** Farben |
| **ausgeloggt gemessen**, alle drei | keiner der 15 Dateinamen mehr im HTML |
| Preise eingeloggt · ausgeloggt | Hoodie **CHF 75.00** · **€ 69.99**, Shirt **€ 34.95**, Sweater **€ 59.99** — alle drei die Soll-Reihe, **kein** Fehlerbild |

### Bilanz aller sechs aufgeraeumten Produkte — 08.09.2026

| Land | Produkt | vorher | entfernt | jetzt |
|---|---|---|---|---|
| Argentinien | Sweater · Hoodie · Shirt | 129 | 27 | 102 |
| Afghanistan | Shirt · Hoodie · Sweater | 141 | 15 | 126 |
| **Summe** | | **270** | **42** | **228** |

**Es werden keine neuen Bilder erzeugt** — ausdruecklich entschieden. Alle 42
Dateien liegen weiter in der Mediathek, jede Galerie ist ueber
`docs/sicherungen/` vollstaendig zurueckdrehbar.


### Zwoelf Modellbilder aus dem Argentinien-Shirt — 08.09.2026

Produkt **2985** (`argentina-shirt`), Galerie **49 → 37 Bilder**. Damit ist die
Durchsicht der drei Argentinien-Produkte abgeschlossen.

| Anhang-ID | Datei |
|---|---|
| 7359 · 7361 | `Red_Frau_frontal` · `Red_Mann_Huefte` |
| 7354 · 7352 · 7355 | `MindfulBlue_Frau_frontal` · `Frau_Huefte` · `Mann_Huefte` |
| 7348 · 7349 | `CottonPink_Frau_frontal` · `CottonPink_Mann_Huefte` |
| 7342 · 7343 | `CoolHeatherGrey_Frau_frontal` · `CoolHeatherGrey_Mann_Huefte` |
| 7371 · 7374 | `schwarz_Frau_frontal` · `schwarz_Mann_Taschen` |
| 7336 | `AquaBlue_Frau_frontal` |

**Sicherung:** `docs/sicherungen/galerie-2985-argentinien-shirt-vor-08092026.md`
— alle 49 Anhang-IDs in der urspruenglichen Reihenfolge. Dateien bleiben in der
Mediathek, keine der **62 Variationen** war betroffen.

#### Ein Muster, das erst in der Summe sichtbar wird

**Bei allen sechs betroffenen Farben ist es `Frau_frontal`** — und
`Mann_Huefte` faellt bei vier Farben. **Weiss ist die einzige Farbe, die
unangetastet blieb** und als einzige noch alle sieben Ansichten hat.

Das legt nahe, dass der Erzeugungsfehler an **Pose und Farbe** haengt und nicht
zufaellig streut. Wer spaeter neue Bilder erzeugt, sollte genau diese beiden
Posen zuerst pruefen — und den weissen Satz als Referenz danebenlegen, weil er
offensichtlich gelungen ist.

#### Was jede Farbe jetzt noch hat

| Farbe | Bilder |
|---|---|
| **White** | **7** — unveraendert, alle Ansichten |
| Aqua Blue | 6 |
| Red · Cotton Pink · Cool Heather Grey · Schwarz | je 5 |
| **Mindful Blue** | **4** — davon nur eines mit einer Frau (`Frau_Taschen`) |

#### Nachgemessen

| | |
|---|---|
| `wc/v3` frisch gelesen | **37 Bilder**, keines der zwoelf mehr enthalten |
| Hauptbild | unveraendert `schwarz_Freihaengend` |
| gerenderte Seite, eingeloggt | Mindful Blue 4, White 7 — die zwoelf fehlen |
| Farbumschalter | weiter **alle sieben** Farben |
| **ausgeloggt gemessen** | keiner der zwoelf Dateinamen mehr im HTML |
| Preis eingeloggt · ausgeloggt | **CHF 40.00** · **€ 34.95** — beide richtig, **nicht** das Fehlerbild 44,00 |

#### Der Anker hat auch hier getragen — mit einem Sonderfall

Alle zwoelf ueber die **Thumbnail-Position** zugeordnet; diesmal war die Leiste
auf jedem Screenshot sichtbar. **Auf dem roten Screenshot waren zwei Thumbnails
umrandet** (Position 2 und 3) — eines aktiv, eines unter dem Mauszeiger.
Aufgeloest am Bild: die Frau hat die Arme seitlich haengen, nicht in den
Hosentaschen, also `Frau_frontal`.

### Bilanz der drei Argentinien-Produkte — 08.09.2026

| Produkt | vorher | entfernt | jetzt |
|---|---|---|---|
| Sweater (1963) | 38 | 5 | **33** |
| Hoodie (1787) | 42 | 10 | **32** |
| Shirt (2985) | 49 | 12 | **37** |
| **Summe** | 129 | **27** | **102** |

**Es werden keine neuen Bilder erzeugt** — ausdruecklich entschieden. Alle 27
Dateien liegen weiter in der Mediathek, jede Galerie ist ueber
`docs/sicherungen/` vollstaendig zurueckdrehbar.


### Zehn schlecht erzeugte Modellbilder aus dem Argentinien-Hoodie — 08.09.2026

Auf Zuruf entfernt, **nur beim Hoodie** (Produkt **1787**, Slug
`argentina-hoodie`). Galerie **42 → 32 Bilder**. Grund: der Druck sitzt verzerrt
oder unsauber auf dem Stoff.

**Ausdruecklich entschieden: es werden keine neuen Bilder dafuer erzeugt.** Die
betroffenen Farben zeigen kuenftig weniger Ansichten — das ist gewollt, kein
offener Punkt.

| Anhang-ID | Datei |
|---|---|
| 7324 · 7323 · 7325 | `White_Frau_frontal` · `White_Frau_Taschen` · `White_Mann_Huefte` |
| 7317 | `Red_Frau_Taschen` |
| 7306 · 7309 | `CottonPink_Frau_frontal` · `CottonPink_Mann_frontal` |
| 7314 | `HeatherGrey_Mann_Taschen` |
| 7303 · 7298 | `AquaBlue_Mann_frontal` · `AquaBlue_Frau_frontal` |
| 7331 | `schwarz_Mann_Taschen` |

**Sicherung:** `docs/sicherungen/galerie-1787-argentinien-hoodie-vor-08092026.md`
— alle 42 Anhang-IDs in der urspruenglichen Reihenfolge und der Weg zurueck.
Dateien bleiben in der Mediathek, keine der **56 Variationen** benutzte eines
der zehn als Variationsbild.

#### Was jede Farbe jetzt noch hat

| Farbe | Bilder | Modellbilder |
|---|---|---|
| Heather Grey · Red · Schwarz | **6** | je 5 |
| Aqua Blue · Cotton Pink | **5** | je 4 |
| **White** | **4** | **3 — davon nur eines mit einer Frau** (`Frau_Huefte`) |

**White ist der duennste Fall.** Wer dort spaeter nachlegen will, braucht genau
zwei Aufnahmen: eine Frau frontal und eine mit Haenden in der Bauchtasche.

#### Nachgemessen

| | |
|---|---|
| `wc/v3` frisch gelesen | **32 Bilder**, keines der zehn mehr enthalten |
| Hauptbild | unveraendert `schwarz_Freihaengend` |
| gerenderte Seite, eingeloggt | White 4, Aqua Blue 5, Schwarz 6 — die zehn fehlen |
| **ausgeloggt gemessen** (`credentials:'omit'`) | keiner der zehn Dateinamen mehr im HTML |
| Preis eingeloggt gerendert | **CHF 75.00** |

**Eine Beobachtung, die kurz nach einem Preisfehler aussah:** ausgeloggt und
ohne Cookies liefert der Server **€ 69.99** statt CHF 75.00. Das ist **richtig**
— die Waehrung folgt dem Geraet (Zeitzone → IP-Land → Browsersprache), und einem
`fetch` ohne Cookies fehlen diese Signale; im Browser korrigiert das Skript. Und
69,99 ist der korrekte EUR-Festpreis, **nicht** das Fehlerbild 82,50.

#### Wie die zehn identifiziert wurden

**Sieben ueber die Position des markierten Thumbnails.** Die Galerie zeigt bei
gewaehlter Farbe genau deren Bilder in der Galerie-Reihenfolge: 1 Freihaengend,
2 Frau_frontal, 3 Frau_Taschen, 4 Frau_Huefte, 5 Mann_frontal, 6 Mann_Taschen,
7 Mann_Huefte. Derselbe Anker wie beim Sweater, dort an zwei Bildern mit
sichtbarer Adresse geprueft.

**Bei den drei weissen war die Thumbnail-Leiste abgeschnitten.** Die wurden ueber
die Pose zugeordnet und mit den Originalen nebeneinandergelegt: Arme seitlich =
`frontal`, Haende in der Bauchtasche = `Taschen`, Hand an der Huefte = `Huefte`.


### Britische Flagge ueber deutschem Text — behoben 08.09.2026

Auf `/mein-bereich` und `/login` zeigte der Sprachumschalter **die britische
Flagge und „EN"**, obwohl jedes Wort der Seite deutsch ist.

#### Die Ursache war keine im Umschalter

Diese Seiten liegen ausserhalb von `app/[locale]/` und laufen bewusst an
next-intl vorbei (Liste `OHNE_SPRACHE`). Damit hat die Seite **keine Sprache**,
und `useLocale()` faellt auf die Standardsprache Englisch zurueck. Der Umschalter
zeigte also getreu an, was er vorfand.

**Es waren drei Fehler uebereinander**, nicht einer:

| | vorher | jetzt |
|---|---|---|
| Sprachumschalter | britische Flagge, „EN" | **nicht mehr vorhanden** |
| `<html lang>` | `en` ueber deutschem Text | **`de`** |
| Menue-Knopf gegenueber Vorleseprogrammen | „Open menu" | **„Menü öffnen"** |

Der zweite war der ernsteste, obwohl man ihn nicht sieht: an `<html lang>` liest
Google die Sprache ab, und Vorleseprogramme waehlen danach ihre Aussprache.

#### Warum der Umschalter weg ist und nicht auf Deutsch steht

Auch mit deutscher Flagge bliebe er falsch. `/login` und `/mein-bereich` gibt es
**nicht in vier Sprachen**, und die Eintraege im Klappmenue fuehren ohnehin auf
die **Startseite** der jeweiligen Sprache. Ein Umschalter, der die aktuelle Seite
verlaesst, verspricht eine Uebersetzung, die es nicht gibt. Sobald eine dieser
Seiten uebersetzt ist, zieht sie unter `app/[locale]/` um, faellt aus
`OHNE_SPRACHE` — und der Umschalter ist von selbst wieder da.

#### Die Liste liegt jetzt an einer Stelle

`OHNE_SPRACHE` stand in `middleware.ts`. Sie wird aber an **zwei** Stellen
gebraucht: die Middleware fuehrt diese Pfade an next-intl vorbei, die Kopfzeile
blendet auf ihnen den Umschalter aus. Deshalb steht sie samt `istOhneSprache()`
jetzt in `i18n/routing.ts`, und beide holen sie von dort. Zwei Kopien waeren
genau die doppelt gebaute Loesung, vor der Arbeitsregel 1 warnt.

Fuer `<html lang>` braucht das Wurzel-Layout den Pfad — als Server-Komponente
hat es den nicht. Die Middleware setzt deshalb die Kopfzeile
`x-onefam-ohne-sprache`, **nur im `OHNE_SPRACHE`-Zweig**, wo ohnehin ein eigenes
`NextResponse.next()` gebaut wird. Der intl-Zweig bleibt unangetastet — dort eine
Antwort zu ersetzen wirft die Sprach-Umschreibung weg und die ganze Seite faellt
still auf Englisch zurueck.

#### Zwei eigene Fehler auf dem Weg

1. **Erst nur die Sprache umgestellt, nicht die Texte.** Danach stand `lang="de"`
   ueber einem Menue, dessen Knopf sich weiter mit „Open menu" meldete:
   `getMessages()` ohne Argument holt den Satz, den `i18n/request.ts` bestimmt hat
   — und der faellt fuer diese Pfade auf Englisch zurueck. Richtig ist
   `getMessages({ locale })`.
2. **Angenommen, die Navigation sei unuebersetzt.** „About", „Code", „FAQ",
   „Shop", „Join the Fam" stehen in **allen vier** Sprachdateien gleich — das
   sind Markenbegriffe, kein Fehler. Nachgesehen in
   `messages/{de,en,fr,es}.json`. Unterschiedlich sind nur die unsichtbaren
   Beschriftungen (`language`, `menu_open`, `menu_close`).

#### Nachgemessen

| Pfad | `lang` | Umschalter | Menue-Knopf |
|---|---|---|---|
| `/mein-bereich`, `/mein-bereich?as=buyer` | **de** | **0** (vorher 2) | Menü öffnen |
| `/login` | **de** | **0** (vorher 2) | Menü öffnen |
| `/de`, `/de/join` | de | 2 | Menü öffnen |
| `/fr`, `/fr/agb` | fr | 2 bzw. 0 | Ouvrir le menu |
| `/es` | es | 2 | Abrir menú |

**Die Rueckfall-Falle ist ausdruecklich geprueft** — alle vier Sprachen liefern
weiter ihre eigenen Titel, nichts faellt auf Englisch zurueck. Die
Spracherkennung mit gesetzten Kopfzeilen gemessen:

| Accept-Language | Antwort |
|---|---|
| `de-DE,de;q=0.9` | 307 → `/de`, Quelle `browser` |
| `fr-FR,fr;q=0.9` | 307 → `/fr`, Quelle `browser` |
| `es-ES,es;q=0.9` | 307 → `/es`, Quelle `browser` |
| `en-US,en;q=0.9` und leer | 200 ohne Praefix |

`npx tsc --noEmit` 0 Fehler · `npm run lint` keine Fehler · `npm run build` durch,
37 Seiten.

#### Live nachgemessen nach dem Deploy — 08.09.2026

Vier Commits nach `main` gepusht (`8e37e8e..64bf42d`), Vercel hat deployt.
Auf **onefam.ch** gemessen, nicht in der Vorschau:

| Pfad | Status | `html lang` | Umschalter |
|---|---|---|---|
| `/dev`, `/design`, `/dev/faces`, `/dev/redesign` | **404** | — | — |
| `/reiseziel` | 404 | — | — |
| `/mein-bereich`, `/login` | **200** | **de** | **keiner** |
| `/`, `/de`, `/de/join` | 200 | de | Sprache: Deutsch |
| `/fr` | 200 | **fr** | Langue: Français |
| `/es` | 200 | **es** | Idioma: Español |

`/mein-bereich` liefert live ausserdem `aria-label="Menü öffnen"` und
`"Menü schliessen"` — vorher „Open menu" / „Close menu".

**Eine Falle beim Abnehmen:** die erste Messung direkt nach dem Push zeigte
`/dev` bereits als 404, `/mein-bereich` aber noch mit `lang="en"`. Das sah nach
einem halb wirksamen Umbau aus, war aber nur ein **noch laufender Deploy** —
statische Antworten waren schon umgestellt, die dynamische Seite noch nicht.
Wer hier zu frueh misst, jagt einen Fehler, den es nicht gibt. Der verlaessliche
Anker war `robots.txt`: sobald dort `/dev` und `/design` fehlen, ist der neue
Stand ausgeliefert.

**Zur Einordnung:** `/` antwortet ueber curl auf Deutsch, obwohl keine
Browsersprache mitgeschickt wird. Das ist der Vercel-Laenderkopf (Schweiz) —
die dokumentierte Reihenfolge Cookie → Accept-Language → Land → Englisch.

#### Zwei Dinge, die dabei nur so aussahen wie Fehler

- **`/archiv` antwortet mit 404.** Das ist **Absicht** und im Code begruendet: die
  beiden Archiveintraege widersprachen sich, die Seite liefert bewusst 404 statt
  einer Weiterleitung. Nicht angefasst.
- **`/` lieferte im Browser ploetzlich Franzoesisch.** Im Testfenster lag ein
  `NEXT_LOCALE=fr` aus einem frueheren Versuch. Das Cookie schlaegt die
  Browsersprache — **genau die gewollte Reihenfolge**. Nach dem Loeschen wieder
  Deutsch.
- **`/de/agb` hat keinen Umschalter.** Auch Bestand: `LegalLayout` benutzt
  bewusst nicht die Kopfzeile der Startseite.


### Aufgeraeumt: toter Link fuer Kaeufer, /dev und /design entfernt — 08.09.2026

#### Der tote Link sass hinter dem Login

`/mein-bereich` zeigte eingeloggten **Kaeufern** eine grosse Goldkachel
„Reiseziel-Voting" mit dem Aufruf „Jetzt mitbestimmen". Sie verlinkte auf
`/reiseziel` — eine Route, die beim Umschwenken auf trust-first (20.07.2026)
**geloescht** wurde. Der Link lief also auf einen **404**, und zwar ausgerechnet
bei den Leuten, die schon gekauft haben.

**Warum es niemandem auffiel:** die Kachel erscheint nur im Zustand `buyer`. Wer
ausgeloggt oder als Nicht-Kaeufer draufsieht, bekommt sie nie zu Gesicht.

Von den **12** Fundstellen fuer `/reiseziel` im Code war das die **einzige**, die
ein Besucher erreichen konnte. Die uebrigen sind geparkter Trichter-Code
(`app/actions/reiseziel.ts`, `components/ReisezielVoting.tsx`,
`components/DestinationVote.tsx`), der Admin-Bereich (`/admin/voting`), die
geloeschte Dev-Uebersicht und Kommentare. **Alle bewusst gelassen** — das ist der
Weg zurueck.

**Geaendert wurde nicht nur der Link.** Die Seite bewarb an fuenf Stellen ein
Feature, das bis zur rechtlichen Freigabe geparkt ist — das faellt unter
Arbeitsregel 7. Jetzt: Kaeufer-Kachel ohne Ziel („Reiseziel-Voting — in
Vorbereitung"), Besucher-Karte von „verschlossen" auf „in Vorbereitung" (es ist
nicht verschlossen, es gibt es noch nicht), Einleitungssaetze fuer Gast und
Kaeufer entschaerft, `metadata.description` gekuerzt. `MapPin` und `Lock` sind
dadurch unbenutzt und aus den Importen raus.

#### /dev und /design sind weg

Sechs Dateien: `app/dev/{layout,page}.tsx`, `app/dev/faces/page.tsx`,
`app/dev/redesign/page.tsx`, `app/design/{layout,page}.tsx`. Interne Vorschauen
(Routenuebersicht, Gesichter-Vergleich, Redesign-Studie, Voting-Design mit
Demo-Daten).

**In Git sind sie bis Commit `8e37e8e` enthalten** — von dort zurueckholbar.
`components/VotingDesignMap.tsx` und `lib/geo/` bleiben unangetastet, sie gehoeren
zum geparkten Trichter.

Mitgezogen, weil es sonst kaputtgeht oder in die Irre fuehrt:

| Datei | Was |
|---|---|
| `middleware.ts` | `/dev` und `/design` aus `OHNE_SPRACHE`, mit Kommentar warum sie dort standen |
| `app/robots.ts` | beide aus der `disallow`-Liste — eine robots.txt soll nicht auf Seiten hinweisen, die es nicht gibt |
| `components/VotingDesignMap.tsx` | Kommentar verwies auf die „/design demo", jetzt mit Datum als entfernt vermerkt |

#### Nachgemessen, im laufenden Dev-Server

| | |
|---|---|
| `/dev`, `/design`, `/dev/faces`, `/dev/redesign` | **404** (ueber `/de/...`, weil sie nicht mehr an next-intl vorbeilaufen) |
| `/reiseziel` | 404 — unveraendert, war vorher schon so |
| `/join`, `/mein-bereich`, `/`, `/de` | **200**, unveraendert |
| `/mein-bereich` in allen drei Zustaenden | **0** Verweise auf `/reiseziel` (vorher 1 im Zustand `buyer`) |
| `robots.txt` | nennt nur noch `/admin`, `/api/`, `/auth/` |
| `npx tsc --noEmit` | **0 Fehler** |
| `npm run lint` | nur die fuenf bekannten `<img>`-Warnungen, keine neuen |
| `npm run build` | durch; `/dev` und `/design` stehen nicht mehr in der Routenliste |

**Eine Falle dabei:** `npx tsc --noEmit` meldete zuerst **12 Fehler** zu den eben
geloeschten Routen. Die kamen aus `.next/types/` — Next generiert dort je Route
eine Typdatei, und die blieben liegen. **Kein echter Fehler:** nach `rm -rf .next`
und einem frischen Bau ist es sauber. Wer nach dem Loeschen einer Route rote
Typfehler sieht, sollte zuerst das nachsehen.

#### Nebenbei aufgefallen, nicht angefasst

Der Sprachumschalter zeigt auf `/mein-bereich` **EN mit britischer Flagge**,
obwohl die Seite deutsch ist. Die Seite liegt ausserhalb von `app/[locale]/` und
traegt deshalb kein Praefix, der Umschalter faellt auf die Standardsprache
zurueck. **Bestand, nicht durch das Aufraeumen entstanden.** Betrifft alle Seiten
aus `OHNE_SPRACHE` mit sichtbarer Navigation.

Die **Footer-Branding-Zeile** aus den offenen Baustellen ist bewusst
stehengeblieben — was daran die Premium-Wirkung untergraebt, ist eine
Markenentscheidung und keine Aufraeumarbeit.


### Fuenf Modellbilder aus der Galerie des Argentinien-Sweaters — 08.09.2026

Auf Zuruf entfernt, **nur beim Sweater** (Produkt **1963**, Slug
`argentina-sweater`). Galerie **38 → 33 Bilder**. Die Dateien liegen weiter in der
Mediathek; entfernt wurde allein die Zuordnung zur Produktgalerie.

| Anhang-ID | Datei |
|---|---|
| 7413 | `..._schwarz_Frau_Taschen_4k.webp` |
| 7412 | `..._schwarz_Frau_Huefte_4k.webp` |
| 7416 | `..._schwarz_Mann_Taschen_4k.webp` |
| 7395 | `..._MindfulBlue_Frau_Taschen_4k.webp` |
| 7403 | `..._Red_Mann_Taschen_4k.webp` |

**Sicherung der alten Reihenfolge:**
`docs/sicherungen/galerie-1963-argentinien-sweater-vor-08092026.md` — dort stehen
alle 38 Anhang-IDs in der urspruenglichen Reihenfolge und der Weg zurueck.

#### Wie die Bilder identifiziert wurden — die Screenshots allein reichten nicht

Von fuenf Screenshots trugen nur **zwei** die Adresse in der Statuszeile. Die
uebrigen drei zeigten Posen, die sich bei 38 aehnlichen Aufnahmen nicht sicher
unterscheiden lassen. Der belastbare Anker war die **Position des markierten
Thumbnails**: die Galerie zeigt bei gewaehlter Farbe genau die Bilder dieser Farbe
in der Galerie-Reihenfolge.

**Erst geprueft, ob der Anker traegt:** bei den zwei Screenshots mit sichtbarer
Adresse ergab die Position exakt dieselbe Datei (Schwarz Position 4 =
`Frau_Huefte`, Position 6 = `Mann_Taschen`). Danach die Reihenfolge an der echten
Produktseite je Farbe **nachgemessen**, nicht angenommen — bei Rot steht auf
Position 6 `Red_Mann_Taschen`.

**Vor dem Schreiben geprueft:** keine der **66 Variationen** benutzte eines der
fuenf Bilder als Variationsbild. Sonst haetten diese Variationen danach kein Bild
mehr gehabt.

#### Nachgemessen

| | |
|---|---|
| `wc/v3` frisch gelesen | **33 Bilder**, keines der fuenf mehr enthalten |
| Hauptbild | unveraendert `schwarz_Freihaengend` |
| gerenderte Seite, eingeloggt | Schwarz 4, Mindful Blue 5, Rot 6 Bilder — die fuenf fehlen |
| **ausgeloggt gemessen** (`credentials:'omit'`, ohne Query-Parameter) | keiner der fuenf Dateinamen mehr im HTML |
| Preis dabei | **CHF 65.00**, unveraendert |

#### Zwei Dinge, die dabei auffielen

1. **Vier der fuenf sind die `Taschen`-Pose** — nur `schwarz_Frau_Huefte` faellt
   heraus. Steckt dahinter die Absicht, diese Pose loszuwerden, sind **fuenf
   weitere** noch drin: `CottonPink_Frau_Taschen`, `MindfulBlue_Mann_Taschen`,
   `Red_Frau_Taschen`, `White_Frau_Taschen`, `White_Mann_Taschen`. Bewusst **nicht**
   mitentfernt — der Auftrag lautete ausdruecklich „genau diese fuenf".
2. **Ein PodOS-Sync koennte die Galerie neu aufbauen.** Belegt ist das nur fuer
   Preise und Variationen (siehe oben, drei Rueckschreibungen). Snippet 108 wacht
   **nur ueber Preise**, nicht ueber Bilder. Nach dem naechsten Sync also
   nachsehen, ob die fuenf wieder da sind.


### Entschieden am 08.09.2026: erst zusehen, dann entscheiden

**Der Inhaber hat entschieden, alles so zu belassen** und erst zu sehen, wie OneFam
ankommt und ob es echte Interessenten gibt. Das betrifft ausdruecklich:

| | |
|---|---|
| **Preise** | bleiben CHF 40 / 65 / 75 und EUR 34,95 / 59,99 / 69,99. **Nicht gesenkt** — die Rechnung vom 08.09. zeigt, dass der Schweizer nicht zu viel fuer die Ware zahlt, sondern zweimal zahlt |
| **Waehrung** | bleibt zweigleisig, keine Umstellung auf EUR |
| **Unterstellungserklaerung** | Anfrage **geschrieben, bewusst nicht abgeschickt** |
| **Nachricht an Shirt-King** | ebenfalls nur bereitgelegt — der Sync richtet seit Snippet 108 keinen Schaden mehr an |

**Das ist keine Vertagung ins Ungewisse, sondern an eine Bedingung geknuepft:**
sobald echte Bestellungen in die Schweiz laufen, wird die Tuerrechnung real und die
beiden Entwuerfe sind abschickbereit.

#### Entwurf der ESTV-Anfrage liegt bereit

`docs/entwuerfe/anfrage-estv-unterstellungserklaerung.md` — an die ESTV Bern,
Abteilung Recht / Team 1, mit Anknuepfung an das bestehende Aktenzeichen
(**ESTV-ID 052.0428.7495, Geschaeftsfall 65zq0017**, Bearbeiterin Barbara Iseli).

Acht Fragen: (1) Voraussetzungen und Verfahren, (2) ab wann die Bewilligung wirkt,
(3) Folgen fuer Registrierung, Ausweis und Vorsteuerabzug, (4) was der deutsche
Versender bei der Einfuhrveranlagung braucht, (5) ab wann die Schweizer MWST
ausgewiesen werden darf oder muss, (6) ob die Kleinsendungen weiter auf die
100'000er-Grenze zaehlen, (7) ob sich die Unterstellung wieder aufheben laesst,
(8) ob sich die Beurteilung des Leistungsorts aus der Auskunft vom 07.08.2026 aendert.

**Drei Dinge sind vor dem Absenden zu klaeren** und stehen im Entwurf unten:
die **Rechtsform** (die GmbH gibt es noch nicht, die ESTV fragt nach dem
Steuersubjekt), **Frage 4 haengt an Shirt-King** — sie ist die Schweizer Haelfte der
offenen Ausfuehrer-Vereinbarung und gehoert mit ihr in einem Zug geklaert —, und
**Frage 8 ist bewusst zurueckhaltend**, weil die deutsche Seite das Finanzamt
Konstanz beantwortet.


### Preise zum dritten Mal zurueckgeschrieben — und was das ueber PodOS sagt (08.09.2026)

**Die Wache hat gehalten.** Snippet 106, am 07.09. gebaut, hat den naechsten Vorfall
protokolliert — und diesmal war er innerhalb von Minuten sichtbar statt nach Wochen.

| | |
|---|---|
| Zeitpunkt | **08.09.2026, 08:32 bis 08:34** |
| Schluessel | ID 3 „heldenwerbung-409340 – API", Lesen/Schreiben, **zuletzt benutzt 8:34 Uhr** |
| Protokoll `of_preis_abweichungen_zaehler` | **188**, alle Zeilen „60 statt 65" |
| betroffen | `onefam-logo-sweater` (**publish**) und `onefam-white-logo-sweater` (privat), je 94 Variationen |
| Hoodies und Shirts | **unberuehrt** |

#### Der Befund, der die Frage nach der Waehrung beantwortet

**Der Sync schreibt ausschliesslich `regular_price` — den Basispreis.** Die
EUR-Meta derselben Variation stand danach unveraendert auf
`_regular_price_wmcp = {"EUR":"59.99"}`. Das gilt fuer alle drei bisherigen
Rueckschreibungen (07.09. zweimal, 08.09. einmal).

Daraus folgt:

1. **Der EUR-Preis im Shop kommt nicht aus PodOS.** Er liegt als CURCY-Festpreis an
   jeder Variation und wird vom Sync nicht angefasst.
2. **Was von dort kommt, landet im Basispreis — und die Basiswaehrung ist CHF.**
   Deshalb sind die Preise in PodOS relevant, und zwar unfreiwillig.
3. **Die Werte, die ankommen, sind die gerundeten EUR-Preise:** 35 gegen 34,95 und
   60 gegen 59,99. Das ist ein **starkes Indiz**, dass in PodOS die EUR-Reihe steht —
   **kein Beweis**. Belegen kann das nur ein Blick ins PodOS-Konto oder Shirt-King;
   der PodOS-Schluessel fehlt weiterhin.

**Damit kippt die naheliegende Schlussfolgerung.** „PodOS sitzt in Deutschland, also
tragen wir dort die EUR-Preise ein" waere genau der Fehler, den wir sehen: sie landen
wieder im CHF-Feld, der Shop verkauft dauerhaft 5 CHF zu billig, und die EUR-Anzeige
bleibt richtig — deshalb faellt es nicht auf.

#### Was Shirt-King gefragt werden muss, in dieser Reihenfolge

1. **Ihr Sync soll Preisfelder gar nicht schreiben.** Verkaufspreise gehoeren dem
   Haendler; ein Fulfiller braucht Produktzuordnung und Produktion, keine Ladenpreise.
   Das loest es endgueltig, unabhaengig davon, welche Waehrung PodOS fuehren kann.
2. **Falls er schreiben muss:** die CHF-Reihe **40 / 65 / 75** — und dazu die Frage,
   die den Ausschlag gibt: **kann PodOS ueberhaupt CHF fuehren?** Wenn nein, bleibt
   nur Punkt 1.
3. **Den Schluessel auf „Lesen" setzen ist der Notnagel** — er ist die
   Produktanbindung des Fulfillers, das bricht vermutlich Bestellungen.

#### Zurueckgesetzt und vollstaendig nachgemessen

Erst eine einzelne Variation als Probe (**662**, `onefam-logo-sweater`): 60 → 65, die
EUR-Meta blieb bei `{"EUR":"59.99"}`. Dann die uebrigen **187** ueber
`variations/batch` in Paketen zu 50.

**Danach der ganze Bestand geprueft, nicht nur die zwei Produkte:**

| | |
|---|---|
| Produkte | **42** |
| Variationen | **3 218** |
| CHF-Abweichungen | **0** |
| EUR-Abweichungen | **0** |
| Variationen ohne EUR-Festpreis | **0** |
| gerenderte Seite `onefam-logo-sweater` | **CHF 65.00** |

**Ein Detail am Rande:** am 07.09. waren es **3 210** Variationen, heute **3 218** —
acht mehr. Ein Sync legt also nicht nur Preise zurueck, er legt auch Variationen an.
Beim naechsten Zaehlen im Kopf behalten.

**Die Wache bleibt der beste Beleg fuer die Wirkung einer Korrektur:** ob die Bitte an
Shirt-King angekommen ist, sieht man daran, dass `of_preis_abweichungen_zaehler` nicht
weiter steigt. Stand jetzt: **188**.

#### Was ein leeres Preisfeld anrichtet — am 08.09.2026 gemessen

Vor der Bitte an Shirt-King, das Preisfeld zu leeren, wurde geprueft, was dann bei uns
passiert. Versuch an **Variation 558** des **privaten** Produkts
`onefam-white-logo-shirt`, danach sofort zurueckgesetzt:

| | |
|---|---|
| REST-Antwort auf `regular_price: ""` | **200** — WooCommerce nimmt den leeren Wert an |
| Variation danach | `purchasable` **false** — **nicht mehr bestellbar** |
| EUR-Festpreis | bleibt `{"EUR":"34.95"}` — **rettet nichts** |
| Produkt danach | zeigt weiter **40** und gilt als kaufbar, weil die uebrigen Variationen den Preis haben |
| Preis-Wache | **schwieg** — Zaehler blieb bei 188 |

**Der Ausfall waere also unsichtbar gewesen:** die Produktseite sieht gesund aus, nur
die betroffene Groesse/Farbe faellt still aus dem Sortiment. **Ein leeres Feld ist
damit schlimmer als ein falscher Preis** — und genau das waere passiert, haetten wir
Shirt-King gebeten, die Preise bei sich zu loeschen.

**Die Wache wurde ergaenzt.** Snippet 106 hat einen zweiten Beobachter bekommen
(`of_preis_leer_pruefen`, Prioritaet 21, schreibt weiterhin keine Preise): er meldet
Preise, die **leer oder keine Zahl** sind, in dasselbe Protokoll.

**Nachgeprueft, nicht nur gebaut:** Preis erneut geleert → Zaehler **188 → 189**,
Protokollzeile
`2026-09-08 13:51:55 | onefam-white-logo-shirt | Variation 558 | PREIS LEER`.
Danach auf 40 zurueckgesetzt, `purchasable` wieder **true**, EUR-Meta unveraendert.
Snippet 106: **3 040 → 4 938 Zeichen**, aktiv, kein Code-Fehler.

#### Der Bestellweg braucht die Preise in PodOS nicht

Lesend geprueft, weil die Frage aufkam, ob ein Verzicht den Kaufweg bricht:

| | |
|---|---|
| Webhook **id 2** | `order.updated` → `connector.api.podos.io/v1/woocommerce/or…`, **aktiv** |
| Inhalt | die vollstaendige Bestellung — Beispiel 5165: Posten „Anguilla Shirt – S, Red", **40.00**, Waehrung **CHF**, Summe 58.00 |
| unsere Kosten | kommen aus `product_costs` (Margenrechner), **nicht** aus PodOS |

**Der Verkaufspreis reist also mit jeder Bestellung mit.** PodOS muss ihn nicht
gespeichert haben. **Zwei Dinge bleiben trotzdem zu klaeren, bevor dort etwas geloescht
wird:** der **Zollwert** fuer Drittlandpakete (Shirt-King versendet und stellt die
Handelsrechnung — der Wert muss irgendwoher kommen) und das **Kostenfeld**, das der
gebaute PodOS-COGS-Abgleich spaeter lesen soll.

**Entwurf der Nachricht an Christian:**
`docs/entwuerfe/nachricht-shirtking-preise-08092026.md` — auf Deutsch, er sitzt in
Berlin. Kernbitte: **das Preisfeld aus dem Sync nehmen, nicht bei sich leeren.**

**Nebenbefund, der eine aeltere Notiz korrigiert:** Bestellung 5165 traegt
`variation_id 3114`. In `shop-und-pool-details.md` steht „Bestellpositionen tragen
`variation_id = 0`". Das gilt so nicht mehr — wer sich darauf verlaesst, misst neu.


#### Entschieden: von hier aus loesen, nicht bei Shirt-King (08.09.2026)

**Der Einwand des Inhabers, und er traegt:** PodOS gehoert einer britischen Firma;
eine Sync-Funktion fuer einen einzelnen Haendler zu aendern hiesse Ticket, Rueckfragen
und Warten — mit ungewissem Ausgang. Die Nachricht an Christian ist deshalb **nicht
der Weg zur Loesung**, sondern hoechstens eine Information nebenher.

**Zuerst geprueft, ob es nicht doch einfacher geht: die EUR-Preise in PodOS
eintragen.** Rechnerisch ginge das fast auf — waere EUR unsere Basiswaehrung, kaeme
von dort 35 / 60 / 70 gegen unsere 34,95 / 59,99 / 69,99, ein Fehler von **1 bis 5
Rappen**. **Es scheitert daran, dass unsere Basiswaehrung CHF ist** und der Wert
**ohne Umrechnung** in genau diesem Feld ankommt:

| | soll CHF | kaeme aus PodOS | Verlust je Stueck |
|---|---|---|---|
| Hoodie | 75 | 69,99 | **−5,01 (−6,7 %)** |
| Sweater | 65 | 59,99 | **−5,01 (−7,7 %)** |
| Shirt | 40 | 34,95 | **−5,05 (−12,6 %)** |

**Und die Annahme „Shirt-King versendet nur in EU-Laender" stimmt nicht.** Die
Versandliste des eigenen Shops nennt **Schweiz, Norwegen, Liechtenstein und UK &
Nordirland** — vier Drittlaender; die Tarifliste von Shirt-King fuehrt sie einzeln
(44 Tarife, 22 Laender). ~~Fuer PodOS mag der typische Kunde deutsch sein, fuer OneFam
ist die Schweiz der Heimatmarkt — deshalb ist CHF ueberhaupt die Basiswaehrung.~~
**Korrigiert (nachgetragen 17.10.2026):** Labi hat das noch im selben Chat (08.09.2026)
zurueckgewiesen: „ich hab meinen hauptmarkt nicht in der schweiz und das habe ich auch
nie behauptet … die gibt es in deutschland und oesterreich genauso". Claude hatte den
Heimatmarkt aus der Basiswaehrung abgeleitet und es zurueckgenommen. CHF ist Basiswaehrung,
**nicht** weil die Schweiz der Hauptmarkt waere.

**Die Basiswaehrung auf EUR umstellen** waere die einzige Variante, in der PodOS'
Werte passen. Sie kostet: alle 3 218 Variationen umhaengen, die CURCY-Festpreise
spiegeln, Snippet 89 umdrehen, Zahlungsweg und Buchhaltung nachziehen — und der
Schweizer Kunde zahlte in Euro, mit Fremdwaehrungsgebuehr seiner Bank. **Verworfen.**

**Ebenfalls verworfen:** den Schluessel auf „nur Lesen" setzen. Der Sync legt auch
Variationen an (3 210 → 3 218 zwischen dem 07. und 08.09.), das braeche vermutlich die
Produktanbindung. Und: das Preisfeld aus fremden Anfragen herausfiltern — dann
entstuenden **neu angelegte Variationen ohne Preis**, und die sind unverkaeuflich.

### Snippet 108: Preise stellen sich jetzt selbst zurueck — 08.09.2026

**Gebaut**: „OneFam Preis-Rueckstellung: falsche und leere CHF-Preise korrigieren",
**ID 108**, aktiv, global, **Prioritaet 30** — also nach der Wache (20 und 21), damit
der Versuch erst protokolliert und dann korrigiert wird.

Er haengt an denselben zwei Haken (`woocommerce_update_product_variation`,
`woocommerce_new_product_variation`), leitet den Sollwert aus dem Slug des
Elternprodukts ab (hoodie 75, sweater 65, shirt 40) und setzt ihn, sobald etwas
anderes oder **nichts** dort steht. Eine statische Sperre verhindert, dass das eigene
`save()` den Haken erneut ausloest.

**Geprueft, nicht nur gebaut** — an Variation 558 des **privaten**
`onefam-white-logo-shirt`:

| Versuch | Ergebnis | Protokoll |
|---|---|---|
| Preis auf **35** gesetzt | **sofort wieder 40**, kaufbar, EUR-Meta `{"EUR":"34.95"}` unberuehrt | `… | Variation 558 | 35 -> 40` |
| Preis **geleert** | **sofort wieder 40**, kaufbar | `… | Variation 558 | LEER -> 40` |

Zaehler `of_preis_rueckstellung_zaehler` danach **2**. Die Wache hat beide Versuche
zusaetzlich notiert (`of_preis_abweichungen_zaehler` 189 → **191**) — **so bleibt
sichtbar, wie oft der Sync es versucht**, auch wenn es keinen Schaden mehr anrichtet.
Stichprobe ueber vier Produkte (364 Variationen) danach: **0 Abweichungen**.

**ACHTUNG, das ist ab jetzt eine Preisautomatik.** Die Sollwerte stehen an **drei**
Stellen — Snippet 108, Snippet 106 und die festen Zeichenketten in Snippet 11 — und
muessen gemeinsam nachgezogen werden. Sonst dreht die Automatik eine Preisaenderung im
wp-admin sofort zurueck. Steht auch in `REGEL-preise.md`.

**Aktionspreise werden nicht angefasst**, nur notiert: am 08.09.2026 hatte keine der
438 geprueften Variationen einen, und wer einmal eine Aktion fahren will, soll nicht
gegen eine Automatik kaempfen muessen. **Das bleibt die eine offene Luecke** — ein
Aktionspreis vom Sync wuerde nur im Protokoll auftauchen, nicht korrigiert werden.

**Die Nachricht an Christian bleibt sinnvoll, aber klein:** drei Saetze, dass wir das
Ueberschreiben jetzt selbst abfangen — damit dort niemand raetselt, wenn Fehler
auflaufen. Der lange Entwurf in `docs/entwuerfe/` ist damit ueberholt und nur noch die
Belegsammlung.


### Sprachpraefix bei Warenkorb und Kasse — nachgemessen, **bewusst nicht gebaut** (08.09.2026)

**Der Befund von heute Vormittag stimmt, kostet aber nichts.** Gemessen mit `curl`,
ohne Cookie:

| Adresse | Antwort |
|---|---|
| `/warenkorb/` | **200** |
| `/de/`, `/fr/`, `/es/`, `/en/` + `warenkorb/` | **301** → `/warenkorb/` |
| `/kasse/` **und** `/de/kasse/` | **302** → `/warenkorb/` |
| `/mein-konto/` und alle vier Praefixvarianten | **200** |

**Die 302 der Kasse ist keine Sprachsache** — das ist WooCommerce bei leerem
Warenkorb. Die praefixlose Adresse verhaelt sich genauso.

**Warum die Produktseiten es koennen und der Warenkorb nicht:** Snippet 73 meldet
Sprachadressen **nur fuer `/(de|fr|es)/produkt/<name>/`** an und unterdrueckt nur dort
`redirect_canonical` und `pll_check_canonical_url`. Alles andere mit Praefix laeuft in
WordPress bzw. Polylang und wird auf die praefixlose Adresse zurueckgeschickt.

**Drei Messungen, die den Punkt entschaerfen:**

1. **Kein Link auf der Seite erzeugt so eine Adresse.** Auf `/`, `/de/`, `/fr/`,
   `/es/`, `/de/shop-by-country/`, `/de/produkt/albania-hoodie/` und `/warenkorb/`
   selbst steht ueberall `href="/warenkorb/"` — praefixlos.
2. **Der Sprachumschalter funktioniert dort.** Auf `/warenkorb/` von DE auf ES
   geklickt: Ergebnis vollstaendig spanisch (Chip ES, „Carrito", „¡Tu carrito está
   vacío!"), die Adresse bleibt `/warenkorb/`. **Die Sprachwahl geht nicht verloren,
   nur die Adresse traegt sie nicht.**
3. **Warenkorb, Kasse und Konto stehen auf `noindex, follow`.** Es entsteht also auch
   bei Google kein Schaden. *(Meine erste Suche danach fand nichts — das Attribut
   steht in einfachen Anfuehrungszeichen. Nachgeprueft, bevor daraus ein Befund
   wurde.)*

**Entscheidung: nicht gebaut.** Rewrite-Regeln auf dem Kaufweg zu ergaenzen, fuer
einen Fall, den ueber keinen Link jemand erreicht und der die Sprache ohnehin behaelt,
ist mehr Risiko als Nutzen. **Wenn es doch kommt**, gehoert es in Snippet 73 dazu —
Regel, Kanonisierung, hreflang und Cookie-Angleich sind dort bereits gebaut und
muessten nur um `warenkorb|kasse` erweitert werden. Ein zweiter Mechanismus daneben
waere falsch.

#### ⚠️ Dabei gefunden: Snippet 73 schrieb die Rewrite-Regeln bei **jedem** Aufruf neu

Die Sicherung gegen wiederholtes Flushen vergleicht mit einem Wert, den sie nie
schreibt:

| | |
|---|---|
| verglichen | `get_option( 'of_produktsprachen_stand' ) !== '2026-08-11-g'` |
| gespeichert | `update_option( 'of_produktsprachen_stand', '2026-08-11-a' );` |

**Beide Zeichenketten kommen im ganzen Snippet-Bestand nur in Snippet 73 vor** — in
der Snippet-Suche geprueft, es gibt keinen zweiten Schreiber. Die Bedingung war damit
**immer wahr**: `flush_rewrite_rules( false )` **und** ein `update_option` bei **jedem**
`init` — im Frontend wie im Backend, seit dem 11.08.2026. WordPress baut dabei jedes
Mal den kompletten Regelsatz neu und schreibt ihn in die Datenbank.

**Behoben:** beide Werte auf `'2026-09-08-a'`. Der Flush laeuft damit **einmal** nach
dem Speichern und danach nie wieder.

**Nachgemessen, ausgeloggt:** `/de/`, `/fr/`, `/es/produkt/albania-hoodie/` und die
praefixlose Adresse weiter **200**; Startseite, `/de/albania/`,
`/de/shop-by-country/`, `/warenkorb/`, `/mein-konto/` **200**; hreflang auf der
Sprachadresse vollstaendig (**de, en, es, fr, x-default**). Snippet 73 unveraendert
**8 734 Zeichen** — es wurden nur zwei Zeichen getauscht —, aktiv, kein Code-Fehler.

**Noch eine Falle:** die hreflang-Zaehlung meldete zusaetzlich `hreflang="' + l + '"`.
Das ist **JavaScript-Quelltext** (`document.querySelector('link[rel="alternate"]…')`),
kein kaputtes `<link>`. Geprueft, bevor es zum Befund wurde.

### Produktseite: neutrale Buehne statt Creme — 08.09.2026

Die Notiz sagte „heller Bereich `#F4EFE6` im schwarzen Markenraum". Beim Messen kam
etwas Genaueres heraus: **das Problem ist nicht, dass die Flaeche hell ist, sondern
dass sie warm ist.**

**Die Produktfotos haben einen eingebackenen Hintergrund** — kein Alphakanal, rund
**45 % der Bildflaeche**. Er ist **neutral grau und schwankt**; an 14 Bildern
gemessen:

| | |
|---|---|
| Spannweite der Hintergruende | **230 bis 246** (Grauwert) |
| dunkelste | die **Weiss**-Aufnahmen (230, 233) — dort wurde auf das weisse Stueck belichtet |
| Buehne vorher | Creme `#F4EFE6` = **244, 239, 230** |
| Unterschied | steckt fast ganz im **Blaukanal**: 230 gegen 243 |

Auf warmem Creme stand deshalb um **jedes** Foto ein kuehles Rechteck — und weil die
Fotos untereinander um 16 Stufen schwanken, gibt es **keine Flaechenfarbe, die alle
trifft**.

**Geaendert: `body.single-product #left-area` auf `#F1F1F1`** — der Mittelwert der
gemessenen Hintergruende. Bewusst **nur die Produktseite**; Warenkorb, Kasse und Konto
zeigen keine Produktfotos in dieser Groesse und behalten das Creme (nachgemessen:
Warenkorb weiter `rgb(244, 239, 230)`).

**Nachgemessen am Albanien-Shirt, Abstand Bild zu Buehne je Kanal:**

| Bild | Hintergrund | Abstand |
|---|---|---|
| GreenBay | 240,240,240 | **1 / 1 / 1** |
| schwarz | 243,243,243 | 2 / 2 / 2 |
| Red · GlazedGreen | 246,246,246 | 5 / 5 / 5 |
| **White** | 230,233,230 | **11 / 8 / 11** — sichtbar, aber **neutral, ohne Farbstich** |
| **CottonPink** | 231,216,221 | **10 / 25 / 20** — **rosa eingefaerbt** |

**Der Rosa-Fund ist kein Messfehler.** An **acht Punkten** der Bildkante geprueft
(vier Ecken, vier Kantenmitten): ueberall 231,216,221 bis 233,219,224. **Der
Hintergrund dieser einen Aufnahme ist wirklich rosa** — die zieht auf jeder neutralen
Flaeche ein farbiges Rechteck.

**Damit ist die eigentliche Loesung benannt und liegt nicht im CSS:** ein
**einheitlicher Hintergrund beim Ausgeben der Produktfotos**. Solange er zwischen 230
und 246 schwankt und eine Aufnahme rosa ist, kann keine Flaechenfarbe alle treffen.
Steht als Punkt beim naechsten Bildlauf.

**Nicht angefasst: die Breite.** Die Karte ist 1 080 px breit, der Rest der Seite
nutzt 1 360. Verbreitern kostet aber Schaerfe: **die Galeriedatei ist 600 px breit
und wird bei 479 px angezeigt, ein `srcset` gibt es nicht** — eine 620-px-Spalte
wuerde sie hochrechnen. Das Original mit **3 712 px** liegt vor (`data-large_image`,
fuer die Lupe). **Erst neue Bildgroessen, dann verbreitern.**

#### Zwei Fehler, die beim Messen mit auffielen — beide gab es schon vorher

**1. Die Brotkrume war zu blass.** `#8A8A82` auf der hellen Flaeche ergab **3,08:1**
bei 12,5 px Schrift — unter der Schwelle 4,5:1. Jetzt `#5C5C56`: **5,96:1** auf der
Produktseite, rund 6,0:1 auf dem Creme der uebrigen Shop-Seiten. Dieselbe Korrektur
wie beim Kaufknopf am 07.09.2026 (3,56 → 4,95).

**2. „Ähnliche Produkte" ist absichtlich unsichtbar.** Die Ueberschrift wird
**in der Flaechenfarbe gemalt** statt ausgeblendet — so bleibt ihr Abstand erhalten.
Das faellt nur auf, wenn man die Flaechenfarbe aendert: sie waere sonst als blasses
Creme auf Grau erschienen. **Mitgezogen auf `#F1F1F1`**, mit einem Kommentar an beiden
Stellen: wer eine aendert, muss die andere nachziehen.

**Kontraste danach, alle auf `#F1F1F1` gerechnet:** Ueberschrift **15,82:1** ·
Kaufknopf **17,53:1** · Brotkrume **5,96:1** · die versteckte Ueberschrift **1,00:1**
(so gewollt).

**Weiter nachgemessen:** Seite 3 310 px (1440 × 820), am Handy 390 × 844 die Karte
359 px breit, Galerie 357 px, Seite 4 828 px, **kein Querlauf**. Konsole in einem
frischen Tab leer. Snippet 13 „OneFam WooCommerce Reskin (Dark Brand)":
**13 095 → 14 835 Zeichen**, aktiv, kein Code-Fehler.

### Sprach-Cookie: die Adresse gewinnt jetzt auch im Browser — 08.09.2026

Die alte Notiz sagte, mit Cookie `ofl=es` zeige `/de/produkt/albania-hoodie/`
spanische Kacheltitel. **Das stimmt nicht mehr** — genau das wurde am 06.09.2026 in
Snippet 69 behoben, und am 08.09.2026 nachgemessen: Produktseite, Startseite,
Laenderseiten sind mit gegenlaeufigem Cookie durchgehend einsprachig.

**Der Fehler sass woanders — auf den WooCommerce-Seiten.** Gemessen auf
`/de/mein-konto/` mit Cookie `ofl=es`, nach 2,7 Sekunden also im Ruhezustand:

| | vorher |
|---|---|
| Adresse, `lang`-Attribut | `/de/…`, `de-DE` |
| **Server** liefert | **deutsch** — Ueberschrift „Mein Konto", Umschalter-Chip „DE" |
| **im Browser** stand dann | Ueberschrift **„Mi cuenta"**, Chip **„ES"** |
| Anmeldeformular, Fusszeile | **deutsch** („Anmelden", „Passwort vergessen?", „Hauptmenü") |

**Eine Seite in zwei Sprachen, dauerhaft.** Ursache waren **zwei** Stellen im
Browser-Code, die das Cookie **vor** der Adresse lasen — dieselbe Verwechslung wie am
06.09. in Snippet 69, nur auf der anderen Seite der Leitung:

1. **Snippet 42 „Uebersetzungen Nachtrag"** — `cur()` las `?lang=`, dann das Cookie,
   dann `lang`. Es uebersetzt, was in seinem Woerterbuch steht; alles andere (das
   ganze WooCommerce-Formular) blieb in der Serversprache.
2. **Snippet 26 „Kopf-/Fusszeile auf Shop-Seiten"** — der Sprachumschalter baut den
   Chip aus einem eigenen `cur()`, ebenfalls Cookie zuerst. **Der Code liegt dort als
   base64-Block**, deshalb findet ihn keine Textsuche im Snippet.

**In beiden steht jetzt vor dem Cookie eine Zeile**, die das Praefix der Adresse
liest — dieselbe Rangfolge, die `of_visitor_lang()` serverseitig laengst hat.
**Ohne Praefix entscheidet weiter das Cookie**; das ist die gewollte Mechanik.

**Nachgemessen, ausgeloggt, jeweils mit absichtlich gegenlaeufigem Cookie:**

| Fall | Chip | Ueberschrift | Formular |
|---|---|---|---|
| `/de/mein-konto/` + `ofl=es` | **DE** | Mein Konto | deutsch |
| `/fr/mein-konto/` + `ofl=de` | **FR** | Mon compte | franzoesisch |
| `/warenkorb/` (ohne Praefix) + `ofl=es` | ES | Carrito | spanisch — **unveraendert richtig** |

**Ohne Regression:** Produktseite (Chip DE, „Albanien Hoodie", CHF 75.00, deutsche
Kacheltitel), Startseite (4 712 px, Hinweiszeile da), `/shop-by-country/` (3 063 px,
„Jetzt verfügbar", „Alle 249 Länder anzeigen"). **Der Umschalter schaltet weiter:**
Klick auf ES fuehrt von `/de/shop-by-country/` nach `/es/shop-by-country/`, Chip ES,
Inhalt spanisch. Konsole in einem frischen Tab leer.

Snippet 42: 187 481 → **187 622** Zeichen. Snippet 26: 48 501 → **48 885**.

#### ⚠️ Drei Fallen, alle drei heute hineingelaufen

**1. Ein doppeltes Anfuehrungszeichen hat Snippet 42 stillgelegt.** Der erste Versuch
enthielt einen mehrzeiligen Kommentar mit `"Mein Konto"` darin. **Das JS steht dort in
einer doppelt gequoteten PHP-Zeichenkette** — das `"` hat sie beendet. Folge: das
Snippet meldete **keinen** `code_error`, blieb scheinbar in Ordnung, **aber sein
ganzer Skriptblock verschwand von jeder Seite**. Aufgefallen ist es erst, weil danach
auf `/warenkorb/` die Ueberschriften deutsch blieben. Zurueckgestellt aus dem
Originalcode, dann einzeilig und ohne `"`, ohne `$`, ohne Backslash neu gesetzt.
**Regel daraus: im Snippet-Code niemals `"` oder `$` einfuegen, ohne vorher zu
wissen, in welcher Art Zeichenkette man landet — und nach jedem Schreiben pruefen,
ob der erzeugte Block auf der Seite noch da ist.**

**2. `active: true` im Rumpf reicht nicht.** Nach dem Schreiben stand Snippet 42 auf
**inaktiv**, obwohl `active: true` mitgesendet wurde. Geholfen hat erst
`POST /wp-json/code-snippets/v1/snippets/42/activate`. **Nach jedem Schreiben `active`
zurueckzulesen ist Pflicht, nicht Kuer.**

**3. Zu frueh gemessen.** Der erste Blick auf `/de/warenkorb/` zeigte ein
Sprachgemisch — das war **das Flackern beim Laden**: Snippet 42 uebersetzt in mehreren
Durchgaengen (sofort, nach 120 ms, nach 600 ms, nach `load`). Nach 900 ms war die
Seite einheitlich. **Erst nach gut einer Sekunde messen, sonst misst man den
Zwischenzustand.** Der echte Fehler auf `/de/mein-konto/` blieb dagegen auch nach
2,7 Sekunden stehen — daran waren sie zu unterscheiden.

#### Was dabei nebenbei auffiel, noch offen

**`/de/warenkorb/` und `/de/kasse/` verlieren das Praefix** und landen auf
`/warenkorb/`. Ab dort entscheidet das Cookie — nach der gewollten Mechanik richtig,
aber die ausdrueckliche Wahl in der Adresse ist weg. `/de/mein-konto/` behaelt ihr
Praefix, die beiden anderen nicht. **Das ist eine Polylang-Einstellung an den
WooCommerce-Seiten, kein Snippet** — vor dem Launch ansehen, weil der Weg zur Kasse
davon betroffen ist.

### Laenderwand: Suche war kaputt, Wand von 11 706 auf 1 043 px — 08.09.2026

Zwei Dinge an einem Ort: ein Fehler, den ich beim Messen gefunden habe, und der
Umbau, der daraus folgte.

#### Der Fehler: die Suche fand kein deutsches Land

Die Kacheln zeigen den **uebersetzten** Namen, der Filter verglich aber nur
`data-n` — den **englischen**. Auf einem Shop, der deutsch ausgeliefert wird, und
bei einer Wand aus 253 Kacheln, in der die Suche der einzige brauchbare Weg ist.

**Gemessen, ausgeloggt, auf `/de/shop-by-country/`** (Zahl der sichtbaren Kacheln):

| Eingabe | vorher | nachher |
|---|---|---|
| schweiz · deutschland · frankreich · griechenland | **0 · 0 · 0 · 0** | **1 · 1 · 1 · 1** |
| türkei · turkei · tuerkei | 0 · 0 · 0 | **1 · 1 · 1** |
| österreich · osterreich · oesterreich | – | **1 · 1 · 1** |
| åland · aland | – | **2 · 2** |
| switzerland · germany · france | 1 · 1 · 1 | **1 · 1 · 1** |
| xyzq | 0 | **0 + Hinweis „Kein Land passt…"** |

**Vier Spuren statt einer:** englischer und sichtbarer Name, jeder in zwei
Schreibweisen — `ofNorm()` nimmt die Akzente weg („Türkei" → „turkei"), `ofUml()`
schreibt den Umlaut aus („Türkei" → „tuerkei", ß → ss). **Mit nur einer der beiden
fand „tuerkei" nichts** — das kam erst in der zweiten Messrunde heraus, die erste
Fassung hatte nur `ofNorm()`.

**Auch in den anderen Sprachen geprueft**, je mit geloeschtem `ofl`-Cookie:
`/fr/` suisse · allemagne · espagne · grèce · grece → je 1;
`/es/` suiza · alemania · francia · japón · japon → je 1.

#### Der Umbau: lebende Laender nach vorn, Rest eingeklappt

Die vier kaufbaren Laender standen **alphabetisch zwischen 249 „Bald
verfuegbar"-Kacheln** — Albanien auf Platz 5, Argentinien auf 12. Wer scrollte, lief
an ihnen vorbei.

**Drei Eingriffe:**

1. **Reihe „Jetzt verfuegbar"** ueber der Wand, vier Kacheln. Sie kommt aus
   **derselben Liste `GRID`**, Bedingung `a===1` — nichts ist doppelt gepflegt. Wer
   ein Land aufschaltet, setzt weiterhin nur `"a":1,"u":"/<slug>/"`, die Kachel
   wandert von selbst nach oben.
2. **Wand eingeklappt auf 24 Kacheln** plus Knopf „Alle 249 Länder anzeigen".
   **Tippen klappt automatisch auf**, sonst bliebe ein Treffer unter der Kante.
   24 ist durch 6, 4 und 2 teilbar — die Spaltenzahl der Wand je nach Breite.
3. **Zweites Suchfeld direkt ueber der Wand.** Das obere stand **650 px** darueber,
   am Handy **826 px**; aus der Wand heraus war es nicht erreichbar. Beide Felder
   haengen am selben Filter und halten sich gegenseitig auf Stand.

**Regel 1 hat sich ausgezahlt.** Fuer die Ueberschrift wollte ich „Available now"
ins Woerterbuch schreiben — **den Schluessel gab es schon, in allen 25 Kopien**, mit
„Jetzt verfügbar". Der Eintrag waere ein Duplikat mit abweichender Uebersetzung
gewesen. Jetzt steht dort der vorhandene Schluessel, und „Jetzt verfügbar" passt
ohnehin besser zum „Bald verfügbar" der Kacheln.

**Nachgemessen, ausgeloggt** (1440 × 820, `/de/`):

| | vorher | nachher |
|---|---|---|
| Seitenhoehe | 13 215 px | **3 063 px** |
| Seitenhoehe Handy 390 × 844 | 31 299 px (**37,1 Bildschirme**) | **5 511 px (6,5)** |
| Wand | 11 706 px, 253 Kacheln | **1 043 px, 24 von 249** |
| kaufbare Laender | verstreut auf Platz 5, 8, 9, 12 | **eigene Reihe ab 880 px** |
| Weg vom Suchfeld zur Wand | 650 px (Handy 826) | **57 px** |
| aufgeklappt (Knopf gedrueckt) | – | 249 Kacheln, Seite 13 459 px |

**Aufbau danach** (Desktop, ab Seitenanfang): „Jetzt verfuegbar" 829 · Reihe 880
(264 px) · „Alle Länder" 1 195 · zweites Suchfeld 1 310 · Wand 1 367 (1 043 px) ·
Knopf 2 445.

**Verhalten geprueft, nicht angenommen:**

| Eingabe | Reihe „Jetzt verfuegbar" | Wand | Knopf |
|---|---|---|---|
| leer | 4 Kacheln | 24 | sichtbar |
| „albanien" | **1** | 0 | weg |
| „schweiz" | **ausgeblendet** | 1 | weg |
| „xyzq" | ausgeblendet | 0 | weg, **Hinweis da** |
| Knopf gedrueckt | 4 | **249** | weg |

Eingabe im zweiten Feld setzt das erste mit (geprueft mit „peru"). **Das
Eintrage-Fenster laeuft weiter:** Klick auf eine Wandkachel oeffnet „Åland Islands –
Bald verfügbar" mit „Kommt, sobald sich 50 Leute eingetragen haben"; der Tiefenlink
`#sig-logo-platinum` oeffnet weiter sein Fenster. **Die Nachfrage-Erfassung bleibt
also vollstaendig** — jedes der 253 Laender ist ueber die Suche in einem Schritt
erreichbar.

**Ein Detail, das beim Messen auffiel:** die Kachelbilder in `collections/` sind nur
**176 × 176 px** (rund 6,8 KB). Ueber die volle Breite waeren die neuen Kacheln
312 px breit gewesen — **176 % Vergroesserung**. Deshalb ist die Reihe auf
`minmax(0,220px)` gedeckelt: Bild **218 px (124 %)**, die Wand daneben zeigt 199 px
(113 %). **Wer groessere Kacheln will, braucht zuerst groessere Dateien.**

**Nicht das Problem war das Gewicht:** 253 Bilder à 6,8 KB sind rund 1,7 MB, aber
alle `loading="lazy"`. Die Wand war zu **lang**, nicht zu schwer.

**Snippet 11 in vier Schritten:** 2 490 562 → 2 491 636 (Suche trifft den
angezeigten Namen) → 2 492 269 (zweite Schreibweise) → 2 496 612 (Umbau) →
**2 497 039** (Kacheldeckel). Nach jedem Schreiben neu geladen und nachgeprueft,
`active` immer `true`, `code_error` leer. Konsole in einem frischen Tab leer.
Sicherung: `docs/sicherung/snippet11-laenderwand-vor-08092026.txt`.

**Falle, fast hineingelaufen:** die Konsole zeigte 32 Meldungen „404". Das waren
**meine eigenen Messungen** aus derselben Sitzung — die Abfrage der pausierten
Produktadressen, die erwartungsgemaess 404 liefern. Der Puffer haelt sie ueber
Seitenwechsel hinweg. **Konsolenbefunde nur in einem frischen Tab werten.**

### Die 14 Router-Seiten nachgezaehlt — die Notiz war irrefuehrend (08.09.2026)

Punkt 10 fuehrte „im Router liegen 14 fertige Seiten, erreichbar sind 6". Die Zahlen
stimmen, **das Wort „fertig" nicht** — und das aendert, wer den Punkt loesen kann.

**Der Router hat 25 Seitenbloecke**, je `in_array($key, [...])` mit einem Heredoc
`OFPG_0` bis `OFPG_24`. Elf davon sind Geruest und Recht (Startseite,
`shop-by-country`, `produkt`, About, Kontakt, Kontaktangaben, Impressum, Rueckgabe,
Versand, Datenschutz, AGB), **vierzehn sind Kollektionsseiten**:

| erreichbar (6) | umgeleitet (8) |
|---|---|
| `afghanistan`, `albania`, `andorra`, `argentina` | `anguilla`, `antigua-barbuda`, `bosnia`, `brazil`, `brunei`, `mexico`, `peru` |
| `logo-black`, `onefam-logo` | **`onefam-white`** |

Die sechs antworten mit **200**, Kopfzeile `X-OneFam-Router: 1`, rund **114 600
Zeichen** je Seite. Die acht antworten mit **302 auf `/shop-by-country/``**.

**Die achte ist keine Laenderseite.** Frueher stand hier „sieben pausierte Laender" —
das stimmt, aber die Liste hat acht Eintraege: sieben Laender **und die Logo-Linie
Weiss** (`onefam-white`).

**Wer umleitet: Snippet 99** „OneFam pausierte Laender umleiten (31.08.2026)" —
**aktiv**, Geltungsbereich global, Prioritaet 10, 1 569 Zeichen, haengt an `init` mit
Prioritaet 0, schneidet das Sprachpraefix ab und leitet die gelisteten Slugs mit 302
um. Sein eigener Kommentar sagt den Grund: *„Die sieben Laender sind noch nicht fertig
bebildert; ihre Produkte stehen auf privat."*

**Nachgemessen, was den acht wirklich fehlt** — nicht aus dem Kommentar uebernommen:

| | die vier lebenden Laender | die acht umgeleiteten |
|---|---|---|
| Modellbilder im Router | `OneFam_<Land>_..._4k-600x745.webp` (2026/08) → **200** | `onefam-<land>-hoodie-mann.webp` (2026/07) → **404, alle acht** |
| Dateien mit „frontal" in der Mediathek | Albanien 56, Afghanistan 43, Argentinien 36, Andorra 34 | **keine einzige** |
| Produkte im Frontend | 200 | **404** |
| Produkte im wp-admin | veroeffentlicht | **privat**, Preise korrekt (Shirt 40 · Sweater 65 · Hoodie 75) |
| Produktbilder je Produkt | – | **8 bis 11** vorhanden (Freisteller je Farbe) |

**Die Modellbilder sind der Engpass, nicht der Router.** Von den 169 Dateien mit
„frontal" in der Mediathek gehoert **keine** zu einem der acht. Die Produkte liegen
fertig da, mit Preisen und Farbbildern — es fehlt der Bildersatz aus dem
Laenderlauf. **`onefam-white` hat ueberdies gar keine Produkte** (Suche nach
`white-logo` liefert nichts) — dort wartet laut Snippet-99-Kommentar der Siebdruck.

**Kein Loch in der Umleitung.** Geprueft: `/mexico`, `/de/mexico/`, `/en/mexico/`,
`/onefam-mexico.html`, `/onefam-brazil.html`, `/onefam-onefam-white.html` enden alle
auf `/shop-by-country/`. Zum Vergleich: `/onefam-albania.html` endet mit **200** auf
`/albania/`. Eine pausierte Seite ist auf keinem dieser Wege erreichbar.

#### Was ein Land wirklich braucht, um aufzugehen

Fuenf Schritte, drei davon ausserhalb des Routers. **Nur Schritt 1 ist Arbeit von
Stunden, der Rest sind Minuten:**

1. **Modellbilder erzeugen** — `RUNBOOK-laenderlauf.md`, Higgsfield. Das ist der
   Engpass.
2. **Im Router die Bildadressen des Landes** auf die neuen Dateinamen ziehen
   (heute zeigen sie auf den geloeschten Satz von 2026/07).
3. **Produkte von privat auf veroeffentlicht** — und dabei die **EUR-Festpreise je
   Variation** pruefen, sonst steht das Fehlerbild 82,50 / 71,50 / 44,00 da.
4. **Slug aus `$pausiert` in Snippet 99 entfernen.**
5. **In der Laenderliste von `/shop-by-country/`** den Eintrag von `"a":0,"u":""` auf
   `"a":1,"u":"/<slug>/"` setzen — die Liste ist fest verdrahtet, die Kachel wird
   sonst nicht golden. Heute stehen genau vier auf `"a":1`.

**Und zwei Stellen auf der Startseite, die niemand automatisch nachzieht:** die
Kachelreihe `.colgrid` ist **fest auf vier Kacheln** verdrahtet (vier Spalten, siehe
CSS-Kommentar), und die Hinweiszeile darunter sagt woertlich **„Vier Länder sind
fertig"** — in allen vier Sprachen in `OF_I18N`.

**Damit gehoert Punkt 10 nicht mehr ins Shop-Design.** Er ist ein Laenderlauf, und
der beginnt bei den Bildern.

### Signature-Reihe auf /shop-by-country/ auch auf vier Kacheln — 08.09.2026

Auf der Startseite steht die Signature-Reihe seit dem 07.09. auf vier Kacheln, auf
`/shop-by-country/` standen weiter **sieben**. `.sigrid` ist dort ebenfalls
vierspaltig — die fuenfte Kachel riss eine zweite Reihe auf, in der **drei Kacheln
standen und ein Platz leer blieb**.

**Der Eingriff ist derselbe wie am 07.09., aber die Stelle war anders gebaut.** Auf
der Startseite gab es bereits eine Liste `SOON`; hier waren die sieben Kacheln **fest
verkettet** (`kauf(...) + kauf(...) + bald(...) × 5`). Daraus ist jetzt eine Liste
`BALD` mit `BALD_ZEIGEN=2` und einer Schleife geworden. **Die Liste bleibt
vollstaendig** — Platinum, Bronze und Gold stehen mit ihren Bildadressen unveraendert
im Snippet, nur die Anzeige ist begrenzt. Damit ist die Mechanik auf beiden Seiten
dieselbe.

**Die Tiefenlinks bleiben fuer alle fuenf gueltig — nachgeprueft, nicht vermutet.**
`/shop-by-country/#sig-logo-<name>` ruft `openM()` ueber den **Namen**, nicht ueber
die Kachel:

| Adresse | Kachel sichtbar? | Fenster oeffnet |
|---|---|---|
| `#sig-logo-white` | ja | **„Logo White – Bald verfügbar"** |
| `#sig-logo-platinum` | **nein** | **„Logo Platinum – Bald verfügbar"** |
| `#sig-logo-gold` | **nein** | **„Logo Gold – Bald verfügbar"** |

Die Startseite verlinkt ohnehin nur White und Pink — sie baut ihre Links aus
`'/shop-by-country/#sig-'+slug(SOON[i][0])` und zeigt seit dem 07.09. nur die ersten
zwei.

**Nachgemessen, ausgeloggt, ohne Cache-Umgehung** (1440 × 820, `/de/`):

| | vorher | nachher |
|---|---|---|
| Kacheln in `#lltiles` | 7 (2 live, 5 bald) | **4** (2 live, 2 bald) |
| Reihen | 2, zweite mit einer Luecke | **1, voll** |
| Hoehe `#lltiles` | 564 px | **278 px** |
| Abschnitt `#signature` | 721 px | **435 px** |
| `#allc` beginnt bei | 1 219 px | **934 px** |
| Seitenhoehe | 13 501 px | **13 215 px** |
| Eintraege in `#allc` | 253 | **253, unveraendert** |

**Alle vier Sprachen, je mit geloeschtem `ofl`-Cookie:** vier Kacheln, Reihe 278 px,
Abzeichen uebersetzt — „Bald verfügbar", „Coming soon", „Bientôt disponible",
„Próximamente". Seitenhoehe fr 13 171, es 13 148, en 13 125 px. Konsole leer.

**Handy 390 × 844:** `.sigrid` faellt unter 860 px auf zwei Spalten, vier Kacheln
ergeben **zwei volle Reihen** (419 px), kein Querlauf. **Startseite unveraendert**
nachgemessen: 4 712 px, Hinweiszeile da, `#sgrid` weiter vier Kacheln.

**Snippet 11 vorher 2 489 599 Zeichen, nachher 2 490 562** — nach dem Neuladen
nachgeprueft, `active` weiter `true`, `code_error` leer. Sicherung des alten Blocks:
`docs/sicherung/snippet11-signature-shopbycountry-vor-08092026.js`.

**⚠️ Messfalle, in die ich zuerst hineingelaufen bin.** Der erste Test der Tiefenlinks
sagte „Fenster oeffnet nicht" — auch fuer die **sichtbare** Kachel White. Ursache:
das Browser-Werkzeug ruft die Adresse ohne Anker auf und **setzt den Anker erst nach
dem Laden**; beim Start war `location.hash` leer, und die Pruefung im Skript laeuft
genau einmal beim Laden. **Richtig gemessen wird so:** Anker setzen, **dann neu
laden**. Danach oeffneten alle drei Fenster. Haette ich der ersten Messung geglaubt,
haette ich einen Fehler gesucht, den es nicht gibt.

### Hinweiszeile auf der Startseite: weitere Laender folgen — 08.09.2026

Punkt 10 fuehrte als offen: seit dem Entfernen der Wappenreihe am 07.09.2026 stand
auf der Startseite **nirgends mehr, dass weitere Laender kommen** — die Kachel „Bald
verfuegbar" war Teil der entfernten Reihe.

**Eingebaut ist eine Zeile, keine fuenfte Kachel.** `.colgrid` ist vierspaltig; eine
fuenfte Kachel reisst eine zweite Reihe auf und drueckt die Gesichter unter 200 px —
davor warnt der CSS-Kommentar an derselben Stelle seit dem 07.09. Die Zeile sitzt
unter den vier Kacheln, links der Satz, rechts der Link auf `/shop-by-country/`:

> Vier Länder sind fertig — weitere folgen.    Alle Länder ansehen →

**Der Link fuehrt bewusst dorthin**, weil diese Seite ein Suchfeld je Land und eine
E-Mail-Anmeldung hat — der Weg fuer jemanden, dessen Land noch fehlt.

**Nur ein neuer Woerterbuch-Eintrag noetig.** Vor dem Schreiben nachgesehen (Regel 1):
`OF_I18N` fuehrte den Schluessel **`Shop all countries`** bereits in allen vier
Sprachen („Alle Länder ansehen", „Voir tous les pays", „Ver todos los países"). Neu
dazu kam nur der Satz. **Die Uebersetzung laeuft ueber `tx()`**, das Textknoten
getrimmt gegen `OF_I18N` schlaegt — deshalb steht im Markup der **englische**
Schluessel, wie ueberall sonst.

**Das Woerterbuch steht 25 Mal im Snippet**, einmal je Router-Seite. Der Eintrag ist
**nur in die erste Kopie** gesetzt (Position 100 031, vor der zweiten bei 210 011) —
die gehoert zur Startseite, und nur die hat eine Kachelreihe.

**Nachgemessen, ausgeloggt, ohne Cache-Umgehung** (1440 × 820 und 390 × 844):

| | vorher | nachher |
|---|---|---|
| Seitenhoehe 1440 × 820 | 4 666 px | **4 712 px** |
| `collage` | 402 px | **448 px** |
| `siga` ab · `featured` ab | 1 012 · 1 558 | **1 057 · 1 603** |
| Kachelbreite Desktop · Handy | 317 · 162 px | **unveraendert** |
| Zeile ab · Hoehe (Desktop) | – | **923 px · 28 px**, einzeilig |
| Zeile ab · Hoehe (390 × 844) | – | **961 px · 57 px**, zweizeilig, 14 px |
| Querlauf am Handy | – | **keiner** |
| Fehler in der Konsole | – | **keine** |

**Kontrast auf `#0A0A0A` gerechnet:** Satz `rgba(199,199,190,.72)` → **6,3:1**,
Link `#C9A84C` → **8,6:1**. Beide ueber der Schwelle 4,5:1.

**In allen vier Sprachen geprueft** — jeweils mit geloeschtem `ofl`-Cookie, sonst
misst man den Cookie und nicht die Adresse:

| | |
|---|---|
| `/en/` | Four countries are ready — more will follow. · Shop all countries → |
| `/de/` | Vier Länder sind fertig — weitere folgen. · Alle Länder ansehen → |
| `/fr/` | Quatre pays sont prêts — d’autres suivront. · Voir tous les pays → |
| `/es/` | Cuatro países ya están listos — pronto llegan más. · Ver todos los países → |

**Snippet 11 vorher 2 487 858 Zeichen, nachher 2 489 599** — nach dem Neuladen
nachgeprueft, `active` weiter `true`, `code_error` leer. Der REST-Aufruf antwortete
wie erwartet mit **200 und leerem Rumpf**; das sagt nichts, die Pruefung war das
Nachladen und die Live-Messung. Sicherung des Zustands davor:
`docs/sicherung/snippet11-collage-vor-08092026.html`.

**⚠️ Die Vier steht als Text im Woerterbuch.** Wer ein fuenftes Land aufschaltet, muss
sie in allen vier Sprachen nachziehen — der Hinweis steht als Kommentar neben dem CSS.

**Nebenbei aufgefallen, noch offen:** die vier Kacheln und der Hero-Knopf verlinken
**ohne Sprachpraefix** (`/albania/`, `/shop-by-country/`), die Menuelinks seit dem
06.09. **mit** (`/de/shop-by-country/`). Die Sprache geht dabei nicht verloren — am
08.09. auf `/albania/` mit Cookie `ofl=de` geprueft: Seite deutsch. Die neue Zeile
folgt dem Umfeld und bleibt praefixlos. **Einheitlich ist es nicht.**

### Drei Befunde aus Punkt 10 nachgeprueft — 08.09.2026

| Befund von frueher | Messung am 08.09.2026 |
|---|---|
| „Zwei Fusszeilen-Fassungen nebeneinander" | **Gibt es nicht mehr.** Produktseite und Router-Seite zeigen wortgleich dieselbe: „Startseite · Nach Land shoppen · Ueber uns · Kontakt" und „Datenschutz · Rueckgabe · Versand · AGB". Der Fusszeilen-Fix vom 06.09. hat das miterledigt. |
| „Produktseite mit 18 Galeriebildern als Kachelwand" | **War eine Fehlzaehlung.** Im Markup liegen 18 Bilder, **sichtbar sind 9** — als Schieber uebereinander (alle bei `top` 218) plus 9 Vorschaubilder bei 827 px. Der Kaufknopf sitzt bei **624 px**, also ueber der Falz. |
| Ueberschrift „Country" unuebersetzt | **Kein Fehler.** Das ist der Platzhalter-Titel `#csm-title` im **ausgeblendeten** „Bald verfuegbar"-Fenster; er wird beim Klick auf eine Kachel gefuellt. |

**Der echte offene Punkt der Produktseite ist die Breite:** Galerie 479 px + Textspalte
479 px = **958 von 1440 px**. Rechts bleibt eine Leerflaeche, und der helle Bereich
`#F4EFE6` steht weiter im schwarzen Markenraum.

**`/shop-by-country/` gemessen** (1440 × 820, ausgeloggt): **13 501 px hoch**,
`#allc` allein **11 706 px** mit **253 Kacheln — 4 verlinkt, 249 „Bald verfuegbar"**
(als `<button>`, sie laufen also in kein 404). Die Wand hat aber ein **Suchfeld**
(„Nach deinem Land suchen…") und je Land eine E-Mail-Anmeldung, sie ist nicht nur
Deko. ~~Offen bleibt: die Signature-Reihe zeigt dort weiter sieben Kacheln.~~
**Erledigt am 08.09.2026** — auch dort vier, siehe „Signature-Reihe auf
/shop-by-country/" oben.

### zahls.ch: Auszahlungen freigeschaltet — 22.09.2026

**Frage war: sind Auszahlungen moeglich? Ja.** Im eingeloggten Konto gemessen
(`onefam.zahls.ch/cadmin/`, Labinot Bajrami / info@onefam.ch):

| | |
|---|---|
| Payrexx Pay, Modus | **Live** |
| **Status** | **Zahlungen ✅ gruen · Auszahlungen ✅ gruen** |
| Auszahlungskonto | hinterlegt, Schweiz, Waehrung CHF *(IBAN bewusst nicht notiert)* |
| Guthaben Payrexx Pay / Pay Plus | CHF 0.00 / CHF 0.00, verfuegbar wie „bald verfuegbar" |
| Total zur Auszahlung | CHF 0.00 |
| bisherige Auszahlungen | **keine** |
| Auszahlungsrhythmus | monatlich, jeweils am 31., Transaktionen **aelter als 8 Tage** |
| Warnungen im Konto | **keine** — „Kontopruefung abschliessen" ist verschwunden |
| Verfuegbare Zahlungsarten | Mastercard, Visa, Apple Pay, Google Pay, Samsung Pay, TWINT (alle mit gruenem Haken) |
| Tarif | heisst jetzt **„EINSTEIGER Plan"** statt „FREE Plan" — nur ein neuer Name, gleiche Stufe ohne Monatsgebuehr |

**Damit ist die Sperre vom 04.09.2026 aufgehoben.** Die Namenskorrektur am
Auszahlungskonto („OneFam" → „Labinot Bajrami") galt bei zahls als Aenderung der
Bankverbindung und hatte die Auszahlungen pausiert; der am 04.09. eingereichte
geschwaerzte UBS-Kontoauszug wurde akzeptiert.

**Berichtigung zum Abschnitt vom 08.09. unten:** dort steht „einen ausdruecklichen
Status gibt es nicht". **Doch, es gibt ihn** — auf der Anbieterseite
`index.php?cmd=checkout&act=psps&tpl=edit&id=44` unter *Online-Handel → Status*.
Am 08.09. wurde an der falschen Stelle gesucht (Auszahlungsseite und Dashboard);
dort steht er tatsaechlich nicht.

**Was weiter offen bleibt:** das hinterlegte Konto ist ein UBS-**Privat**konto,
waehrend zahls woertlich ein geschaeftliches verlangt. Die Pruefung ist zwar durch,
aber der Satz im Formular zielt auf die **Bank**, nicht auf zahls — ungetestet,
solange nie ein echter Betrag geflossen ist.

### EUR-Auszahlungskonto hinterlegt — ebenfalls 22.09.2026

Die 2 % Umrechnungsgebuehr entstehen **nicht**, weil zahls ein Schweizer Anbieter
ist, sondern weil fuer eine Waehrung **kein Auszahlungskonto** hinterlegt war. Die
Zahlung selbst wird nicht gewandelt — das Guthaben entsteht in EUR und wird erst
**beim Auszahlen** in die Standardwaehrung (CHF) umgerechnet, weil es sonst
nirgends hinkann.

**Geloest ohne neue Kosten:** der Inhaber hat laengst ein privates EUR-Konto bei
einer deutschen Volksbank, das ohnehin laeuft (rund 5.95 EUR Kontofuehrung im
Monat, Altmodell „VR-GiroOnline"). Es ist am 22.09.2026 als **EUR-Auszahlungskonto**
hinterlegt worden. Ein zusaetzliches EUR-Konto bei der UBS waere unnoetig gewesen —
dort kostet es 3 bis 5 CHF im Monat bei kostenloser Eroeffnung, was sich erst ab
rund 3 000 EUR Jahresumsatz gegen die 2 % rechnet.

**Zwei Fallen, die dabei Zeit gekostet haben:**

1. **Jede Aenderung der Bankverbindung pausiert die Auszahlungen erneut** und
   verlangt einen frischen Kontoauszug (PDF aus dem E-Banking, Erstellungsdatum
   sichtbar, nicht aelter als 3 Monate, Name und IBAN lesbar; Kontostand und
   Buchungen duerfen geschwaerzt werden — Screenshots werden nicht akzeptiert).
   Waehrend der Pruefung sind die Felder gesperrt.
2. **Der Beleg muss an ZWEI Stellen hinterlegt werden.** Der Upload im
   Auszahlungs-Formular (beim Konto) genuegt **nicht**: die Kontopruefung fuehrt
   unter *Weitere Informationen* eine eigene **offene Rueckfrage**, die separat mit
   Datei und Antworttext beantwortet und dann ueber *Kontoangaben einreichen*
   abgeschickt werden muss. Wer nur das Formular ausfuellt, wartet vergeblich.

**Nebenbefund:** das BIC-Feld blieb nach dem Speichern leer und liess sich waehrend
der Pruefung nicht mehr aendern. Der BIC steht deshalb im Antworttext an das
Compliance-Team. Fuer SEPA genuegt die IBAN, es duerfte also folgenlos bleiben.

### Zahlungsgebühren abgelesen — 24.09.2026

Die verbindliche Gebührentabelle steht im Konto unter *Payrexx Pay →
Transaktionsgebühren*, nicht auf der Preisseite. **`cost_config.fee_pct = 2.90`
plus `fee_fixed_chf = 0.30` ist bestätigt** — die Referenzrechnung (Hoodie mit
Versand, Gebühr 2.68) trifft die echten Konditionen auf den Rappen.

Zwei Sätze weichen ab und fehlen im Modell: **Karten von ausserhalb des EWR
kosten 4,10 %** statt 2,90 % (beim Hoodie 3.66 statt 2.68 — für einen
Diaspora-Shop keine Randnotiz), und **Pay by Bank kostet nur 0,50 %** (0.41 statt
2.68). Die volle Tabelle mit allen Zahlungsmitteln und die Begründung, warum das
bewusst nicht im Code steht: `shop-und-pool-details.md`.

Keine Monatsgebühr (EINSTEIGER Plan), und die 2 % Umrechnung entfallen seit dem
EUR-Auszahlungskonto.

### zahls.ch: EUR-Konto freigeschaltet — 24.09.2026

**Am 24.09.2026 im Konto nachgemessen — die Pruefung ist abgeschlossen:**

| | |
|---|---|
| Pruefassistent | „Sie haben Ihr Konto bereits eingerichtet." — keine offene Rueckfrage |
| Payrexx Pay, Modus Live | **Status: Zahlungen gruen · Auszahlungen gruen** |
| Auszahlungseinstellungen | **Sperrhinweis verschwunden**, Felder wieder bearbeitbar |
| Aktivierte Waehrungen | **CHF und EUR** (alle uebrigen deaktiviert) |
| EUR-Bankverbindung | Deutschland, Kontoinhaber auf den Inhaber lautend, Kontoauszug hinterlegt |

Die Erklaerung vom 23.09. (frueherer Wohnsitz, wirtschaftlicher Grund) hat genuegt —
das deutsche Konto ist akzeptiert. **Damit entfaellt die 2-%-Umrechnung auf
EUR-Umsaetze:** Euro fliesst auf das deutsche Konto, Franken auf die UBS.

**Eine Bestaetigungsmail gibt es nicht.** Von zahls liegen nur Sicherheitscodes im
Posteingang; die angekuendigte Benachrichtigung „sobald der Prozess beendet ist"
kam nicht. Wer den Stand wissen will, muss im Konto nachsehen — nicht auf Post
warten.

**Was offen bleibt:** es ist bis heute **nie eine Auszahlung gelaufen**. Beide
hinterlegten Konten lauten auf eine Privatperson, waehrend zahls woertlich ein
geschaeftliches Konto verlangt. Ob die Banken die Gutschriften annehmen, zeigt
sich erst beim ersten echten Betrag.

### Rueckfrage des Compliance-Teams beantwortet — 23.09.2026

Am 23.09.2026 um 11:48 kam die Rueckfrage, und sie zielte **nicht** auf das
Privatkonto, sondern auf das **Land**:

> „Ihr Unternehmen hat seinen Sitz in der Schweiz, jedoch ist im Profil ein
> Bankkonto aus Deutschland hinterlegt. Bitte erlaeutern Sie uns die Hintergruende
> der Unstimmigkeiten per Kommentar."

**Das war so nicht erwartet worden** — der Vorbehalt lautete bis dahin „Privatkonto
statt Geschaeftskonto". Beanstandet wurde der Laender-Widerspruch.

**Beantwortet** ueber das Kommentarfeld unter *Kontoangaben*, in drei Punkten:
das Konto stammt aus einem **frueheren Wohnsitz in Deutschland** und wurde nach dem
Umzug behalten — daher fuehrt die Bank noch die alte Adresse, die auch auf dem
eingereichten Kontoauszug steht; die Hinterlegung hat einen **wirtschaftlichen
Grund** (ohne EUR-Konto 2 % Umrechnung, ein zweites EUR-Konto in der Schweiz waere
doppelte Kontofuehrung); und das **Schweizer Konto bleibt Hauptkonto**, das deutsche
dient ausschliesslich EUR-Auszahlungen. Am 23.09.2026 eingereicht, 4 von 4 Punkten
gruen, Pruefung laeuft.

**Falle:** das Kommentarfeld liegt im Assistenten unter *Kontoangaben* — nicht dort,
wo die Bankverbindung eingetragen wird. Wer nur das Auszahlungs-Formular ausfuellt,
beantwortet die Rueckfrage nicht (siehe schon den Eintrag vom 22.09.).

**Offen, unabhaengig von zahls:** die deutsche Bank fuehrt den Inhaber seit rund
fuenf Jahren unter einer Adresse, an der er nicht mehr wohnt. Banken muessen die
Adresse aktuell halten, und derselbe Widerspruch kann bei der naechsten Pruefung
wieder auffallen. **Der Inhaber wollte die Zusage einer Adressaenderung bewusst
nicht im Antworttext haben** — der Punkt bleibt also bestehen.

⚠️ **Zu bedenken:** der Shop-Erloes in Euro laeuft damit kuenftig auf ein **deutsches**
Konto. Die Ware startet ohnehin in Teltow, und ob in Deutschland
Registrierungspflicht besteht, ist nicht geklaert — ein deutsches Empfaengerkonto
ist ein weiterer Anknuepfungspunkt dorthin. Das gehoert zur Anfrage an Konstanz.
→ `behoerden-mwst-zoll.md`

### zahls.ch nachgesehen — 08.09.2026

Punkt 8 sagte: „ab dem 08.09.2026 nachsehen, ob der Auszahlungsstatus gruen ist".
**Einen ausdruecklichen Status gibt es nicht.** Was es gibt, ist ein hinterlegtes
Konto ohne Beanstandung — und eine Regel, die es nicht erfuellt.

**Gemessen im eingeloggten Konto** (`onefam.zahls.ch/cadmin/`, FREE Plan, Labinot
Bajrami / info@onefam.ch, 2FA per E-Mail eingerichtet):

| | |
|---|---|
| Auszahlungskonto | **hinterlegt** — Schweiz, Waehrung CHF, BIC leer *(IBAN bewusst nicht notiert)* |
| **Kontoinhaber** | **„Labinot Bajrami"** |
| Guthaben Payrexx Pay / Pay Plus | CHF 0.00 / CHF 0.00, verfuegbar wie „bald verfuegbar" |
| Total zur Auszahlung | **CHF 0.00** |
| bisherige Auszahlungen | **keine** („Sie haben noch keine Auszahlungen erhalten") |
| Auszahlungsrhythmus | **monatlich, jeweils am 31.**, enthaelt E-Commerce-Transaktionen **aelter als 8 Tage** |
| Dashboard EUR | 1 Zahlung, Umsatz EUR 39.57, letzte 30 Tage EUR 0.00 / −100 % |
| Warnungen, Rueckfragen, Verifizierungshinweise | **keine** |

**Der offene Punkt, woertlich aus dem Formular:**

> „Es muss sich um ein **geschaeftliches Bankkonto** (keine QR-IBAN) handeln und der
> Name des Kontoinhabers muss mit der tatsaechlichen Bezeichnung des Kontos
> uebereinstimmen, damit die Auszahlung **von Ihrer Bank** akzeptiert wird."

Hinterlegt ist ein Konto auf eine **Privatperson**. **zahls.ch beanstandet das nicht** —
es gibt keine Fehlermeldung und keine Sperre. Die Regel sagt aber, dass die **Bank**
die Gutschrift ablehnen kann. Da nie eine Auszahlung stattgefunden hat (Guthaben 0),
ist das **ungetestet** und faellt erst beim ersten echten Betrag auf.

**Zahlungsanbieter, mitgeprueft:** **Payrexx Pay ist eingerichtet**, Payrexx Pay Plus
(Auszahlung durch Partnerbank) ist **nicht** aktiviert, und **PayPal steht wieder unter
„hinzufuegen"** — ist also nicht mehr als Anbieter eingerichtet. Das bestaetigt die
Messung vom 04.09.: neues Geld landet bei zahls.ch, nicht mehr direkt bei PayPal.
Damit wird die Kontofrage beim ersten Verkauf real.

**Zu tun:** entweder ein geschaeftliches Konto hinterlegen (haengt an der GmbH, die
ohnehin auf der Liste vor dem Launch steht) oder bei zahls.ch vorab klaeren, ob sie
fuer ein Einzelunternehmen ein Privatkonto akzeptieren. **Vor dem ersten echten
Verkauf klaeren, nicht danach** — sonst haengt der erste Betrag fest.

### Signature eingedampft: von sieben Kacheln auf vier — 07.09.2026

Der Abschnitt zeigte **zwei lebende Kollektionen und fuenf „Bald verfuegbar"** — er
bestand also zu fuenf Siebteln aus Ankuendigungen, war mit **902 px der zweitgroesste
Block der Startseite**, enthielt **keinen einzigen Preis und keinen Produktlink**, und
stand direkt **vor** der einzigen Stelle mit Ware.

Dazu kam eine Doppelung im Kleinen: der Untertitel sagt bereits „heute in Farbe und
Schwarz, **bald in weiteren Farben**" — die fuenf Kacheln wiederholten denselben Satz
noch einmal im Bild.

**Geaendert:** eine Konstante `SOON_ZEIGEN=2` im Signature-Skript, die Schleife laeuft
jetzt ueber `Math.min(SOON_ZEIGEN, SOON.length)`. **Die Liste `SOON` bleibt
vollstaendig** — sie ist der Fahrplan, nur die Anzeige ist begrenzt.

**Warum genau zwei:** `.sgrid` ist vierspaltig. Zwei lebende plus zwei angekuendigte
fuellen die Reihe **genau** — eine fuenfte Kachel reisst eine zweite Reihe auf. Wer
mehr zeigen will, erhoeht den Wert und rechnet die Reihe neu; der Hinweis steht als
Kommentar daneben.

**Nachgemessen, ausgeloggt:**

| | vorher | nachher |
|---|---|---|
| Signature-Hoehe | 902 px | **546 px** |
| Kacheln | 7 (2 live, 5 bald) | **4** (2 live, 2 bald) |
| Reihen | 2 | **1** |
| Seitenhoehe gesamt | 5 405 px | **4 666 px (5,7 Bildschirme)** |

Konsole leer.

#### Wo die Startseite jetzt steht

| | Sitzungsbeginn | jetzt |
|---|---|---|
| Seitenhoehe | 6 787 px (9,8 Bildschirme) | **4 666 px (5,7)** |
| erstes Kleidungsstueck | 920 px / 1 519 px (Handy) | **525 px** |
| Produktlinks auf der Seite | 3, hinter Reitern | **4, alle sichtbar** |
| Featured-Abschnitt ab | 1 936 px | **1 558 px** |
| erster sichtbarer Preis | nicht gemessen | **2 264 px**, drei Stufen nebeneinander |
| Nennungen je Land | 3× | **1×** |
| Knopfkontrast | 3,56:1 | **4,95:1** |

**Die Abschnitte der Startseite, in dieser Reihenfolge** (gemessen 1440 × 820,
ausgeloggt):

| Abschnitt | ab | Hoehe | was er zeigt |
|---|---|---|---|
| `hero` | 0 | 525 | Marke als Block, Ueberschrift, Knopf |
| `collage` | 525 | 402 | **vier Laenderkacheln**, vier Spalten, Ware und Gesichter |
| `tagband` | 927 | 85 | One Love · One Culture · One Fam |
| `siga` | 1 012 | 546 | Signature, **vier Kacheln in einer Reihe** (2 live, 2 bald) |
| `featured` | 1 558 | 930 | **vier Produktkarten mit Preis**, je ein Land |
| `story` | 2 487 | 640 | „Zwei Orte, ein Mensch", Lifestyle-Bild Albanien |
| `faq` | 3 127 | 1 043 | Fragen |
| Fusszeile | 4 170 | 435 | |

**Entfallen am 07.09.2026:** die Wappenreihe `.countries` (Doppelung) und das
Lifestyle-Band `.worn` (warb fuer das pausierte Brasilien). Beide liegen mit
Rueckholanleitung in `docs/sicherung/`; ihr CSS steht unangetastet im Snippet.

### Preis-Wache gebaut: Snippet 106 — 07.09.2026

Damit ein Abdriften nicht wieder wochenlang unbemerkt bleibt, gibt es jetzt einen
**Beobachter, der keine Preise schreibt**: Snippet **106**, „OneFam Preis-Waechter:
unerwartete CHF-Werte protokollieren", aktiv, Bereich global.

Er haengt an `woocommerce_update_product_variation` und
`woocommerce_new_product_variation`, liest `_regular_price`, leitet den Sollwert aus
dem Produkt-Slug ab (hoodie 75, sweater 65, shirt 40) und notiert jede Abweichung.

**Nachsehen unter Einstellungen → Alle Einstellungen (`options.php`):**

| Option | Inhalt |
|---|---|
| `of_preis_abweichungen` | letzte 50 Faelle, neueste zuerst, eine Zeile je Fall |
| `of_preis_abweichungen_zaehler` | wie oft insgesamt |
| `of_preis_wache_zuletzt` | wann die Wache zuletzt gelaufen ist (Lebenszeichen) |

**Warum ein eigener Snippet und keine Aenderung an 89.** Der Rumpf von Snippet 89
laesst sich in dieser Umgebung nicht vollstaendig lesen (der Inhaltsfilter sperrt ihn),
und ein Beobachter gehoert ohnehin getrennt von etwas, das schreibt. Es ist keine
doppelte Loesung im Sinn von Regel 1: 89 uebersetzt Preise, 106 sieht nur zu.

**Geprueft, nicht nur gebaut.** An einer Variation des **privaten** Produkts
`onefam-white-logo-shirt` (558) den Preis kurz auf 35 gesetzt:

| | |
|---|---|
| Zaehler danach | **1** |
| Protokollzeile | `… | onefam-white-logo-shirt | Variation 558 | 35 statt 40` |
| nach Ruecksetzung auf 40 | **kein** neuer Eintrag, Zaehler bleibt 1 |
| Lebenszeichen | bei jedem Lauf aktualisiert |
| Preis danach | 40 ✓ |

Die Liste wird bewusst als **Zeichenkette** gespeichert, nicht als Array — ein Array
zeigt `options.php` nur als „SERIALIZED DATA", und genau dort soll man ohne Werkzeug
nachsehen koennen. Die erste Fassung hatte diesen Fehler; der Rest wurde mit einem
Einmal-Werkzeug (Snippet 107, nach dem Lauf geloescht) weggeraeumt.

**Grenze der Wache:** sie schlaegt erst an, wenn etwas schreibt. Sie ersetzt nicht die
Korrektur bei Shirt-King (Punkt 11), sondern macht sichtbar, ob sie gewirkt hat.

### Preise: die Ursache gefunden und die Werte gesetzt — 07.09.2026

**Aufgefallen ist es zufaellig**, beim Abfragen der Preise fuer den Signature-Umbau:
`cat-prices?category=onefam-logo` lieferte **75 / 60 / 35** statt 75 / 65 / 40.

**Vollstaendig nachgemessen** mit `wc/v3` im eingeloggten Backend — der einzigen
belastbaren Methode:

| Produkt | war | soll | Variationen | Status |
|---|---|---|---|---|
| `onefam-logo-shirt` | **35** | 40 | 84 | **publish** |
| `onefam-logo-sweater` | **60** | 65 | 94 | **publish** |
| `onefam-white-logo-shirt` | 35 | 40 | 92 | private |
| `onefam-white-logo-sweater` | 60 | 65 | 94 | private |

**Zwei davon wurden oeffentlich verkauft — CHF 5 zu billig pro Stueck.** Die uebrigen
38 Produkte waren korrekt.

#### Die Spur

**1. Die 542 stimmen.** Die sechs Produkte der beiden Logo-Linien haben zusammen
**exakt 542 Variationen** — genau die Zahl aus der Angleichung vom 06.09. Die
Angleichung war also **vollstaendig**; sie wurde danach rueckgaengig gemacht.

**2. Das Muster.** Beide **Hoodies** korrekt, zuletzt geaendert am 06.09. um 13:06 und
13:08. Alle vier **Shirts und Sweater** falsch, zuletzt geaendert **heute**, und zwar
paarweise ueber beide Linien: Sweater 07:56 und 07:57, Shirts 20:24 und 20:25. Ein
Prozess, der die Linien nacheinander durchgeht.

**3. Der Schluessel.** In den WooCommerce-REST-Schluesseln steht
**„heldenwerbung-409340 – API" (ID 3, Lesen/Schreiben), zuletzt benutzt am 07.09. um
20:26 Uhr** — eine Minute nach dem Ueberschreiben der Shirts. Angelegt am 22.07.2026
um 16:48, **demselben Tag, an dem alle Variationen entstanden**.

**Heldenwerbung ist Shirt-King** (bestaetigt vom Inhaber), PodOS ist deren Programm
fuer die Produktanbindung. **Der Schluessel muss bleiben** — er ist die Verbindung zum
Fulfiller. Die alten Preise stehen auf deren Seite.

**4. Warum es nie auffiel.** Snippet 89 uebersetzt CHF → EUR und **akzeptiert dabei
ausdrücklich beide Reihen**:

```
// 40 CHF -> 34.95 EUR      35 CHF -> 34.95 EUR   (Logo-Serie)
// 65 CHF -> 59.99 EUR      60 CHF -> 59.99 EUR
```

Ein falscher CHF-Preis erzeugt also einen **richtigen** EUR-Preis. Die Seite sieht
gesund aus, und nur wer CHF im Backend misst, sieht den Fehler. Der Waechter fuehrt
zudem Buch (`of_eur_wmcp_zaehler` = 489, `of_eur_wmcp_zuletzt`), hat aber **seit dem
24.08. nicht mehr gefeuert** — er schreibt laut eigenem Kommentar „nur dort, wo nichts
steht", und ein Sync, der nur CHF aendert, laesst die EUR-Meta stehen. **Deshalb
schweigt selbst das Protokoll.**

#### Gesetzt, nach dem vorgeschriebenen Weg

Erst **eine einzelne Variation** als Probe (753, onefam-logo-shirt): 35 → 40, und
`_regular_price_wmcp` blieb unberuehrt bei `{"EUR":"34.95"}`. Dann der Rest ueber
`variations/batch` in Paketen zu 50.

**Ergebnis, vollstaendig nachgemessen:**

| | |
|---|---|
| Produkte geprueft | **42** |
| Variationen geprueft | **3 210** |
| CHF-Abweichungen | **0** |
| EUR-Abweichungen | **0** |
| Variationen ohne EUR-Festpreis | **0** |
| gerenderte Produktseiten | 34.95 / 59.99 / 69.99 — korrekt |

#### ⚠️ Es kommt wieder

**Solange PodOS die alten Werte fuehrt, schreibt der naechste Sync sie zurueck** —
heute waren es zwei. Das gehoert in die offene Anfrage an Shirt-King (Punkt 6): **ihre
CHF-Preise muessen auf 40 / 65 / 75.**

Ein Vorschlag, der unabhaengig davon hilft und keine Preise anruehrt: **Snippet 89
sollte einen unerwarteten CHF-Wert protokollieren, statt ihn stillschweigend zu
schlucken.** Dann wird aus dem unsichtbaren Abdriften ein sichtbares Signal. Noch
nicht gebaut.

**Und eine Messregel, die hier zum ersten Mal getragen hat:** die Zahl der Variationen
gegen die Notiz halten. Dass die sechs Produkte **exakt 542** ergeben, hat die
Erklaerung „die Angleichung war unvollstaendig" widerlegt und den Blick auf das
Zurueckschreiben gelenkt.

### Featured umgebaut: Reiter raus, vier Laender nebeneinander — 07.09.2026

**Die Messung, die den Ausschlag gab.** Auf der Frage „macht Andorra als vierter
Reiter ueberhaupt Sinn" wurde die Startseite durchgezaehlt:

| Abschnitt | Hoehe | Produktlinks | Preis sichtbar |
|---|---|---|---|
| Hero | 525 | 0 | – |
| Kachelreihe | 402 | 0 | – |
| Signature | **924** | **0** | **–** |
| Featured | 1019 | **3** | **ja** |
| Story | 640 | 0 | – |
| FAQ | 1043 | 0 | – |

**Die ganze Startseite hatte drei Produktlinks**, alle im Featured-Abschnitt, alle vom
aktiven Reiter. **Der Featured-Abschnitt begann bei 1 936 px — 2,4 Bildschirme weit
unten**, und davor gab es auf der Seite ueberhaupt keinen Preis.

**Achtung bei dieser Zahl:** 1 936 ist der Anfang des Abschnitts, **nicht** die Stelle,
an der ein Preis steht — der sitzt in den Karten unter den Bildern. Wer „ab wann sieht
man einen Preis" messen will, muss den Text messen, nicht den Abschnitt. Heute steht
der erste Preis bei **2 264 px**; ein Vergleichswert von vorher wurde nie erhoben.
Featured war also nicht die Dopplung, sondern die **einzige** Stelle mit Ware.

**Warum die Reiter weg mussten.** Ein Reiter-Element zeigt nur seinen aktiven Zustand;
die grosse Mehrheit klickt keinen Reiter an. Bei drei Reitern blieben zwei Drittel
unsichtbar. Ein vierter Reiter haette das Modul vollstaendiger gemacht, aber nicht
wirksamer — er haette nur den verborgenen Anteil erhoeht. **Mein „Fehlbefund" vom
selben Tag (es zeige nur Albanien) beschrieb genau das, was Besucher sehen.**

**Was jetzt steht:** vier Karten, je ein Stueck aus einem anderen Land.

| | |
|---|---|
| Albanien Hoodie | CHF 75.00 |
| Argentinien Sweater | CHF 65.00 |
| Afghanistan Shirt | CHF 40.00 |
| Andorra Hoodie | CHF 75.00 |

Damit stehen **drei Preisstufen nebeneinander** statt dreier Preise desselben Landes —
40 als Einstieg laesst 75 kleiner wirken. Alle vier Laender sind ohne Klick sichtbar,
Andorra ist als **Ware** dabei statt als weiteres Etikett.

**Die Falle steckte in den Preisen.** `ofFeatPrices()` holte die sichtbaren Preise ueber
`cat-prices?category=<land>` fuer **ein** Land, gesteuert von `OF_AKT_LAND`. Bei
gemischten Laendern haetten drei Karten den **festen EUR-Notbehelf** aus dem
`feat`-Objekt behalten (`€69,99 EUR`) und eine den CHF-Preis. Deshalb laedt die
Funktion jetzt ueber `OF_FEAT_LAENDER` **alle** vorkommenden Laender und mischt die
Ergebnisse; `apply()` ordnet ohnehin ueber den Produkt-Slug zu und vertraegt mehrere
Durchlaeufe. **Nachgemessen: 0 von 4 Karten zeigen den EUR-Notbehelf.**

**Zweite Falle, dieselbe wie bei `cgrid`:** der Reiter-Zuhoerer rief
`document.getElementById('tabs').addEventListener(...)` **ohne Pruefung** auf. Ein
blosses Entfernen des Markups haette die Startseite in einen JS-Fehler laufen lassen.
Der Zuhoerer ist mit entfernt worden.

**Geaendert in Snippet 11** (2 485 970 → **2 487 049**): Reiter-Markup raus,
`andorra:` in `feat` ergaenzt, `FEAT_MIX` eingefuehrt, `renderFeat` und `ofFeatPrices`
umgestellt, Reiter-Zuhoerer entfernt, `.fgrid` von drei auf **vier Spalten** (unter
1100 px zwei, unter 760 px eine).

**Keine Uebersetzung noetig:** Ueberschrift und Unterzeile bleiben unveraendert und
sind mit vier Laendern weiter richtig; die Produktnamen laufen ueber die bestehende
Tabelle.

**Nachgemessen, ausgeloggt:** vier Karten bei 1440 / 1000 / 390 px, Spalten 4 / 2 / 1,
Preise ueberall CHF 75 / 65 / 40 / 75, alle vier Bilder liefern 200, Konsole leer.

**Dabei aufgefallen:** der **Signature-Abschnitt war mit 924 px der zweitgroesste
Block der Seite und verkaufte nichts** — kein Preis, kein Produktlink, und **fuenf von
sieben Kacheln „Bald verfuegbar"**, direkt **vor** der einzigen Stelle mit Ware.
**Noch am selben Tag behoben** → „Signature eingedampft" weiter oben.

### Laenderreihe entfernt: jedes Land stand zweimal auf der Startseite — 07.09.2026

Die Wappenreihe `.countries` (1012–1284 px) zeigte **dieselben vier Laender** wie die
Kachelreihe darueber (525–927 px) und verlinkte **dieselben vier Seiten** — dazwischen
lagen 85 px Tagband. Die Kachelreihe ist die staerkere von beiden: Ware, Gesichter,
Namen. Die Wappenreihe zeigte nur Wappen.

**Was dabei verloren geht — bitte nicht uebersehen:** die fuenfte Kachel **„Bald
verfuegbar"**. Das war auf der Startseite der **einzige** Hinweis, dass weitere Laender
kommen. In die Kachelreihe passt sie nicht: dort stehen vier Kacheln in vier Spalten,
eine fuenfte erzeugt wieder eine Waise. **Das ist ein offener Punkt, kein erledigter.**

**Eine Falle steckte darin.** Das fuellende Skript rief
`document.getElementById('cgrid').innerHTML` **ohne Pruefung** auf. Ein blosses
Entfernen des Abschnitts haette die Startseite in einen JS-Fehler laufen lassen — und
zwar in dem Skriptblock, der auch Waehrung und Uebersetzung bedient. Steht jetzt als
`(document.getElementById('cgrid')||{}).innerHTML`.

**Und eine Fehlzaehlung, die fast in die Irre gefuehrt haette:** eine erste Suche
meldete den Kasten `id="cgrid"` **zweimal**. Tatsaechlich gibt es ihn **einmal** — die
Zeile enthaelt „cgrid" zweimal (`class="cgrid" id="cgrid"`), und die Suchschleife
zaehlte dieselbe Zeile doppelt. Haette ich das geglaubt, waere die Absicherung als
unnoetig durchgegangen. **Beim Zaehlen von Vorkommen immer pruefen, ob das Muster in
derselben Zeile mehrfach steht.** `/shop-by-country/` hat eine eigene Reihe unter der
Kennung `allc` und ist nicht betroffen.

**Nachgemessen, ausgeloggt:**

| | vorher | nachher |
|---|---|---|
| Nennungen je Land auf der Startseite | 2 | **1** |
| Links auf die vier Laenderseiten | 8 | **4** |
| Seitenhoehe | 5 405 px (6,6 Bildschirme) | **5 133 px (6,3)** |
| Fehler in der Konsole | – | **keine** |
| `/shop-by-country/` | 253 Eintraege | 253, unveraendert |
| Startseite Franzoesisch | – | Kacheln uebersetzt, keine Fehler |

Markup in `docs/sicherung/snippet11-laenderreihe-entfernt-07092026.html`, das CSS
(`.countries`, `.cgrid`, `.cbadge`) steht unangetastet und wird von
`/shop-by-country/` ohnehin gebraucht. Snippet 11 nachher **2 485 970 Zeichen**.

~~Beim Pruefen aufgefallen: `.featured` traegt die Ueberschrift „Ausgewaehlte
Laender", zeigt aber nur Albanien.~~ **Das war ein Messfehler** — ich hatte nur die
gerenderten Links gelesen. Es war ein Reiter-Umschalter, Albanien war der aktive
Reiter. Siehe „Featured umgebaut" oben.

### Lifestyle-Band entfernt: es warb fuer ein pausiertes Land — 07.09.2026

Der Band „Weltweit getragen" zeigte `onefam-lifestyle-hero-v2.webp` — ein Paar mit
**Brasilien-Druck**. `/brazil/` ist pausiert und leitet mit 302 um. Der Shop warb also
oberhalb der Signature-Kollektion mit einem Produkt, das man nicht kaufen kann.

**Ein Ersatzbild gibt es nicht.** In `onefam-assets` liegt genau **ein** weiteres
Lifestyle-Foto — die Albanerin vor dem Cafe (`hf_20260201_173000…`) — und das traegt
bereits den `.story`-Abschnitt. Die uebrigen **20 Dateien dort sind freigestellte
Produktkarten auf Schwarz**, keine Lifestyle-Aufnahmen. In der Mediathek findet sich
unter „lifestyle", „street", „couple", „paar" **nichts**: diese Bilder liegen wie das
alte Hero-Video von Hand unter `onefam-assets/` und tauchen in keiner Mediensuche auf.

**Dazu kam, dass der Band nichts Eigenes beitrug.** Gemessen auf der Startseite:

| | |
|---|---|
| seine Aussage | „finde das Land, das sich wie Zuhause anfuehlt" — sagt der Hero bereits |
| sein Knopf | `/shop-by-country/` — **dorthin zeigten sechs Links derselben Seite** |
| sein einziger eigener Beitrag | das Bild — und das war das Problem |

**Deshalb entfernt statt ersetzt.** Das Markup liegt vollstaendig in
`docs/sicherung/snippet11-worn-band-entfernt-07092026.html`, **das CSS `.worn` steht
unangetastet in Snippet 11** — Zurueckholen ist Einfuegen, mehr nicht. Bedingung
dafuer: vorher ein Lifestyle-Bild eines **lebenden** Landes hinterlegen, sonst ist der
Fehler zurueck.

**Nachgemessen, ausgeloggt:**

| | vorher | nachher |
|---|---|---|
| Seitenhoehe | 6 065 px (7,4 Bildschirme) | **5 405 px (6,6)** |
| Brasilien-Bild auf der Seite | 1× | **0×** |
| Links auf `/shop-by-country/` | 6 | **5** |
| Luecke, wo der Band stand | – | **0 px**, Laenderreihe stoesst direkt an Signature |
| Hero und Kachelreihe | 525 / 525 | unveraendert |

Konsole leer. Snippet 11 nachher **2 485 423 Zeichen**.

**Zur Kommentar-Falle von heute Vormittag:** der eingesetzte Ersatzkommentar wurde
diesmal vor dem Speichern geprueft — Anfaenge und Enden im ganzen Snippet bleiben bei
**20/20**. Die erste Pruefung schlug faelschlich an, weil das Fenster bis in den
naechsten Abschnitt reichte; zu zaehlen ist der eingefuegte Kommentar selbst, nicht
seine Umgebung.

### Die zwei toten Adressen gab es nicht — dafuer eine echte — 07.09.2026

In dieser Datei stand: „`/white-logo/` und `/antigua-and-barbuda/` antworten 404 statt
umzuleiten." **Beides waren falsch notierte Slugs**, keine kaputten Seiten.

**Antigua & Barbuda.** Der Router fuehrt `antigua-barbuda`, ohne „and":

```
if ( in_array($key, ['antigua-barbuda', 'onefam-antigua-barbuda.html'], true) ) { … }
```

| Adresse | Antwort |
|---|---|
| `/antigua-barbuda/` | **302** → `/shop-by-country/` |
| `/onefam-antigua-barbuda.html` | **301** → `/antigua-barbuda/` |
| `/antigua-and-barbuda/` | 404 — **ein Slug, den es nie gab** |

**Damit sind es sieben pausierte Laender, nicht sechs.** Die Liste in Snippet 99
lautet: `anguilla, antigua-barbuda, bosnia, brazil, brunei, mexico, peru`.

**White Logo.** Auch `/white-logo/` ist nicht der Slug — die Seite im Router traegt
`data-of-cat="onefam-white-logo"`. Geroutet ist **keine** der beiden Schreibweisen,
und **die Produkte gibt es ebenfalls nicht** (`/produkt/onefam-white-logo-hoodie/` →
404). Die Kollektion ist bewusst „Bald verfuegbar"; die Kachel auf der Startseite
zeigt korrekt auf `/shop-by-country/#sig-logo-white`.

**Fuer Besucher war nie etwas kaputt:** keine der beiden Adressen ist verlinkt — nicht
auf der Startseite, nicht auf `/shop-by-country/`, nicht auf den Laenderseiten — und
keine steht in der Sitemap. Erreichbar nur durch Eintippen.

#### Der echte Fund: `/bosnia-and-herzegovina/` lief auf 404

Die Laenderliste im Router fuehrt den Slug **`bosnia-and-herzegovina`**, die Umleitung
in Snippet 99 kannte aber nur **`bosnia`**. `/bosnia/` leitete korrekt um,
`/bosnia-and-herzegovina/` lief auf 404. **Bosnien ist die einzige der sieben, bei der
Liste und Route auseinanderfielen.**

Heute schadete das nichts, weil der Listeneintrag kein `u` traegt und nichts dorthin
verlinkt. **Aber an dem Tag, an dem Bosnien live geht, baut alles, was Adressen aus
dieser Liste erzeugt, einen 404** — genau der Fall aus Regel 10 in CLAUDE.md.

**Behoben in Snippet 99** (1 229 → 1 569 Zeichen): die zweite Schreibweise steht jetzt
mit in der Liste, samt Begruendung als Kommentar. Bewusst *ergaenzt* statt den
Listeneintrag zu aendern, damit beide Schreibweisen weiter funktionieren.

**Nachgemessen, ausgeloggt:**

| | vorher | nachher |
|---|---|---|
| `/bosnia-and-herzegovina/` | **404** | **302** → `/shop-by-country/` |
| die uebrigen sechs pausierten | 302 | 302 (unveraendert) |
| die vier aktiven Laender | 200 | 200 (unveraendert) |
| `/australia/`, `/austria/`, `/algeria/` | 404 | 404 (unveraendert) |

**Regel daraus:** wenn eine Liste Slugs fuehrt und eine Route sie einloest, gehoeren
beide gegeneinander geprueft — nicht nur die Route allein. Die 242 uebrigen Laender
der Liste antworten korrekt mit 404, geprueft in Stichproben.

### Knopfkontrast behoben: 3,56 auf 4,95 — 07.09.2026

**Der Befund.** Alle Verlaufsknoepfe trugen dunklen Text `#0A0A0A` auf dem vollen
Markenverlauf. Gegen die einzelnen Stufen gemessen:

| Stufe | Farbe | Kontrast |
|---|---|---|
| 0 % | `#FAD649` Gelb | 13,93 ✓ |
| 28 % | `#EF8031` Orange | 7,36 ✓ |
| 55 % | `#EB356A` Pink | 4,95 ✓ |
| 78 % | `#C131BF` Magenta | **4,20 ✗** |
| 100 % | `#6B46F1` Violett | **3,56 ✗** |

Mindestwert ist 4,5:1. Das **letzte Drittel** jedes Knopfes war nicht normgerecht —
und das ist die Flaeche, auf der gekauft wird.

**Warum nicht einfach weisse Schrift.** Weiss gegen Violett waere 5,57 ✓, gegen Gelb
aber **1,6** — komplett unlesbar. **Ein Verlauf ueber diese ganze Bandbreite kann gar
keine Schrift tragen**, weder helle noch dunkle. Das ist der Kern des Problems und
der Grund, warum es keine Loesung ueber die Textfarbe gibt.

**Was gemacht wurde.** Eine **zweite** Variable nur fuer Knopfflaechen:

```
--of-grad:     linear-gradient(135deg,#FAD649 0%,#EF8031 28%,#EB356A 55%,#C131BF 78%,#6B46F1 100%)
--of-grad-cta: linear-gradient(135deg,#FAD649 0%,#EF8031 42%,#EB356A 100%)
```

Die helle Haelfte derselben Rampe, schlechtester Wert **4,95:1**. **Der Markenverlauf
`--of-grad` bleibt unangetastet** und gilt weiter fuer Gesichtsmarke und Pool-Zahl —
die Regel aus CLAUDE.md, dass es fuer den Verlauf eine einzige Quelle gibt, ist damit
nicht gebrochen, sondern um einen zweiten benannten Zweck ergaenzt.

**Das ist eine Marken-Entscheidung und in einer Zeile umkehrbar:** wer den vollen
Verlauf auf Knoepfen zurueckwill, setzt `--of-grad-cta` auf denselben Wert wie
`--of-grad` — und nimmt den Kontrastfehler wieder in Kauf.

**Geaendert in zwei Snippets:**

| Snippet | was | Stellen |
|---|---|---|
| **13** (WooCommerce Reskin) | Variable + Knopfregel | 1 + 1 |
| **11** (Router) | Variable + Knopfregel | 25 + 25 |
| **11** | `.waitform button` (Warteliste, Verlauf fest verdrahtet) | 1 |

**Der Wartelisten-Knopf war der versteckte vierte.** Er nutzt die Variable nicht,
sondern hatte den Verlauf ausgeschrieben — gefunden nur, weil die Zaehlung nicht
aufging: 26 Fundstellen von `#FAD649`, aber nur 25 Variablendefinitionen. **Wer
Farben im Shop aendert, sollte immer die Differenz zwischen Definitionen und
Vorkommen pruefen** — genau in dieser Luecke sitzen die fest verdrahteten Stellen.

**Nachgemessen, ausgeloggt, an allen vier Knopfarten:**

| Knopf | Seite | vorher | nachher |
|---|---|---|---|
| „Laender entdecken" | Startseite (Hero) | 3,56 | **4,95** |
| „Alle Laender ansehen" | Startseite (Lifestyle-Band) | 3,56 | **4,95** |
| „In den Warenkorb" | Produktseite | 3,56 | **4,95** |
| „Benachrichtige mich" | `/shop-by-country/` | 3,56 | **4,95** |

Snippet 11 nachher **2 485 087 Zeichen**, Snippet 13 **13 095**.

### Alte Hero-Dateien geprueft: 7828 und 7829 sind unbenutzt — 07.09.2026

Nach dem Hero-Umbau blieb offen, ob die abgeloesten Dateien noch irgendwo haengen.
An vier Stellen gesucht, nach `onefam-hero-2026.mp4`, `onefam-hero-poster.webp` und
dem noch aelteren `88fbdf03…`:

| geprueft | Umfang | Treffer 7828/7829 |
|---|---|---|
| Anhang-Zuordnung der Dateien | beide | **keine** (`post: null`) |
| Code-Snippets | **alle 95** | **keine** |
| Beitraege, Seiten, Produkte (veroeffentlicht) | 25 + 1 + 18 | **keine** |
| ausgelieferte Seiten, ausgeloggt | **90 Adressen** | **keine** |

**Ergebnis: 7828 (`onefam-hero-poster.webp`) und 7829 (`onefam-hero-2026.mp4`) waren
unbenutzt.** Sie haben genau einen Tag gelebt — angelegt am 06.09., abgeloest am 07.09.
**Am 07.09.2026 vom Inhaber geloescht**; danach nachgemessen: beide Kennungen liefern
404 ueber die REST-Schnittstelle und beide Dateien 404 am Server. Startseite in
Deutsch und Franzoesisch sowie `/albania/` unveraendert, Hero-Video spielt
(`readyState 4`, 560x560, kein Fehler), **kein einziger fehlgeschlagener Abruf und
kein kaputtes Bild**, Konsole leer.

**Das aeltere 6-MB-Video `88fbdf03…` ist etwas anderes und darf nicht mit weg** — es
ist unangetastet (07.09.2026 geprueft: **200, 6 261 774 B**). Achtung bei der Suche
danach: es liegt **nicht in der Mediathek**, sondern von Hand unter
`/wp-content/uploads/onefam-assets/`. Deshalb findet es die Medien-Suche ueber REST
nicht — die richtige Adresse steht im Markup von Snippet 103. Es
steht in **sechs inaktiven Snippets**: 9 (Home 1:1), 10 (Router alle Seiten), 16
(Asset-Migration), 88 und 98 (Router-Duplikate) sowie **103 (die Sicherung vom
06.09.)**. Wer 103 je zuruecksetzt, braucht diese Datei.

**Was die Pruefung nicht abdeckt:** Entwuerfe und private Inhalte (ohne REST-Nonce
nicht lesbar), Theme-Dateien, Divi-Theme-Optionen und Widget-Inhalte. Fuer die Frage
„liegt es auf der Live-Seite" ist das ohne Belang, fuer ein Loeschen sollte man es
wissen.

**Die Snippets 88, 98 und 103 antworten ueber REST mit leerem Rumpf** — dieselbe
2,4-MB-Grenze wie bei Snippet 11. Sie waren nur ueber `CODE_SNIPPETS_EDIT.snippet.code`
auf der jeweiligen Bearbeitungsseite lesbar. Wer kuenftig „alle Snippets" durchsucht,
muss diese drei plus die 11 gesondert holen, sonst hat er vier stille Luecken.

### Kachelreihe auf vier Spalten — 07.09.2026

Bei drei Spalten und vier Laendern stand die vierte Kachel allein in einer zweiten
Reihe. Jetzt:

| Fenster | Spalten | Kachel | Waise |
|---|---|---|---|
| 1440 px | **4** | 317 × 364 | nein |
| 1200 px | 4 | 273 × 314 | nein |
| 1024 px | **2** | 472 × 542 | nein |
| 900 px | 2 | 410 × 471 | nein |
| 390 px | 2 | 162 × 186 | nein |

**Warum unter 1100 px zwei und nicht drei.** Mit genau vier Kacheln geht eine Reihe
ohne Waise nur bei **4, 2 oder 1** Spalte auf. Drei Spalten braechten die Waise
zurueck; vier Spalten waeren bei 900 px nur noch gut 200 px breit, dann werden die
Gesichter zu klein. Deshalb: ueber 1100 px vier, darunter zwei.

**Wer ein fuenftes Land aufschaltet, muss hier neu rechnen** — bei fuenf Kacheln
faengt die Waise von vorne an. Der Hinweis steht auch als Kommentar im CSS.

Am Desktop steht die Reihe damit **in einer Zeile ab 541 px**, Unterkante 905 px bei
820 px Fensterhoehe — die Kacheln reichen also weiter ueber die Falz hinaus und laden
zum Weiterscrollen ein. Seitenhoehe 6 610 → **6 065 px**.

Snippet 11 nachher **2 473 611 Zeichen**.

### Kachelreihe gemischt: Mann und Hoodie rein — 07.09.2026

**Vorher vier Mal dasselbe:** Frau, schwarzes Shirt, frontal. Jetzt Frau/Mann im
Wechsel und drei Hoodies.

| Kachel | vorher | nachher |
|---|---|---|
| Albanien | Frau, Shirt schwarz | **Frau, Shirt weiss** (`OneFam_Albanien_Shirt_White_Frau_frontal_4k`) |
| Argentinien | Frau, Shirt | **Mann, Hoodie schwarz** (`OneFam_Argentinien_Hoodie_schwarz_Mann_frontal_4k`) |
| Afghanistan | Frau, Shirt schwarz | **Frau, Hoodie schwarz** (`OneFam_Afghanistan_Hoodie_schwarz_Frau_frontal_v3_4k`) |
| Andorra | Frau, Shirt schwarz | **Mann, Hoodie schwarz** (`OneFam_Andorra_Hoodie_schwarz_Mann_frontal_4k-1`) |

**Der eigentliche Grund ist nicht Abwechslung, sondern Lesbarkeit.** Beim Ansehen der
Kandidaten fiel auf: **der Hoodie traegt einen grossen Brustdruck, Shirt und Sweater
einen kleinen.** Auf einer Kachel von 427 px ist der kleine Druck auf schwarzem Stoff
kaum zu erkennen — die alte Reihe zeigte vier schwarze Oberteile, aber praktisch kein
Motiv. Am schwaechsten war `Albanien_Sweater_schwarz_Frau`: rot/schwarz auf Schwarz,
so gut wie unsichtbar.

**Albanien bleibt das Shirt, aber in Weiss** — damit ist das Einstiegsprodukt (40 CHF)
weiter in der Reihe, der Stoff wechselt, und rot/schwarz liest sich auf Weiss.
**Afghanistan darf nicht auf Weiss**: dessen Motiv hat weisse Teile und wuerde
verschwinden — die Regel aus CLAUDE.md, hier praktisch geworden.

Vier verschiedene Gesichter, Geschlechter wechseln sich ab (F, M, F, M) — am Desktop
in der Dreierreihe F, M, F, am Handy zeilenweise.

**Geprueft:** alle vier Bilder liefern 200 (25–34 kB), alle vier Laenderseiten liefern
200. Snippet 11 nachher **2 472 951 Zeichen**.

**Falle, in die ich gelaufen bin und die wiederkommen kann:** beim Ergaenzen des
Kommentars ueber der Kachelreihe kam ein zweites `-->` in die Mitte des bestehenden
Kommentars. Der Kommentar brach dort auf, und der Rest stand als **sichtbarer Text auf
der Startseite**. Aufgefallen ist es nur im Bildschirmfoto — in den Kennzahlen nicht.
**Wer einen HTML-Kommentar erweitert: zaehlen, wie viele `-->` danach im Block stehen.
Es darf genau eines sein.**

### Hero umgebaut: Marke aus dem Weg, Ware in den ersten Bildschirm — 07.09.2026

**Der Befund, den die Zahlen vom 06.09. nicht hergaben.** Die Ueberschrift stand *im
Gesicht der Marke*. Ursache gemessen: das Hero-Video war ein 16:9-Rahmen, in dem die
Marke nur **x 37,1–61,7 %** und **y 23,0–76,3 %** einnimmt — ueber alle 17,5 Sekunden
unveraendert, sie bewegt sich nicht, nur die Farbe wechselt. `object-fit:cover`
skaliert so einen Rahmen auf die Breite; die Marke wird dadurch riesig, und mittig
gesetzter Text landet zwangslaeufig darin. **Das war kein Textproblem, sondern ein
Zuschnitt-Problem** — die Verkleinerung der Ueberschrift am 06.09. hat es gelindert,
nicht behoben.

**Neue Dateien.** Video mit ffmpeg auf die Marke zugeschnitten (`crop=820:820:538:126`
aus dem Original), dann auf 560×560 skaliert, CRF 30:

| | vorher | nachher |
|---|---|---|
| Video | `onefam-hero-2026.mp4`, 1920×1080, **217 388 B** | `hero-mark.mp4` (**Mediathek 7830**), 560×560, **109 513 B** |
| Vorschaubild | `onefam-hero-poster.webp` (7828), 1280×720, 10 468 B | `hero-mark-poster.webp` (**7831**), 560×560, **9 900 B** |
| Summe | 227 856 B | **119 413 B (−48 %)** |

Das Vorschaubild wurde als PNG hochgeladen und von **Snippet 35 automatisch nach WebP
gewandelt** (78 268 → 9 900 B). **Die alten Dateien 7828/7829 liegen weiter in der
Mediathek** — nicht geloescht, weil unklar ist, ob sie anderswo verwendet werden.

**Geaendert in Snippet 11** (dem Router; die Startseiten-CSS steht dort im selben
Snippet), drei Eingriffe:

1. **Hero-CSS neu.** `height:calc(100vh - 122px)` → `clamp(430px,64vh,580px)`.
   `.hero .in` ist jetzt eine zentrierte Spalte mit `gap`; das Video sitzt in
   `.hero .markbox` (Quadrat, `clamp(160px,25vh,225px)`) **im Textfluss** ueber der
   Ueberschrift. Hintergrund `#2c2620` → `#000`, weil das Video schwarz ist
   (Randfarbe gemessen: `rgb(1,1,1)`).
2. **`<div class="ov"></div>` entfernt** — der Verlaufsschleier war auf Schwarz
   wirkungslos.
3. **`<!-- CATEGORY COLLAGE -->` direkt hinter den Hero gezogen.** Reihenfolge danach:
   Hero → Kacheln → Tagband → Laenderreihe → „Weltweit getragen" → Signature.
   **Achtung, das galt nur wenige Stunden:** noch am 07.09.2026 sind „Weltweit
   getragen" und die Laenderreihe entfallen. Die heutige Reihenfolge steht unter
   „Wo die Startseite jetzt steht".

**Warum die Kacheln und nicht das Lifestyle-Bild.** Beides wurde gebaut und
angesehen. Das Lifestyle-Band waere die naheliegende Wahl gewesen — es heisst sogar
`onefam-lifestyle-hero-v2.webp`. Dagegen sprach dreierlei, alles im Bild sichtbar:
der Kopf des Mannes wird oben abgeschnitten, die Ueberschrift „Weltweit getragen"
liegt genau auf den Kleidungsstuecken, und der Knopf rutscht unter die Falz. Dazu
der harte Grund: **der Druck ist Brasilien, und `/brazil/` antwortet mit 302** — der
erste Eindruck waere ein Produkt, das es nicht zu kaufen gibt. Die Kacheln zeigen
vier Laender, vier lesbare Drucke auf schwarzem Stoff, und jede Kachel ist ein
lebender Link.

**Nachgemessen, ausgeloggt, ohne Cache-Umgehung** (Referenzfenster 1440 × 685 wie bei
den fuenf Referenzshops, Handy 390 × 844):

| | vorher | nachher |
|---|---|---|
| Hero-Hoehe 1440×685 | 563 px | **438 px** |
| Hero-Hoehe 390×844 | 722 px (85 % des Bildschirms) | **540 px (64 %)** |
| erstes Kleidungsstueck, Desktop | 920 px = 1,34 Bildschirme | **438 px = 0,64** |
| erstes Kleidungsstueck, Handy | 1519 px = 1,80 Bildschirme | **540 px = 0,64** |
| davon ueber der Falz sichtbar | 0 px | **247 px** (Desktop) |
| Seitenhoehe | 6 787 px | 6 610 px |

**In allen vier Sprachen geprueft**, 1440 × 685 und 390 × 844: Ueberschrift ueberall
**drei Zeilen, 32 px am Desktop, 24 px am Handy, kein Ueberlauf**. Laengster Text ist
weiter der franzoesische („Pour celles et ceux qui appartiennent à plus d'un
endroit"). Laenderseite (`/albania/`) unveraendert, keine Fehler in der Konsole.

**Snippet 11 vorher 2 470 661 Zeichen, nachher 2 472 428** — nach dem Neuladen
nachgeprueft, Wert stimmt. Der REST-Aufruf antwortete wie erwartet mit **200 und
leerem Rumpf**; das sagt weiterhin nichts aus, die Pruefung war das Nachladen.

**Sicherung der geaenderten Stellen:** `docs/sicherung/snippet11-hero-css-vor-07092026.css`
und `docs/sicherung/snippet11-hero-markup-vor-07092026.html`. Vollsicherung des
Routers vom 06.09. liegt weiter als **Snippet 103**.

**Nebenbefund, der eine alte Notiz korrigiert:** die 2,4 MB von Snippet 11 kommen
nicht von der Startseite. Der Dark-Theme-Block (`/* hero */ .hero h1{color:#EDE7D6…`)
steht **25 Mal** im Snippet — einmal je Router-Seite. Die eigentliche Startseiten-CSS
und das Startseiten-Markup gibt es **je genau einmal**.


### Shop-Design unter der Lupe — 06.09.2026

#### Hero: Vorschaubild gesetzt, Video von 6,0 MB auf 0,21 MB — 06.09.2026

**Das Problem, in drei Teilen:**

1. Kein `poster` — bis das Video Daten hatte, zeigte der Hero nur die
   Hintergrundfarbe `#2C2620`. Wer Autoplay aus hat (iOS-Stromsparmodus,
   Datensparmodus), sah **nie** ein Bild.
2. Das Video wog **6,0 MB** (1920×1080, 22 s, 2,27 Mbit/s).
3. Es beginnt und endet mit einer **Schwarzblende** — bei jedem Schleifendurchlauf
   blitzte der Hero also schwarz.

**Was gemacht wurde.** Das Video zeigt die Gesichtsmarke in wechselnden Farben auf
Schwarz — gemessen ueber die ganze Laufzeit liegt die mittlere Helligkeit zwischen
**0 und 6,8 von 255**, es ist also von Haus aus sehr dunkel.

- **Schnitt auf 2,0–19,5 s.** Die Farben an diesen beiden Punkten sind fast identisch
  (rgb(45,27,23) gegen rgb(46,29,24)), der Schleifensprung faellt daher nicht auf —
  und die Schwarzblenden sind weg.
- **Neu kodiert:** gleiche Aufloesung 1920×1080, CRF 30. **6,0 MB → 0,21 MB, 97 %
  kleiner**, Qualitaet nachgemessen mit SSIM **0,993** (visuell kein Unterschied).
- **Vorschaubild** aus Sekunde 9 (helles cremefarbenes Logo), 1280 px breit. Beim
  Hochladen hat Snippet 35 es automatisch in WebP gewandelt: **10,2 kB**.
- Im Router: `poster="…"` und `preload="metadata"` ergaenzt, Quelle getauscht.

| | vorher | nachher |
|---|---|---|
| Video | 6,0 MB | **0,21 MB** |
| Vorschaubild | – | **0,010 MB** |
| Summe | 6,0 MB | **0,22 MB (96 % weniger)** |

**Neue Dateien:** `onefam-hero-poster.webp` (ID 7828),
`onefam-hero-2026.mp4` (ID 7829), beide unter `/wp-content/uploads/2026/09/`.
**Das alte Video liegt noch in der Mediathek** — nicht geloescht, weil unklar ist, ob
es anderswo verwendet wird.

**Geprueft:** `poster` und neue Quelle auf allen vier Startseiten im HTML; im Browser
zeigt der Hero jetzt das Vorschaubild, auch wenn das Video nicht laedt (`readyState 0`)
— genau der Fall, den Besucher ohne Autoplay sehen.

**Ueberschrift von 64 px auf 32 px — 06.09.2026, Entscheid des Inhabers.**
Die Regel steht **einmal** in Snippet 11:
`.hero h1{...font-size:clamp(30px,5vw,64px)...}` → `clamp(24px,2.6vw,32px)`.

| Fenster | vorher | nachher |
|---|---|---|
| 375 px | 30 px | 24 px |
| 768 px | 38 px | 24 px |
| 1024 px | 51 px | 27 px |
| ab 1230 px | 64 px | **32 px** |

`max-width:17ch` blieb unveraendert — die Zeilenlaenge haengt an der Schriftgroesse,
der Umbruch bleibt daher bei **drei Zeilen**, nur alles wird kleiner.

**Geprueft in allen vier Sprachen, bei 1440 px und 390 px Fensterbreite:** ueberall
drei Zeilen, **kein Ueberlauf**, 32 px am Desktop, 24 px am Handy. Der laengste Text
ist der franzoesische („Pour celles et ceux qui appartiennent à plus d'un endroit") —
auch dort drei Zeilen. Die Gesichtsmarke im Hintergrund ist jetzt sichtbar, statt vom
Text verdeckt zu werden.

**Offen bleibt der inhaltliche Punkt:** der Hero zeigt die Marke, kein Kleidungsstueck.
Alle fuenf Referenzshops zeigen an dieser Stelle Ware oder Menschen
(→ `REFERENZ-shopdesign.md`).


#### Referenzshops vermessen — 06.09.2026 → `REFERENZ-shopdesign.md`

Fuenf Shops mit demselben Skript und demselben Fenster (1440 × 685) vermessen, danach
OneFam mit genau demselben: **Colorful Standard, Asket, Everlane, Aimé Leon Dore,
Carhartt WIP**. Kein fremder Code uebernommen — nur Masse und Verhaeltnisse.

**Zwei Werte trennen OneFam von allen fuenf:**

| | Referenzen | OneFam |
|---|---|---|
| Ueberschrift der Startseite | 13,5 – 32 px | **64 px** |
| erstes Bild ab | 0 – 279 px (4 von 5 unter 106 px) | **Video ohne Vorschaubild** |

Seitenhoehe ist **kein** Kriterium: die Referenzen reichen von 2,1 bis 10,4
Bildschirmen, OneFam liegt mit 9,8 mittendrin. Auch die **Produktseite ist in
Ordnung** — 9 Bilder im Format 4:5 gegen 10 Bilder im Format 4:5 bei Colorful
Standard, H1 30 gegen 22 px.

#### ⚠️ Korrektur: der Hero hat sehr wohl ein Bild — ein Video ohne `poster`

Weiter unten in dieser Datei steht „Hero der Startseite: 597 px hoch, Hintergrund
`#2C2620`, **kein Bild**". **Das ist falsch.** Der Hero enthaelt ein
`<video autoplay muted loop playsinline>`:

| | |
|---|---|
| Datei | `88fbdf03…HD-1080p-2.5Mbps-88218841.mp4` |
| Groesse | **6,0 MB** |
| `poster` | **fehlt** — im ganzen HTML kein einziges `poster=` |

Ohne Vorschaubild zeigt der Hero bis zum Laden nur die Hintergrundfarbe, darueber die
64-px-Ueberschrift. Bei 6 MB dauert das mobil mehrere Sekunden — und wer Autoplay aus
hat (iOS-Stromsparmodus, Datensparmodus), sieht **nie** ein Bild. Die erste Messung
hat das Video uebersehen, weil sie nur `background-image` und `<img>` geprueft hat.

**Naechste Schritte in der Reihenfolge ihrer Wirkung:** `poster` setzen (kleinster
Eingriff, groesste Wirkung), Ueberschrift verkleinern, Video verkleinern. Produktseite,
Bildformat und Seitenlaenge **nicht** anfassen.


#### Fusszeile der Shop-Seiten war fest deutsch — behoben 06.09.2026

**Befund:** Kopf- und Fusszeile der WooCommerce-Seiten kommen aus Snippet 26 und
liegen dort als base64-Bloecke mit **fest deutschen Texten**. Auf den Router-Seiten
uebersetzt eine Tabelle im Browser; auf den Shop-Seiten gibt es die nicht — auf
`/de/produkt/albania-hoodie/` mit Cookie `ofl=fr`, `es` oder `en` blieb die Fusszeile
jedes Mal deutsch. Ein Franzose las dort „Hauptmenue / Schnelllinks / Rueckgabe / AGB".

**Behoben** mit einer neuen Funktion `of_shell_uebersetzen()` in Snippet 26: sie
uebersetzt den Fusszeilen-Block per `strtr` in die Sprache aus `of_visitor_lang()`.
Deutsch ist die Vorlage und bleibt unberuehrt. **Die Wortwahl ist absichtlich aus der
Uebersetzungstabelle in Snippet 11 uebernommen**, damit Router- und Shop-Seiten
dieselben Begriffe benutzen — wer sie an einer Stelle aendert, muss die andere
mitziehen.

Geprueft ueber die vier Sprachadressen: *Hauptmenue · Menu principal · Menú principal ·
Main Menu*, samt allen Links (Confidentialité / Remboursements / Livraison /
Conditions générales usw.).

**Am selben Tag nachgezogen: Kopfzeile und mobiles Menue.** `of_shell_uebersetzen()`
laeuft jetzt ueber **vier** base64-Bloecke statt einem — Kopfzeile (0), Fusszeile (1),
mobiles Menue (2) und den Icon-Block (5). Die Wortliste wurde um `Suche`, `Konto`,
`Warenkorb` und `Menu` erweitert; diese vier standen **nicht** in der Tabelle von
Snippet 11, weil sie dort nur als `aria-label` vorkommen — die Uebersetzungen sind
also neu gesetzt (Search/Account/Cart, Recherche/Compte/Panier, Buscar/Cuenta/Carrito).

Zwei Dinge, auf die dabei zu achten war: die Menuelisten im JS-Block stehen in
`'...'`-Zeichenketten (`[['/','Startseite'],...]`), eine Uebersetzung mit Apostroph
wuerde sie zerbrechen — keine der eingetragenen hat einen. Und vor der Ersetzung
wurde geprueft, dass `Suche`, `Konto`, `Warenkorb` und `Menu` in den JS-Bloecken
**nirgends als Bezeichner** vorkommen, sondern nur als Text.

Geprueft:

| Adresse | Kopfzeile (`aria-label`) | mobiles Menue, erster Eintrag |
|---|---|---|
| `/de/produkt/…` | Konto · Menu · Suche · Warenkorb | Startseite |
| `/fr/produkt/…` | Compte · Menu · Panier · Recherche | Accueil |
| `/es/produkt/…` | Buscar · Carrito · Cuenta · Menú | Inicio |
| `/produkt/…` (en) | Account · Cart · Menu · Search | Home |

Acht Seitentypen danach: alle 200, unveraenderte Groesse.

**Auch die Router-Kopfzeile nachgezogen — 06.09.2026.** Dort waren die `aria-label`
ebenfalls fest deutsch (`Land suchen`, `Mein Konto`, `Warenkorb`, `Menu`, je 25×), in
allen vier Sprachen. Betrifft nur Screenreader, ist also unsichtbar, war aber
derselbe Fehler.

**Gelöst ueber den vorhandenen Mechanismus statt mit einem zweiten.** Snippet 11
uebersetzt im Browser Textknoten (`tx`) und `placeholder` (`ph`) gegen die Tabelle
`OF_I18N` — fuer Attribute wie `aria-label` gab es nichts. Neu:

1. Die vier Labels im HTML auf **englische Schluessel** umgestellt
   (`Search countries`, `My account`, `Cart`, `Menu`) — so wie jeder andere Text im
   Router auch, damit die Tabelle greift. 75 Ersetzungen.
2. Vier Eintraege in `OF_I18N` ergaenzt.
3. Eine Funktion `al(l)` nach dem Vorbild von `ph(l)` eingesetzt (25×) und in
   `apply()` aufgerufen: `tx(l);ph(l);al(l);links(l);`. Sie merkt sich den
   Ausgangswert in `data-al`, damit ein Sprachwechsel ohne Neuladen nicht auf einem
   bereits uebersetzten Wert aufsetzt — genau wie `ph()` es mit `data-ph` macht.

Gemessen im Browser (die Uebersetzung passiert dort, im Quelltext steht Englisch):

| Adresse | aria-label |
|---|---|
| `/de/albania/` | Land suchen · Mein Konto · Menü · Warenkorb |
| `/fr/albania/` | Rechercher un pays · Mon compte · Menu · Panier |
| `/es/albania/` | Buscar país · Mi cuenta · Menú · Carrito |
| `?lang=en` | Search countries · My account · Menu · Cart |

40 Router-Seiten geprueft: alle 200, alle mit englischem Schluessel im Quelltext,
kein deutscher Rest, `al()` ueberall vorhanden.

#### Cookie-Banner: Sprache hinkte hinterher — behoben 06.09.2026

Mit `?lang=en` stand die Ueberschrift des Banners noch auf „Respetamos tu privacidad",
mit `?lang=fr` auf „We respect your privacy" — jeweils die Sprache des **vorherigen**
Aufrufs.

**Ursache:** Snippet 37 liefert das Banner als base64-kodiertes Skript ueber
`/wp-json/onefam/v1/consent`. Darin stand:

```js
var L=(function(){ var m=document.cookie.match(/(?:^|; )ofl=([a-z]{2})/); if(m) return m[1];
                   return (document.documentElement.lang||"en").slice(0,2); })();
```

Das **Cookie zuerst** — waehrend `cur()` in Snippet 11 die Adresse (`?lang=`) zuerst
liest. Bei einem Sprachwechsel steht im Cookie noch die alte Sprache, weil `apply()`
sie erst danach schreibt. Reihenfolge auf `?lang=` → Cookie → `documentElement.lang`
angeglichen, mit Pruefung gegen die vier erlaubten Sprachen.

**Nachgemessen, alle vier Sprachen:**

| | Ueberschrift | Knopf |
|---|---|---|
| `?lang=de` | Wir respektieren deine Privatsphäre | Alle akzeptieren |
| `?lang=en` | We respect your privacy | – |
| `?lang=fr` | Nous respectons votre vie privée | – |
| `?lang=es` | Respetamos tu privacidad | Aceptar todo |

⚠️ **Die Falle dabei: `/wp-json/onefam/v1/consent` wird mit
`cache-control: public, max-age=86400` ausgeliefert.** Nach dem Schreiben zeigte der
Testbrowser weiter die alte Fassung — erst ein erzwungener Neuabruf
(`fetch(..., {cache:'reload'})`) brachte die neue. **Wer das Banner-Skript aendert,
muss damit rechnen, dass wiederkehrende Besucher bis zu 24 Stunden die alte Fassung
sehen.** Eine Versionsnummer in der Adresse (`?v=…`) waere hier die saubere Loesung —
noch nicht gebaut.

**Neubeschriftung bei Sprachwechsel: eingebaut, gemessen, wieder zurueckgebaut.**

Eingebaut war eine Neubelegung von `L`, `t`, `PRIV` und `IMP` bei einer Aenderung von
`documentElement.lang`, ausgeloest ueber einen `MutationObserver`.

⚠️ **Beim Nachmessen zeigte sich, dass es den Fall nicht gibt.** Der Sprachumschalter
wechselt die **Adresse**: Snippet 53 („OneFam Sprachumschalter wechselt die Adresse")
ruft `location.assign(ziel(l))`. Die Seite laedt neu, das Banner wird ohnehin in der
neuen Sprache aufgebaut. Nachgemessen: nach `OF_setLang('fr')` zaehlt ein Beobachter
**genau eine** Aenderung am `lang`-Attribut, danach steht es wieder auf `de` — die
Navigation uebernimmt. Ein dauerhafter Sprachwechsel ohne Neuladen existiert im Shop
nicht.

Der urspruengliche Befund („Banner hinkt eine Sprache hinterher") stammte aus
`?lang=`-Aufrufen, die zum Testen selbst gebaut worden waren. **Die
Reihenfolge-Korrektur oben bleibt richtig und wirksam** — `links()` in Snippet 11
haengt `?lang=` an interne Verweise, solche Adressen kommen real vor.

**Am 06.09.2026 auf Entscheid des Inhabers wieder zurueckgebaut.** Ungenutzter Code in
einem Einwilligungselement ist Risiko ohne Nutzen. Der Rueckbau wurde als exakte
Umkehrung der vier Einzelaenderungen gemacht, nicht als Block geschnitten; das
Consent-Skript ist danach wieder **10'284 Zeichen** lang — Zeichen fuer Zeichen der
Stand vor dem Einbau. Keine Reste von `ofSprache`, `ofAnsicht`, `ofNeuBeschriften`
oder `MutationObserver`, Syntax geprueft, `?lang=`-Korrektur erhalten.

**Funktionstest des Banners nach dem Rueckbau:** oeffnet auf `/de/albania/` mit
„Wir respektieren deine Privatsphäre", auf `/albania/?lang=fr` mit „Nous respectons
votre vie privée"; ein Klick auf „Nur notwendige" schreibt
`{"necessary":true,"stats":false,"marketing":false,"v":"1"}`. Zuvor mit dem
eingebauten Stand ebenso geprueft, inklusive Einstellungen, Haken und Speichern.
Die Einwilligungslogik war zu keinem Zeitpunkt veraendert.

#### Sprach-Cookie ueberstimmte die Adresse — behoben 06.09.2026

**Die Ursache war eine einzige Zeile Reihenfolge.** Snippet 69 („Produktseite:
Groessentabelle und Details als Kacheln") las **zuerst das Cookie `ofl`** und erst
danach `of_visitor_lang()`. Alle anderen Snippets machen es umgekehrt — 57
(Produktnamen), 61 (Groessentabellen), 62 (Produktdetails) nehmen direkt
`of_visitor_lang()`.

Dadurch zerfiel die Seite in zwei Sprachen. Gemessen vorher:

| Adresse | Cookie | Fusszeile (`of_visitor_lang`) | Kacheltitel (Cookie) |
|---|---|---|---|
| `/de/produkt/…` | `es` | Hauptmenü | **¿Me quedará bien?** |
| `/fr/produkt/…` | `de` | Menu principal | **Passt mir das?** |
| `/es/produkt/…` | `de` | Menú principal | **Passt mir das?** |

In Snippet 69 die Reihenfolge umgedreht: `of_visitor_lang()` zuerst, das Cookie nur
noch als Rueckfall. **`of_visitor_lang()` beruecksichtigt das Praefix der Adresse** —
steht dort `/de/`, gewinnt Deutsch.

**Nachher, mit absichtlich gegenlaeufigem Cookie `ofl=es` gemessen:**

| Adresse | Produktname | Lieferzeit | Fusszeile | Kacheltitel | Farbe/Grösse |
|---|---|---|---|---|---|
| `/de/produkt/…` | Albanien Hoodie | deutsch | Hauptmenü | Passt mir das? | Farbe / Grösse |
| `/fr/produkt/…` | Albanie Hoodie | franzoesisch | Menu principal | Est-ce que ça me va ? | Couleur / Taille |
| `/es/produkt/…` | Albania Hoodie | spanisch | Menú principal | ¿Me quedará bien? | Color / Talla |
| `/produkt/…` (ohne Praefix) | Albania Hoodie | spanisch | Menú principal | ¿Me quedará bien? | Color / Talla |

**Jede Seite ist in sich einsprachig.** Ohne Sprachpraefix entscheidet weiterhin der
Besucher (Cookie, Browser, Land) — das ist die vorgesehene Mechanik, kein Rest des
Fehlers.


#### Google Fonts ganz abgeschaltet, Kaufknopf, Galerie — 06.09.2026

**Open Sans / Divi.** Die letzte Fremdschrift kam nicht aus einem Snippet, sondern aus
dem Theme: Divi laedt Open Sans von Google. Abgeschaltet ueber **Divi →
Theme-Optionen → Allgemein → „Google Fonts Verwenden"** (Feld
`et_use_google_fonts`, Schalter aus, gespeichert). Nach dem Neuladen geprueft: der
Schalter bleibt aus.

**Ergebnis, ausgeloggt ueber zehn Seitentypen:** `fonts.googleapis.com` **0** auf
allen, Fontshare (Cabinet Grotesk + Satoshi) auf allen vorhanden, alle Seiten 200.
Damit geht **keine Besucher-IP mehr an Google** — das ist neben der Optik auch ein
Datenschutzpunkt.

Auf der Produktseite steht `Open Sans` noch als `font-family` im Divi-Grundstil, die
Schrift wird aber nicht mehr geladen. **Sichtbarer Text nutzt jetzt ausschliesslich
Cabinet Grotesk (12 Elemente) und Satoshi (108).** Die restlichen Treffer sitzen auf
unsichtbaren Elementen — nachgemessen, nicht angenommen.

⚠️ **Beim Speichern der Divi-Optionen ging meine Sicherung der 144 Felder verloren**
(window-Variable, die den Seitenwechsel nicht ueberlebt). Ich kann daher **nicht
belegen**, dass beim Speichern kein anderes Feld mitverstellt wurde. Alle zehn
Seitentypen antworten unveraendert mit 200 und normaler Groesse; wer ganz sicher gehen
will, sieht die Theme-Optionen einmal durch.

#### Kaufknopf: zwei eigene Fehlmessungen, ein echter Punkt

**Was ich zuerst gemeldet hatte und was davon stimmt:**

- „`opacity: 0.45` beim Ankommen" — **stimmt**, das ist der deaktivierte Zustand vor
  der Variantenwahl. Die Regel steht in Snippet 13:
  `.woocommerce .single_add_to_cart_button.disabled{opacity:.45!important;}`
- „Der Knopf bleibt auch nach der Variantenwahl blass" — **falsch.** Diese
  „Korrektur" war selbst ein Messfehler.

⚠️ **Die Ursache ist eine Falle, die jede kuenftige Messung betrifft: im versteckten
Chrome-Tab friert die Renderpipeline ein.** `getComputedStyle` liefert dann den
eingefrorenen Zwischenwert einer laufenden CSS-Transition statt des Zielwerts. Der
Beleg: `button.getAnimations()[0].effect.getKeyframes()` gibt im aktiven Zustand
`['0.45','1']` (Ziel 1, Dauer 250 ms), im deaktivierten `['1','0.45']`. **Wer eine
`opacity`, eine Groesse oder eine Position misst, muss den Zielwert aus den Keyframes
lesen oder in einem sichtbaren Fenster messen** — sonst misst man Zwischenbilder.
Dasselbe erklaert die schwarzen Screenshots im Browser-Pane zu Beginn der Sitzung und
warum programmatisches Scrollen dort nicht wirkte.

**Der Knopf verhaelt sich also richtig:** deaktiviert 0.45, nach der Wahl 1, und ein
Klick ohne Auswahl zeigt bereits einen Hinweis (`C.txt.wahl` in Snippet 13).

**Tatsaechlich geaendert:** Schriftgroesse **13 px → 15 px**, Polsterung 15 → 16 px.
13 px war fuer den wichtigsten Knopf der Seite zu klein. Kontrast des Textes gegen den
Verlauf im Bereich, den der Text ueberdeckt: **4,2 bis 7,4:1** — ausreichend; nur die
aeusseren Enden des Verlaufs liegen darunter (3,56:1 am violetten Ende), dort steht
aber kein Text.

#### Galerie: in Ordnung, mein Befund war eine Fehlzaehlung

„18 Bilder als Kachelwand" war **Hauptbilder plus Vorschaubilder zusammengezaehlt**.
Sauber getrennt gemessen:

| | Hauptbilder | Vorschaubilder |
|---|---|---|
| beim Laden | 9 | 9 |
| nach Farbwahl „Black" | 7 | 7 |

Keine Dublette, alle sichtbar. Snippet 92 „Galerie nach Farbe filtern" zeigt beim
Laden je Farbe ein Freihaengend-Bild (9 Farben) und schaltet bei der Farbwahl auf die
sieben Ansichten dieser Farbe um. **Das ist vernuenftig — hier ist nichts zu kuerzen.**

Offen bleibt eine Beobachtung vom Anfang der Sitzung: im allerersten Screenshot war
kurz eine Kachelwand aller Bilder zu sehen, bevor der Filter griff (er laeuft auf
`window.load` plus Verzoegerung). **Wie lange das dauert, konnte ich nicht verlaesslich
messen** — im versteckten Tab feuert `load` im eingebetteten Rahmen nicht zuverlaessig.
Das gehoert in einem sichtbaren Fenster nachgemessen.


#### Fremdschriften raus: Trirong, Quattrocento Sans und Inter — 06.09.2026

**Befund vorher:** Der Shop lud **zwei** Fremdschriften von Google Fonts und benutzte
sie ueberall dort, wo Cabinet Grotesk und Satoshi stehen muessten. Auf der
Produktseite waren acht Schriftfamilien im Einsatz. Trirong (eine Serifenschrift) trug
die Kartenueberschriften, die Laendernamen und die Fusszeilen-Ueberschriften — das war
der Hauptgrund, warum die Fusszeile nach Standard-Theme aussah.

**Ersetzt** — Trirong → Cabinet Grotesk, Quattrocento Sans → Satoshi, Inter → Satoshi:

| Snippet | was | Anzahl |
|---|---|---|
| 11 Router | `font-family:'Trirong',serif` | **140** |
| 11 Router | `font-family:'Cabinet Grotesk','Trirong',serif` | 2 |
| 11 Router | `font-family:'Quattrocento Sans',sans-serif` | **66** |
| 11 Router | `font-family:'Satoshi','Quattrocento Sans',sans-serif!important` | 25 |
| 11 Router | Google-Fonts-`<link>` (googleapis + gstatic) | **75** |
| 11 Router | `.mnu .x` (Schliessen-Knopf stand auf Arial) | 25 |
| 26 Kopf-/Fusszeile | im base64-Block: Trirong 5, Quattrocento 4 | 9 |
| 13 Reskin | `'Inter'` 2, Quattrocento 1 | 3 |
| 67 Ruecklink | Quattrocento-Rueckfall | 1 |
| 90 Warenkorb-Hinweis | Quattrocento-Rueckfall | 1 |

⚠️ **Die Falle, die dabei Zeit gekostet hat: in Snippet 26 steckt das CSS
base64-kodiert.** `echo '<style id="of-shell-css">' . base64_decode('Lm9mc2h7...')` —
elf solcher Bloecke. Eine Textsuche nach „Trirong" in diesem Snippet meldet **0
Treffer**, obwohl die Live-Seite die Schrift fuenfmal benutzt. Ich habe daraus zuerst
geschlossen, das CSS komme von woanders, und die falsche Quelle gesucht. **Wer in
Snippet 26 etwas sucht, muss die base64-Bloecke vorher dekodieren.** Zum Aendern:
dekodieren (`atob`, UTF-8-sicher ueber `decodeURIComponent(escape(...))`), ersetzen,
mit `btoa(unescape(encodeURIComponent(...)))` zurueckkodieren und die alte
Zeichenkette im Code austauschen. Vorher pruefen, ob der Hin- und Rueckweg die
gleiche Zeichenkette ergibt — bei Block 3 war das der Fall.

**Endstand, ausgeloggt ueber zehn Seitentypen gemessen:** Trirong **0**, Quattrocento
**0**, Inter **0**. Fontshare (Cabinet Grotesk + Satoshi) auf allen Seiten vorhanden.
Auf den Router-Seiten sind jetzt nur noch **Cabinet Grotesk und Satoshi** im Einsatz.

Auf der Produktseite bleiben Treffer stehen, die aber **kein Besucher sieht** —
nachgemessen: der `a.logo` mit Schriftgroesse **0 px** und transparenter Farbe (die
Wortmarke ist ein Hintergrundbild, der Text nur fuer Screenreader), die
`<option>`-Eintraege der ausgeblendeten Auswahllisten (10 px hoch, unsichtbar, weil
Snippet 23 Farbkreise darueberlegt) und der abgeschaltete Waehrungsumschalter.

**Offen: Divi laedt Open Sans von Google.** Auf Produktseite, Warenkorb und Mein Konto
haengt noch `et-divi-open-sans-css` → `fonts.googleapis.com`. Das ist eine
Theme-Einstellung, kein Snippet (Divi → Theme-Optionen → Google Fonts abschalten).
Zwei Gruende, es abzuschalten: es ist die letzte Fremdschrift, und Google Fonts
uebertraegt bei jedem Aufruf die IP des Besuchers.

#### Menuelinks tragen jetzt das Sprachpraefix — 06.09.2026

Der Schoenheitsfehler aus `shop-fusslinks.md`, jetzt fuer das Hauptmenue behoben. Die
Links zeigten auf `/shop-by-country/` statt `/fr/shop-by-country/`; die Seite blieb in
der richtigen Sprache (die kommt aus dem Cookie), aber eine geteilte Adresse verlor
sie. Im Menue-Block wird das Praefix jetzt aus `location.pathname` abgeleitet;
Englisch hat keins und bekommt bewusst keins.

Geprueft in allen vier Sprachen: `/de/…`, `/fr/…`, `/es/…` und praefixlos fuer
Englisch. Ein Klick von einer Laenderseite auf „Signature" landet auf
`/de/shop-by-country/#signature`, springt an die Marke und behaelt die Sprache.


#### Menue: Signature und Nach Land als zwei Wege — 06.09.2026

**Warum:** Das Hauptmenue hatte vier Eintraege — Startseite, Nach Land shoppen,
Ueber uns, Kontakt — und **keinen fuer Signature**. Die einzige Kollektion, die
jeder kaufen kann, egal woher er kommt, lag damit hinter einem Menuepunkt, der
Laender verspricht. Wer kein zweites Land hat, klickt da nie hin.

**Geaendert in Snippet 11**, im gemeinsamen Menue-Block. Vier Eingriffe:

1. **`items` erweitert** — `Signature` → `/shop-by-country/#signature`,
   `Shop by Country` → `/shop-by-country/#laender`. Signature steht vor den
   Laendern. **25 Vorkommen**, alle identisch, eine Ersetzung.
   „Signature" bleibt in allen vier Sprachen gleich (Markenwort), fuer die anderen
   Eintraege greift die vorhandene Uebersetzungstabelle.
2. **Sprungmarke `id="laender"`** an `<div class="secttl"><h2>All countries</h2></div>`
   gehaengt (1 Vorkommen). `id="signature"` gab es schon.
3. **Menue schliesst beim Klick auf einen Eintrag.** Das fehlte bisher ganz und faellt
   erst mit Sprungmarken auf: klickt man sie an, waehrend man schon auf der Seite ist,
   laedt nichts neu — das Menue waere offen ueber der Sprungstelle stehen geblieben.
   ⚠️ **Der Block liegt in zwei Fassungen vor**, die sich nur in den Funktionsnamen
   unterscheiden: **22×** mit `op`/`cl`, **3×** mit `open`/`close`. Wer hier etwas
   aendert, muss beide treffen — eine Ersetzung erwischt sonst nur einen Teil.
4. **Sprungmarken werden selbst angesprungen**, samt `scroll-margin-top:90px`, damit
   die Ueberschrift nicht unter der Kopfzeile klebt.

⚠️ **Die Falle, die dabei Zeit gekostet hat: `scroll-behavior: smooth` steht auf
`html`.** Ein `scrollIntoView({behavior:'auto'})` uebernimmt genau diesen Wert — der
sanfte Lauf wird dann vom Nachladen der Kacheln abgebrochen und die Seite bleibt oben
stehen. Gemessen am 06.09.2026 auf `/de/shop-by-country/#laender`: mit `'auto'`
scrollY **0**, mit `'instant'` scrollY **1125**. **Nur `'instant'` schlaegt das CSS.**
Das gilt fuer jeden kuenftigen Ankersprung auf diesen Seiten.

Aus demselben Grund springt der Browser den Anker auch nicht von selbst an: die
Abschnitte oberhalb werden erst per Skript gefuellt, die Zielposition verschiebt sich
danach. Darum wird zweimal nachgesprungen (350 ms und 1'400 ms nach `load`).

**Geprueft:**

- **40 Router-Seiten** (10 Seiten × 4 Sprachen): alle 200, alle genau ein Menue-Block,
  alle mit Signature-Eintrag.
- Menue auf Franzoesisch: *Accueil · Signature · Acheter par pays · À propos · Contact*.
- Klick auf einen Sprungeintrag: Menue schliesst, Sprung sitzt (scrollY 1'035,
  Ueberschrift 90 px unter dem oberen Rand).
- `#signature` ebenso (scrollY 251, 90 px Versatz).
- Produktseite, Warenkorb und Mein Konto unveraendert.

**Offen geblieben:** die Menuelinks tragen **kein Sprachpraefix** (`/shop-by-country/`
statt `/fr/shop-by-country/`). Das war schon vorher so und ist derselbe
Schoenheitsfehler wie bei den Fusslinks (`shop-fusslinks.md`) — die Seite rendert in
der Cookie-Sprache weiter, nur die geteilte Adresse verliert die Sprache. Nicht
angefasst, weil es ueber den Auftrag hinausging.


Ausloeser: „der Shop wirkt billig nach Shopify-Store". Gemessen wurde ausgeloggt,
ohne Cookies, auf Startseite, Laenderseite und Produktseite.

**Der Kern des Eindrucks ist belegbar: das Theme spricht Shopify.** Im rohen
Server-HTML von `/de/albania/` stehen `Main Menu`, `Quick links`,
`Subscribe To Our Emails`, `Country/region · Germany | EUR €` und
**`♥ Follow on shop`**. Erst ein Skript malt Deutsch darueber. Das sichtbarste
Ueberbleibsel war „REGULAERER PREIS" ueber jedem Preis (aus *Regular price*) —
sinnlos ohne Streichpreis.

**Erledigt: „Regular price" ist raus.** 43 Vorkommen von
`<div class="rp">Regular price</div>` aus Snippet 11 entfernt. Snippet danach
**2'422'177 statt 2'423'682 Zeichen** (Differenz exakt 43 × 35), weiter aktiv,
Prioritaet 1. Nachgemessen auf 8 Seiten × 4 Sprachen = **32 Aufrufe, ueberall 0**.
Die tote CSS-Regel `.fcard .rp` steht noch drin.

**Sicherungen liegen als inaktive Snippets:** **103** (Router v4 vor der Aenderung,
wortgleich, 2'706'005 Zeichen roh) und **104** (Preis-API vor dem Zwischenspeicher).
*(Beide am 05.12.2026 endgueltig geloescht, ebenso 88 und 98; der Code liegt nur noch lokal in
`docs/privat/shop-snippets/alle-05122026/`.)*
Neu angelegt und **aktiv**: **105** (Kartenpreise serverseitig, siehe unten).

#### Der Preis flackerte — behoben

Die Kartenpreise stehen als **EUR-Festwerte im HTML** des Routers; erst danach
ersetzt ein Skript Name **und** Preis mit den echten Werten aus
`/wp-json/onefam/v1/cat-prices`. Bis dahin sieht ein Schweizer Besucher
„€69,99 EUR" statt „CHF 75.00" — und englische Produktnamen.

Gemessen auf `/de/albania/`, echter Seitenaufruf (nicht im Rahmen):

| | vorher | nachher |
|---|---|---|
| DOM interaktiv | 1'335 ms | 1'281 ms |
| API-Aufruf startet | 1'332 ms | 1'279 ms |
| API-Dauer | **1'261 ms** | **733 ms** |
| Preis springt auf CHF | **2'593 ms** | **2'012 ms** |

⚠️ **Eine frueher gemeldete Zahl war falsch.** Eine erste Messung in einem
eingebetteten Rahmen ergab 4'358–7'737 ms; der Rahmen lief parallel zur Seite und
hat sie ausgebremst. Belastbar sind die Werte oben aus dem echten Aufruf.

**Was gemacht wurde:** Snippet 15 bekam einen Zwischenspeicher (Transient,
15 Minuten, `?debug=1` umgeht ihn). Grund: die Route baute fuer **jedes** Produkt
und **jede** Waehrung eine frische `wc_get_product()`-Instanz und jagte sie durch
die volle CURCY-Filterkette. Die Antwort haengt nicht am Besucher — sie enthaelt
alle Waehrungen nebeneinander —, darf also zwischengespeichert werden. Geleert
wird ueber `delete_transient` je Produktkategorie an `woocommerce_update_product`,
`woocommerce_new_product`, `save_post_product` und gefiltertem `updated_post_meta`;
eine statische Sperre verhindert, dass ein PodOS-Sync hunderte Male aufraeumt.
API danach: kalt 826–1'192 ms, **warm 529–718 ms**.

**Alle 18 Preise der sechs erreichbaren Kollektionen vorher/nachher verglichen —
unveraendert.**

**Danach serverseitig geloest — neues Snippet 105 „OneFam Kartenpreise
serverseitig einsetzen".** Es setzt Produktname und Preis schon beim Ausliefern in
die Kacheln, aus demselben Zwischenspeicher. Drei Entscheidungen darin:

1. **Es rechnet nie neu, es liest nur.** Ist der Speicher kalt, bleibt das HTML
   unveraendert und das Skript aus Snippet 11 springt ein wie vorher. Die
   Auslieferung darf durch diese Ergaenzung nie langsamer werden.
2. **Ist der Speicher kalt, wird er nach der Auslieferung gefuellt** — ueber
   `register_shutdown_function` plus `fastcgi_finish_request`, der Besucher wartet
   also keine Millisekunde. Ohne das profitierten nur haeufig besuchte Seiten:
   beim ersten Test war von sechs Kollektionen genau eine warm.
3. **Zuordnung ueber den Slug im href**, nicht ueber die Reihenfolge der Karten wie
   im Skript. Wer eine Karte umsortiert, bekommt so keine vertauschten Preise.

Serverseitig ist das unbedenklich, weil die Router-Seiten nicht zwischengespeichert
werden — gemessen: `cache-control: no-cache, must-revalidate, max-age=0, no-store,
private`. Jede Auslieferung sieht Waehrung und Sprache ihres eigenen Besuchers.
Die Waehrung kommt aus `of_target_currency()` (Snippet 25), die Sprache aus
`of_visitor_lang()`.

**Ergebnis auf `/de/albania/`, im Browser gemessen:** Namen und Preise stehen
sofort nach dem Parsen richtig da (`Albanien Hoodie` / `CHF 75.00`) und sind nach
vier Sekunden **unveraendert** — das Skript findet nichts mehr zu tun. DOM
interaktiv 1'070 ms, `load` 1'123 ms.

**Vollpruefung: 48 Kombinationen** (6 Kollektionen × 4 Sprachen × CH/DE) — kein
einziger EUR-Notpreis bei einem CH-Besucher, Namen ueberall in der richtigen
Sprache (`Argentinien` / `Argentina` / `Argentine` / `Argentina`). Warenkorb,
Produktseite, Kasse, Mein Konto und die Info-Seiten unveraendert in Groesse und
Status.

⚠️ **Ein Fehler, der dabei zuerst eingebaut und dann behoben wurde:** der erste
Zwischenspeicher hatte nur den Slug im Schluessel. Die Route liefert aber je nach
Cookie `ofl` andere Produktnamen — „Albanien Hoodie" (de), „Albanie Hoodie" (fr),
„Albania Hoodie" (en/es), weil Snippet 57 den angezeigten Namen ersetzt. Damit
haette jeder die Namen in der Sprache des Besuchers bekommen, der den Speicher
zufaellig als erster fuellte. Der Schluessel heisst jetzt
`of_catprices_<sprache>_<slug>`, und geleert wird ueber alle vier Sprachen.
Nachgemessen: jede Sprache bekommt ihre eigenen Namen, auch beim zweiten Aufruf.

Laufzeit des Speichers steht auf **12 Stunden** (vorher 15 Minuten): seit die Werte
serverseitig eingesetzt werden, entscheidet sie darueber, wie oft eine selten
besuchte Seite wieder mit EUR-Notpreisen ausgeliefert wird.

#### ✅ Preisabweichung OneFam-Logo-Kollektion — behoben am 06.09.2026

Auf der **gerenderten Produktseite** gemessen (die belastbare Quelle):

| Produkt | CHF | Regel | EUR | Regel |
|---|---|---|---|---|
| OneFam Logo Hoodie | **70.00** | 75 | 69,99 | 69,99 |
| OneFam Logo Sweater | **60.00** | 65 | 59,99 | 59,99 |
| OneFam Logo Shirt | **35.00** | 40 | 34,95 | 34,95 |
| Logo Black Hoodie | 75.00 | 75 | 69,99 | 69,99 |
| Albanien Hoodie | 75.00 | 75 | 69,99 | 69,99 |

Nur die OneFam-Logo-Linie liegt in CHF **unter** dem Regelpreis, in EUR aber auf
Regelniveau. `REGEL-preise.md` sagt „ohne Ausnahme". Entweder ist es ein Fehler
oder eine nicht aufgeschriebene Absicht — **nicht selbst geaendert**.

**Umfang, im eingeloggten wp-admin ueber `wc/v3` gemessen** (die belastbare Quelle):

| Produkt | ID | Variationen | `regular_price` ist | soll |
|---|---|---|---|---|
| OneFam Logo Hoodie | 263 | 94 | **70** | 75 |
| OneFam Logo Sweater | 568 | 94 | **60** | 65 |
| OneFam Logo Shirt | 665 | 84 | **35** | 40 |
| OneFam White Logo Hoodie | 69 | 84 | **70** | 75 |
| OneFam White Logo Sweater | 365 | 94 | **60** | 65 |
| OneFam White Logo Shirt | 466 | 92 | **35** | 40 |

**542 Variationen, alle durchgaengig CHF 5 zu niedrig** — kein einziger Ausreisser,
jede Variation eines Produkts traegt denselben falschen Wert. Betroffen ist auch
die White-Logo-Linie, die noch als „bald verfuegbar" gefuehrt wird. Nicht
betroffen: Logo Black (75/65/40 korrekt) und alle Laenderprodukte.

**Behoben am 06.09.2026 nach Freigabe des Inhabers.** Alle 542 Variationen ueber
`wc/v3` im eingeloggten Backend auf die Regelpreise gesetzt.

Vorgehen, das sich bewaehrt hat und beim naechsten Mal wieder so laufen sollte:

1. **Erst den Bestand erfassen.** Alle 542 Variationen mit `regular_price` und
   `_regular_price_wmcp` gelesen. Befund: vollkommen einheitlich — je Produkt ein
   einziger CHF-Wert und ein einziger EUR-Wert, kein Ausreisser, kein Leerwert.
2. **Dann eine einzelne Variation als Probe** (263/357, 5XL Worker Blue) von 70 auf
   75. Ergebnis: `regular_price` 75, `_regular_price_wmcp` unveraendert
   `{"EUR":"69.99"}`. Damit war belegt, dass ein Schreiben auf `regular_price` den
   EUR-Festpreis nicht mitreisst — genau das Risiko, gegen das Snippet 89 haengt.
3. **Danach der Rest** in Paketen zu 50 ueber
   `POST /wp-json/wc/v3/products/<id>/variations/batch`. 541 weitere, keine Fehler.

**Der EUR-Festpreis liegt je Variation im Meta `_regular_price_wmcp`**, Form
`{"EUR":"69.99"}` — so, wie es `REGEL-preise.md` beschreibt. Das ist die Stelle, die
ein PodOS-Sync verliert und die Snippet 89 wieder herstellt.

**Nachkontrolle, alles gemessen:**

- **542 Variationen einzeln nachgelesen: 0 Abweichungen in CHF, 0 in EUR.**
- Gerenderte Produktseiten: OneFam Logo Hoodie CHF 75.00, Sweater CHF 65.00,
  Shirt CHF 40.00.
- **Fehlerbild-Kontrolle:** 12 Produktseiten (6 Produkte × CH/DE) auf
  82,50 / 71,50 / 44,00 geprueft — **kein einziges Vorkommen**.
- API ueber alle sechs Kollektionen, beide Waehrungen: durchgaengig
  **CHF 75/65/40** und **EUR 69,99/59,99/34,95**.

**Und dann die vollstaendige Kontrolle ueber den ganzen Katalog** — nicht nur ueber
die sechs geaenderten Produkte:

| | |
|---|---|
| Produkte geprueft | **42** (18 oeffentlich, 24 privat) |
| Variationen geprueft | **3'218** (1'426 oeffentlich, 1'792 privat) |
| CHF-Stufen | **eine** je Kleidungsstueck — 75 / 65 / 40 |
| EUR-Stufen | **eine** je Kleidungsstueck — 69,99 / 59,99 / 34,95 |
| Variationen ohne EUR-Festpreis | **0** |
| Abweichungen | **0** |

⚠️ **Das war nicht das erste Mal.** `REGEL-preise.md` haelt fest, dass **dieselben
542 Variationen schon am 31.08.2026** von 70/60/35 auf 75/65/40 angehoben wurden.
Am 06.09.2026 standen sie wieder auf 70/60/35.

**Ein PodOS-Sync war es nicht:** alle betroffenen Variationen tragen als Anlagedatum
den **22.07.2026** und wurden seither nicht neu erzeugt — derselbe Tag wie bei Logo
Black, das korrekt auf 75 stand. Ein Sync haette ein juengeres Datum hinterlassen.
Was tatsaechlich geschah, ist nicht mehr feststellbar: entweder wurde die Angleichung
am 31.08. dokumentiert aber nicht ausgefuehrt, oder etwas hat sie zurueckgesetzt, ohne
die Variationen anzufassen. Fuer das Erste spricht, dass die Nachkontrolle vom selben
Tag stammt wie eine dort eingestandene Fehlmessung.

**Daraus die neue Regel in `REGEL-preise.md`: eine Preisangleichung ist erst fertig,
wenn sie an einem spaeteren Tag noch einmal nachgemessen wurde.** Also: diese hier
in ein paar Tagen erneut pruefen, bevor sie als erledigt gilt.

**Nebenbei bestaetigt:** der Zwischenspeicher aus Snippet 15 leert sich bei einer
Produktaenderung tatsaechlich selbst. Direkt nach dem Schreiben lieferte
`/de/onefam-logo/` einmal wieder den statischen EUR-Notpreis, beim naechsten Aufruf
die korrigierten Werte — das Nachfuellen aus Snippet 105 hat gegriffen, wie gebaut.

#### Weitere Befunde, noch offen

- ✅ **Produktnamen englisch auf deutschen Seiten — erledigt.** `Albania Shirt`,
  `Albania Sweater`, **`Albanian Hoodie`** standen im Router hartkodiert und liefen
  deshalb nicht durch Snippet 57. Snippet 105 setzt jetzt den Namen aus derselben
  Quelle ein. **Im Router steht der falsche Text weiter** — er ist nur noch der
  Notbehelf fuer den Fall, dass der Zwischenspeicher kalt ist. Wer ihn dort
  aufraeumt, sollte „Albanian Hoodie" gleich auf „Albania Hoodie" vereinheitlichen.
- ~~Zwei tote Adressen: `/white-logo/` und `/antigua-and-barbuda/`.~~ **Beides war
  falsch notiert** — am 07.09.2026 geprueft, siehe „Die zwei toten Adressen gab es
  nicht" weiter oben. Es sind **sieben** pausierte Laender, nicht sechs: Anguilla,
  **Antigua & Barbuda**, Bosnien, Brasilien, Brunei, Mexiko, Peru. Alle leiten mit
  302 auf `/shop-by-country/`.
- ~~Im Router liegen 14 fertige Seiten, erreichbar sind nur 6.~~ **Irrefuehrend
  formuliert, am 08.09.2026 nachgemessen:** die 14 Kollektionsseiten sind **nicht
  fertig** — den acht umgeleiteten fehlen die Modellbilder (alle Bildadressen 404,
  keine Datei in der Mediathek), ihre Produkte stehen auf privat. Umgeleitet wird von
  **Snippet 99**. Es sind sieben Laender **und** die Logo-Linie Weiss. → „Die 14
  Router-Seiten nachgezaehlt" oben.
- ~~Die Signature-Kollektion ist praktisch versteckt.~~ **Erledigt.** Am 07.09.2026
  nachgemessen: das Menue hat jetzt fuenf Eintraege — Startseite, **Signature**,
  Nach Land shoppen, Ueber uns, Kontakt.
- ~~Vier Schriften im Einsatz (Inter, Trirong).~~ **Ueberholt.** Am 07.09.2026 auf
  der Produktseite gezaehlt: Satoshi (490 Elemente), Cabinet Grotesk (23), Open Sans
  (23) — Letzteres nur auf einem versteckten `<select>` und damit unsichtbar.
  **Inter und Trirong sind nicht mehr da.**
- ~~Kaufknopf `opacity: 0.45`, Schrift 13 px, Kontrast 3,56:1.~~ **Erledigt am
  07.09.2026.** Deckkraft ist 1, Schrift 15 px, Kontrast ueberall **4,95:1** —
  siehe „Knopfkontrast" oben.
- ~~Produktseite: heller Bereich `#F4EFE6` im schwarzen Markenraum.~~ **Am
  08.09.2026 geaendert** — die Buehne ist jetzt neutral `#F1F1F1`, damit die Fotos
  randlos sitzen; das Creme war warm, die Fotohintergruende sind neutral. Offen
  bleibt die **Breite** (1 080 statt 1 360 px; erst neue Bildgroessen) und der
  **uneinheitliche Fotohintergrund** (230 bis 246, eine Aufnahme rosa). → „Produktseite:
  neutrale Buehne statt Creme"
- ~~Hero der Startseite: 597 px hoch, `#2C2620`, kein Bild.~~ **Zweimal ueberholt.**
  Es war ein Video ohne Vorschaubild (Korrektur weiter oben), und am 07.09.2026 wurde
  der Hero umgebaut: 525 px, Marke als Block, Kacheln direkt darunter.
- ~~Startseite 6'787 px hoch, die Laender kommen dreimal vor.~~ **Ueberholt am
  07.09.2026:** **4 666 px (5,7 Bildschirme)**, und jedes Land kommt genau **einmal**
  vor. → „Wo die Startseite jetzt steht" weiter oben.
- ~~Zwei Fusszeilen-Fassungen nebeneinander.~~ **Gibt es nicht mehr** — am
  08.09.2026 auf Produkt- und Router-Seite wortgleich gemessen. Siehe „Drei Befunde
  aus Punkt 10 nachgeprueft" oben.
- ~~Sprach-Cookie schlaegt die Adresse auf der Produktseite.~~ **Am 08.09.2026
  nachgemessen: trifft nicht mehr zu** — das war am 06.09. in Snippet 69 behoben.
  Der Fehler sass auf den WooCommerce-Seiten (`/de/mein-konto/`) und ist jetzt
  ebenfalls behoben. → „Sprach-Cookie: die Adresse gewinnt jetzt auch im Browser"


### zahls.ch nachgesehen — 03.09.2026: es gab nie etwas auszuzahlen

Frage war, warum keine Auszahlung kam. **Antwort: weil bei zahls.ch nie Geld lag.**
Alle Werte im eingeloggten Konto `onefam.zahls.ch` gemessen (FREE Plan, Labinot
Bajrami, info@onefam.ch).

**Die einzige Transaktion überhaupt** — zugleich der Zahlungsbeleg für #4145:

| Feld | Wert |
|---|---|
| Datum | 23.07.2026 19:30:40 |
| Betrag / Status | EUR 39.57 · Bestätigt |
| **Zahlungsanbieter** | **PayPal** |
| Zahlungsart | PayPal |
| **Referenz ID** | **4145** |
| Typ | E-Commerce |
| zahls.ch-Gebühr | EUR 0.63 |
| Position | Argentina Shirt EUR 34.95 + Versand |

**Dashboard:** EUR Gesamtzahlungen 1 · EUR Gesamtumsatz 39.57 · zur Auszahlung
verfügbar EUR 0.00 · letzte 30 Tage EUR 0.00 / 0 Zahlungen / −100 %.

**Auszahlungsseite:** Payrexx Pay CHF 0.00 verfügbar und 0.00 bald verfügbar,
Payrexx Pay Plus ebenso, Total CHF 0.00, „Sie haben noch keine Auszahlungen
erhalten".

**Der Grund steht auf derselben Seite im Klartext:** „Transaktionen, die über einen
externen Zahlungsanbieter abgewickelt wurden, werden nicht von zahls.ch, sondern
direkt vom jeweiligen Anbieter ausbezahlt." Die Zahlung lief über PayPal — das Geld
ging direkt aufs PayPal-Konto, zahls.ch war nur Kasse und hat dafür EUR 0.63
genommen. Bei zahls.ch gibt es nichts auszuzahlen, und das ist kein Fehler.

Nicht die Ursache, obwohl zuerst vermutet: das Konto ist verifiziert, Payrexx Pay
ist eingerichtet, ein Auszahlungskonto ist hinterlegt.

**Im PayPal-Konto nachgemessen.** Das im Shop benutzte Käuferkonto führt den
Vorgang als **Abgang** von 39,57 € — der Inhaber hat die eigene Bestellung mit der
eigenen Kreditkarte bezahlt. Auf dem **Händlerkonto `info@onefam.ch`** steht
derselbe Vorgang als Eingang: 39,57 € abzüglich 1,34 € PayPal-Gebühr =
**38,23 EUR gutgeschrieben**, seit 23.07.2026 unverändert als Guthaben liegend.
Einziger Posten des Kontos in 90 Tagen. Ertrag ist keiner entstanden, nur Gebühren
(zahls.ch 0,63 € plus PayPal 1,34 €).

**Warum davon nie etwas auf die UBS kam:** in diesem PayPal-Konto ist **kein
Bankkonto und keine Karte hinterlegt** — PayPal hatte kein Ziel, wohin es
auszahlen könnte. Die UBS-IBAN liegt bei zahls.ch, und dort ist nie Geld
durchgelaufen. Beides zusammen ergibt die Antwort auf die Ausgangsfrage.

⚠️ **Das PayPal-Händlerkonto ist ein Privatkonto und für den Shop nicht geeignet.**
Gewerbliche Einnahmen über ein Privatkonto sind nach den PayPal-Bedingungen nicht
vorgesehen, und die Stammdaten passen nicht zum Betrieb. Einzelheiten liegen beim
Inhaber, nicht in dieser Datei.

### Zahlungswege im Shop — am 04.09.2026 gemessen

**Der Weg über PayPal ist schon zu.** In WooCommerce ist **zahls.ch der einzige
Zahlungsanbieter** und aktiv; das PayPal-Plugin ist nicht einmal installiert. In
zahls.ch ist **Payrexx Pay der einzige eingerichtete Anbieter** — PayPal steht dort
wieder unter „Neue Zahlungsanbieter hinzufügen", ist also entfernt worden. Damit
**kann an der Kasse kein PayPal mehr gewählt werden**, und jeder neue Verkauf läuft
über zahls.ch auf das Auszahlungskonto.

Was der Kunde sieht: Titel „Kreditkarte, TWINT und Mobile Pay", Logos **TWINT,
Mastercard, Visa, Apple Pay, Google Pay, Samsung Pay** (PayPal ist nicht
ausgewählt). Payrexx Pay deckt zusätzlich reka, PostFinance-Karte und Pay by Bank.

**Payrexx Pay Plus ist nicht aktiviert.** Damit fehlen American Express, Diners,
Discover, Klarna, iDEAL, Bancontact und EPS — für deutsche und niederländische
Kunden die üblichen Zahlungsmittel. Vor einem EU-Launch prüfen; die Auszahlung
liefe dort über eine Partnerbank, das ist gesondert anzusehen.

**Am 03.09.2026 behoben:** der Kontoinhaber des Auszahlungskontos hiess bei
zahls.ch „OneFam", das UBS-Konto lautet aber auf **Labinot Bajrami**. Geändert und
nach dem Neuladen nachgeprüft. Damit wäre eine Auszahlung nicht mehr an der
Namensprüfung der Bank gescheitert.

**Folge dieser Änderung — am 04.09.2026:** zahls.ch wertet jede Änderung der
Bankverbindung als meldepflichtig und hat **die Auszahlungen pausiert**, bis ein
aktueller Bankkontoauszug des neuen Kontos vorliegt (PDF aus dem E-Banking,
Erstellungsdatum sichtbar und nicht älter als 3 Monate, Name und IBAN lesbar;
Kontostand und Buchungen dürfen geschwärzt werden — Screenshots werden nicht
akzeptiert). Der Beleg wurde am 04.09.2026 eingereicht, geschwärzt bis auf Name,
IBAN und Erstellungsdatum.

**Stand danach:** die Menüzeile „Kontoprüfung abschliessen" ist verschwunden, unter
Payrexx Pay steht „Kontoangaben werden überprüft", Modus **Live**, Status
**Zahlungen grün · Auszahlungen rot**. Der Shop kann also weiter kassieren, nur die
Auszahlung ist gesperrt. **Verifizierung dauert ein bis zwei Werktage — ab dem
08.09.2026 nachsehen, ob der Auszahlungsstatus grün ist.** Mögliche Rückfrage:
zahls verlangt ein *geschäftliches* Bankkonto, eingereicht wurde ein UBS-Privatkonto.

**Drei Dinge, die beim ersten echten Verkauf über Payrexx Pay Geld kosten:**

1. **Nur ein CHF-Auszahlungskonto** (Schweiz, auf den Inhaber lautend), Standardwährung CHF. Im Konto steht: „Für Transaktionen einer
   Währung ohne Auszahlungskonto wird zusätzlich zur Umrechnung in die
   Standard-Währung (Tageskurs) eine **Umrechnungsgebühr von 2 %** belastet." Der
   Shop verkauft in EUR → jeder EUR-Verkauf kostet 2 % extra, solange kein
   **EUR-Auszahlungskonto** hinterlegt ist.
2. ~~**Kontoinhaber ist als „OneFam" eingetragen.**~~ **Erledigt am 03.09.2026** —
   steht jetzt auf „Labinot Bajrami", passend zum UBS-Konto. zahls.ch warnt
   ausdrücklich, der Name müsse mit der tatsächlichen Bezeichnung des Bankkontos
   übereinstimmen, sonst lehnt die Bank die Auszahlung ab.
3. **Auszahlung monatlich, jeweils am 31. Tag**, und nur E-Commerce-Transaktionen,
   die älter als 8 Tage sind. Ein anderer Rhythmus ist im Konto nicht wählbar —
   laut Hilfe erst nach drei Monaten Verlauf und nur über den Support.

**Tarif:** FREE Plan, keine Monatsgebühr, 2,9 % + CHF 0.30 je Transaktion. Die
Händler-Werkzeuge sind vollständig; die Werbeaussage „alle Funktionen in jedem Abo"
gilt aber **nicht** für die externen Zahlungsanbieter — im Backend sind welche mit
`UPGRADE` markiert und im FREE Plan gesperrt. Payrexx Pay Plus ist eingerichtet,
aber **nicht aktiviert**.


### Shop-Anbindung von Shopify auf WooCommerce

Den Shopify-Store gibt es nicht mehr; der alte Webhook hat nie eine Bestellung
geliefert. Neu `app/api/woo/webhook` + `lib/woo/`, live und Ende-zu-Ende geprüft.
Webhook id 4 im Shop ist aktiv. Der Shopify-Code ist entfernt.

### Pool rechnet jetzt mit echten Kosten

Vorher war `product_costs` leer → COGS 0 → der Anteil lag faktisch auf dem
**Umsatz**. Migrationen `0010`–`0013`:

- 42 Produktkosten, Schlüssel = WooCommerce-`product_id` (der Shop führt keine SKU)
- echte Versandstaffel von Shirt-King (nicht Gewichtsklassen, sondern
  „1 Shirt" gegen „alles andere")
- 19 % deutsche USt. auch auf den Versand
- ein Wechselkurs an einer Stelle (`fx_eur_chf`)
- **Pool-Anteil 10 % der Marge** — bewusst ein Startwert, steht in
  `cost_config.pool_share_pct`

**Referenzrechnung:** Hoodie CHF 75 + 7 Versand nach DE → Kosten 35.23,
Gebühr 2.68, **Marge 44.09, Pool 4.41**.

### Monatsabrechnung (P3)

`/admin/pool/abrechnung`, Migration `0014`/`0015`. **`overhead_costs` schreibt nie
ins `pool_ledger`** — Lohn und Fixkosten belasten den Pool nicht. Test 3 in
`abrechnung.test.ts` scheitert, wenn das jemand aufhebt.

Fixkosten werden **nach Kasse** gebucht (Entscheidung des Inhabers), nicht
abgegrenzt. Erfasst für Sep 2026: Claude Max 99.07, Higgsfield 125.01 CHF; dazu
Infomaniak in den Monaten der Abbuchung.

Nebenbei behoben: `purchases.gross_chf` trug die rohe Bestellsumme in der Währung
der Bestellung — `/admin/pool` summierte EUR und CHF in einen Topf.

### Shop-Startseite: Preisanzeige repariert

Das Karten-Skript riet die Kategorie aus dem Slug der ersten Karte. Albanien
zeigte deshalb EUR unter einer CHF-Kopfzeile. Jetzt merkt sich `renderFeat` das
Land. Anschliessend vier schiefe Produkt-Slugs begradigt — und dabei die fest
verdrahteten Links im Router-Snippet nachgezogen, sonst wäre der Fehler sofort
zurückgekommen. → `shop-preisanzeige.md`

### Aufgeräumt

Resend-Schlüssel rotiert (der alte war in einen Chat geraten),
`SHOPIFY_WEBHOOK_SECRET` in Vercel gelöscht, doppelter PodOS-Webhook und
Test-Mitschnitt im Shop entfernt.

### Dokumentation

CLAUDE.md zusammengeführt und von 26'458 auf rund 17'000 Zeichen gekürzt; die
Belege liegen in `docs/`. `RUNBOOK-laenderlauf.md`, `REGEL-preise.md` und
`REGEL-gesichter.md` sind aus dem claude.ai-Projekt hierher gekommen.

---

### Behördenoriginale nachgetragen — 03.09.2026

Die Antworten von ESTV und deutschem Zoll lagen bisher nur als Zusammenfassung vor.
Jetzt sind sie im Wortlaut in `behoerden-mwst-zoll.md`, mit Aktenzeichen und
Kontaktdaten. **Zwei Dinge waren dabei verkürzt:**

- **Es gibt sehr wohl eine Schwelle für Schweizer MWST-Pflicht.** Die Sonderregelung
  Versandhandel (Art. 7 Abs. 3 Bst. b MWSTG): ab **CHF 100'000 Jahresumsatz aus
  Kleinsendungen** (Einfuhrsteuer unter CHF 5) gelten die Lieferungen als
  Inlandlieferungen, Pflicht ab dem Folgejahr — und dann fuer **alle** Sendungen,
  nicht nur die kleinen. Der bisherige Satz „keine Pflicht, auch ueber CHF 100'000
  hinaus" galt nur fuer die allgemeine Grenze nach Art. 10. **Diese Zahl gehoert ab
  sofort mitgezaehlt.**
- **Die Unterstellungserklaerung Ausland ist eine offene Option**, die nie geprueft
  wurde: Einfuhr im eigenen Namen, dafuer MWST-Registrierung in der Schweiz — mit
  dem Recht, die Schweizer MWST offen zu ueberwaelzen und die Einfuhrsteuer als
  Vorsteuer zu ziehen. Fuer ein Geschaeft mit Schwerpunkt Schweiz eine Rechnung,
  die sich lohnen koennte.

Beide Behoerdenauskuenfte sind ausdruecklich **unverbindlich** — der Zoll schreibt
das woertlich hin.

### Druck und Lieferant — 03.09.2026

Zwei Straenge, festgehalten in `druck-und-lieferant.md`:

**Das Weiss deckt nicht.** Bereits produzierte DTG-Teile kamen mit flauem,
graustichigem Weiss — bei allen, nicht vereinzelt (**am 15.09.2026 eingeschraenkt:**
der Drummer-Hoodie 2024, Albanien auf Schwarz, DTG, sah gut aus — siehe
„Shirt-King: Antwort und Rueckmail"). Fotos liegen vor. Offen ist,
ob ueberhaupt vorbehandelt wurde; das entscheidet, ob das Verfahren schuld ist
oder die Einrichtung. **DTF kostet dasselbe wie DTG (5,50 €), ist fuer unsere
drei Artikel aber nicht freigeschaltet** — die Kindergroessen derselben Modelle
dagegen schon. Wenn Shirt-King umstellt, loest sich das 100-Stueck-Problem, und
Lieferzeit, Widerruf und Vorkasse-Konstrukt bleiben unberuehrt.

**Siebdruck:** Robert Koch hat geantwortet — Mindestmenge 100 je Motiv (nicht je
Textilfarbe), Einzelversand an Endkunden auch in die Schweiz und EU zugesagt,
Vorlaufzeit 10–12 Werktage, kein Ueberschuss, Rohteile von ihnen. Zu Groessen und
Kleidungsstuecken sagt er nichts — das ist die teuerste offene Frage.

### PodOS: unbezahlte Bestellungen gingen in Produktion — behoben 03.09.2026

Ein geteilter WooCommerce-Zahlungslink genuegte, damit PodOS eine Bestellung als
bezahlt uebernahm und in Produktion gab. HW-Christian hat die Anbindung
geaendert; die Gutschrift fuer den betroffenen Auftrag ist auf der Kreditkarte
eingegangen und am 03.09.2026 gegenueber Christian bestaetigt — mit einem
geschwaerzten Auszug als Beleg. **Vorgang abgeschlossen.**

**Unsere Seite war nie betroffen** — `BEZAHLT` kennt nur `processing` und
`completed`, `on-hold` bewusst nicht.

---

### Kosmetik-Punkte am 02.09.2026 nachgemessen — das meiste war schon in Ordnung

Der Sammelposten „tote Links, Footer-Branding, doppelte Rechtsseiten" ist beim
Messen weitgehend zerfallen:

- **Tote Links: keine.** 149 interne Adressen des Shops geprüft, alle erreichbar;
  im gerenderten DOM 55 Links, keiner kaputt. `xmlrpc.php` antwortet mit 403, das
  ist Absicht. Auf onefam.ch ebenfalls keine.
- **Footer-Branding:** der Shopify-Knopf „♥ Follow on shop" steht noch im
  Quelltext, wird aber beim Laden per Skript entfernt. Sichtbar ist er nirgends.
- **Doppelte Rechtsseiten:** schon sauber gelöst. `/agb/` trägt `canonical` auf
  `/de/terms-of-service/`, `/versand/` auf `/de/shipping-policy/`, `/impressum/`
  auf `/de/legal-notice/`.
- **Fusslinks:** anders als von mir gemeldet fehlt das Sprachpräfix bei **allen**,
  nicht bei sieben von neun. Der Klick landet aber auf einer Seite, die vollständig
  in der Cookie-Sprache rendert — für Besucher nichts kaputt. Bleibt ein
  Schönheitsfehler beim Teilen von Adressen. → `shop-fusslinks.md`

**Wirklich behoben:** die Aussage „und 253 Länder" auf der Shop-Startseite. Es gibt
11 Länderseiten, davon 4 mit Produkten; acht Stichproben nicht verlinkter Länder
antworten mit 404. Die Zahl ist in allen vier Sprachen raus (Snippet 11,
2'423'744 → 2'423'682), der Satz endet jetzt auf „Nur ein Zeichen — damit deins
dabei ist." Dazu die Fusszeile auf onefam.ch: nur noch „© 2026 OneFam", die
Rechtsform steht im Impressum und als `legalName` in den strukturierten Daten.

Und `sample-page` ist im Papierkorb: `/sample-page/` antwortet mit 404, die
Seitenliste zaehlt noch 25 statt 26.

---

### Lieferzeit auf der Produktseite — ergänzt 02.09.2026

Die Versandrichtlinie sagte zu, die Lieferzeit stehe bei jedem Produkt auf der
Produktseite; sie stand nirgends. Neues Snippet **102 „OneFam Lieferzeit
Produktseite"** (aktiv, `woocommerce_single_product_summary`, Priorität 25) setzt
sie unter den Preis: **3–7 Werktage (Produktion 2–4, Versand 1–3), in die Schweiz
zzgl. Zollabfertigung** — in allen vier Sprachen, Zahlen aus der Richtlinie.
Geprüft: alle 18 Produkte, keine Lücke; Kontrast 15,6:1, gleiche Farbe wie der
Preis darüber.

**Bewusst ohne MwSt-Hinweis** — siehe Falle 6 weiter unten.

Dazu der Halbsatz „und richtet sich nach der Menge in deinem Warenkorb" aus der
Versandrichtlinie **entfernt** — er widersprach der festen Spanne. Betroffen waren
zwei Snippets: **42** (Übersetzungstabelle, 5 Vorkommen, 187'739 → 187'481 Zeichen)
und **11** (der englische Satz im HTML, 2'423'797 → 2'423'744). Der Satz ist der
Schlüssel der Übersetzungstabelle — wer nur eines von beiden ändert, bekommt auf
den fremdsprachigen Seiten Englisch. Nachgemessen in allen vier Sprachen.

### Shop war unverschlüsselt erreichbar — behoben 02.09.2026

`http://shop.onefam.ch` lieferte den kompletten Shop im Klartext aus, das
Anmeldeformular eingeschlossen. Behoben nicht von Hand, sondern durch einmaliges
Speichern im schon installierten Plugin „Easy HTTPS & SSL" — der Haken war
gesetzt, der `.htaccess`-Block fehlte trotzdem. Jetzt 301 auf jedem Pfad, HTTPS
unverändert. Die ganze Geschichte samt Proxy-Falle und dem Absturzfehler im
Web-FTP-Editor: `shop-https.md`.

---

## Fallen, die Zeit gekostet haben — nicht noch einmal hineinlaufen

1. **Code Snippets meldet bei Snippet 11 (2,4 MB) einen Speicherfehler, der nichts
   bedeutet.** HTTP 200 mit leerem Rumpf. Beim ersten Patch **war** gespeichert, bei
   zwei weiteren Knopfdrücken **nicht**. Nie nach der Meldung urteilen — Seite neu
   laden und die Zeichenlänge prüfen. **Auch über REST bleibt der Rumpf leer**, und
   `GET` auf Snippet 11 liefert ebenfalls nichts — den Code dieses einen Snippets holt
   man aus `CODE_SNIPPETS_EDIT.snippet.code` auf `admin.php?page=edit-snippet&id=11`
   (2'706'005 Zeichen roh, 2'423'682 entschluesselt, gemessen am 06.09.2026).
2. **Preise nur im eingeloggten wp-admin messen.** Store-API *und* `wc/v3` von aussen
   liefern beide den umgerechneten Wert. Von aussen meldet der Hoodie
   `regular_price` 69.99, im wp-admin korrekt 75.
3. **Wer einen Produkt-Slug ändert, muss Snippet 11 nachziehen.** Die
   Preis-Zuordnung läuft über den Slug; eine 301 rettet den Besucher, nicht die
   Zuordnung.
4. **Bei Steuer- und Zollfragen zuerst in die Projektunterlagen sehen.** Es liegen
   Auskünfte von ESTV, BAZG und deutschem Zoll vor. Ich habe einmal aus dem Gesetz
   geantwortet, obwohl die halbe Antwort seit August dokumentiert war.
5. **Die zwei aktiven Webhooks im Shop unterscheiden sich nur durch Nummer und
   Status.** Vor jeder Aktion filtern, sonst erwischt man die Produktion.
6. **Der fehlende MwSt-Hinweis auf der Produktseite ist kein Fehler.** Er wurde am
   07.08.2026 auf Weisung der ESTV entfernt (Geschaeftsfall 65zq0017): Leistungsort
   Deutschland, keine MWST-Pflicht in der Schweiz, **kein Ausweis solange nicht
   registriert**. Dafuer laeuft das aktive Snippet „OneFam Steuerhinweis Produktseite
   entfernen (ESTV-Vorgabe)", und „Steuern aktivieren" ist in WooCommerce bewusst
   aus. Der scheinbare Widerspruch zur PAngV steht als Pruefpunkt A3 in
   `behoerden-mwst-zoll.md` und loest sich mit Frage 7 an Konstanz. Ich habe das am
   02.09.2026 als Blocker gemeldet, weil ich aus dem Gesetz hergeleitet habe statt
   nachzulesen — **zum zweiten Mal dieselbe Falle** (siehe Punkt 4).
7. **`wp-json` taugt nicht, um `siteurl` zu bestimmen.** Es spiegelt das Schema der
   eigenen Anfrage zurück. Über HTTP gefragt meldet es `http://`, obwohl in der
   Datenbank `https://` steht. Ich habe daraus einen Fehler abgeleitet, den es nicht
   gab. Für `siteurl` und `home` in wp-admin nachsehen.
8. **Die REST-Schnittstelle fuer Snippets gibt es doch — korrigiert am 06.09.2026.**
   Der Satz „gibt es in dieser Fassung nicht" war eine Fehlmessung: ohne Nonce
   antwortet `/wp-json/code-snippets/v1/snippets` mit 403 `rest_cookie_invalid_nonce`
   und wirkt tot. Der Nonce steht im eingeloggten wp-admin auf jeder
   Snippet-Bearbeitungsseite in **`CODE_SNIPPETS.restAPI.nonce`** — nicht in
   `wpApiSettings`, das war der Irrweg. Lesen mit `GET .../snippets/<id>`, schreiben
   mit `POST` auf dieselbe Adresse und dem **vollstaendigen** Objekt (`name`, `desc`,
   `code`, `scope`, `active`, `priority`, `tags`); fehlt `active: true`, ist das
   Snippet danach aus. Am 06.09.2026 an Snippet 4 durchgespielt: geschrieben,
   nachgemessen, zurueckgesetzt. Der Editorweg (echter Mausklick, `cm.setSelection()`,
   echter Tastendruck) bleibt nur noch der Notnagel — programmatisch gesetzter Code
   wird dort weiterhin still verworfen. Danach IMMER die Zeichenlaenge nach dem
   Neuladen pruefen und die Live-Seite messen.
9. **Vor dem Selberbauen im Shop erst die Plugin-Liste ansehen.** Neun Stück, und
   zwei davon machen HTTPS. Ein gesetzter Haken heisst dabei nicht, dass die Regel
   auch geschrieben wurde.

---

10. **Variantenpreise stehen nicht im Quelltext der Produktseite.** Die Seiten
    liefern `data-product_variations="false"` — WooCommerce laedt die Varianten
    per AJAX nach, weil es zu viele sind (10 Groessen x bis zu 10 Farben). Wer im
    HTML nach Preisen greift, sieht nur den Hauptpreis und haelt das Produkt
    faelschlich fuer ungeprueft. **Richtig geht es ueber**
    `POST /?wc-ajax=get_variation` mit `product_id`, `attribute_size`,
    `attribute_colour` — Antwort enthaelt `display_price`. Am 24.09.2026 so 315×
    gemessen. Zweites Anzeichen, das man gratis mitbekommt: steht oben ein
    *einzelner* Preis statt einer Spanne, sind alle Varianten gleich teuer.

11. **Die Waehrung laesst sich von aussen nicht umschalten — aber CHF zu messen
    ist trotzdem einfach.** Weder `-b "wmc_current_currency=CHF"` noch ein
    Query-Parameter wirken; der Shop ueberschreibt beides. Die Cookie-Gegenprobe
    vom 01.09.2026 geht so nicht mehr.
    **Der richtige Weg ist der eingebaute Browser auf Labis Mac** — die Waehrung
    folgt zuerst der **Zeitzone**, und die steht dort auf `Europe/Zurich`. Frisches
    Profil, keine Cookies, Schweizer Leitung: der Shop setzt CHF von selbst.
    **Ein VPN ist dafuer nicht noetig** — am 24.09.2026 erwogen und als
    ueberfluessig verworfen, bevor es eingeschaltet wurde. `curl` aus der Sandbox
    hat dagegen weder Zeitzone noch Schweizer IP und bekommt darum immer EUR.
    Ein EUR-Wert von aussen bleibt trotzdem belastbar: waere der EUR-Festpreis
    weg, stuende dort 82,50 statt 69,99.

12. **Nicht jede Zahl auf einer Seite ist die, nach der sie aussieht.** Eine
    fremde Kritik las die „14" im Shop als Laenderzahl — es ist die 14-taegige
    Rueckgabefrist. Vor dem Uebernehmen einer fremden Beobachtung dieselbe Regel
    wie bei eigenen: erst pruefen, ob das Suchmuster das Richtige trifft.

## Der Vorbehalt über allen Zahlen

Die Ware startet in Teltow. Umsatzsteuerlich findet der Verkauf in **Deutschland**
statt. Ob dort Registrierungspflicht besteht, ist **nicht geklärt**.

Käme sie, wäre es nicht mit `supplier_vat_pct` getan — dann müsste auch der
**Umsatz netto** gerechnet werden, und `creditPoolForOrder` bekommt heute die
Bruttosumme als Ertrag. Für einen Hoodie nach Deutschland: Marge 44.09 → 36.62,
Pool 4.41 → 3.66 (−16,9 %). Der Preis, der die heutige Marge hielte, läge bei
CHF 91.20 statt 82.00.

**Bis eine belastbare Auskunft vorliegt bleibt alles wie es ist.** Das ist der
Stand, der sich belegen lässt.

---

## Zahlen, die man im Kopf haben sollte

- Ein normaler Monat kostet **CHF 224.08** an Fixkosten → rund **6 Bestellungen**,
  um ihn zu decken
- Infomaniak im Jahr: **CHF 162.88** (Hosting 141.50, onefam.ch 10.70,
  loco-motive.ch 10.68)
- Vercel, Supabase, Make und Airtable sind **derzeit kostenlos**
- zahls.ch laeuft im **FREE Plan**: keine Monatsgebuehr, 2,9 % + CHF 0.30 je
  Transaktion. Bisher einzige Belastung: EUR 0.63 auf Bestellung #4145
- Pool-Stand 2026: **0.00** — es gab noch keinen echten Verkauf über den Webhook
