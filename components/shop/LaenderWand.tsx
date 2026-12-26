'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import ShopBild from '@/components/shop/ShopBild';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import Button from '@/components/Button';
import type { KachelProdukt } from '@/lib/shop/typen';
import { kategoriePfad, type Locale } from '@/i18n/routing';
import { preisText } from '@/lib/shop/waehrung';
import { useWaehrung } from './useWaehrung';
import { WARTELISTE_ZIEL } from '@/lib/shop/warteliste';
import { WARTELISTE } from './WartelisteEintrag';

// "Nach Land shoppen" auf onefam.ch (21.11.2026): Suche, die Länder und Linien,
// die es schon gibt, und die Wunschwand mit allen übrigen Ländern samt
// Warteliste. Vorlage ist die Seite /shop-by-country/ des Shops (Router-Snippet
// 11); Texte und Länderliste sind von dort übernommen.
//
// DIE WARTELISTE BLEIBT IM SHOP (Snippet 18) und wird vom Browser DIREKT
// angesprochen, nicht über den Server von onefam.ch. Grund: Sie bremst
// Massen-Einträge je IP-Adresse (höchstens 8 in der Stunde). Liefe sie über
// onefam.ch, kämen alle Besucher von derselben Adresse — der Server von Vercel —
// und sperrten sich gegenseitig aus. Der Shop erlaubt den Zugriff von onefam.ch
// (am 21.11.2026 gemessen: Vorabfrage 200, Zähler und Ablehnung einer
// ungültigen Adresse kommen an). Bestätigungsmail, doppelte Bestätigung,
// Abmeldelink und Aufräumen nach 30 Tagen macht weiter Snippet 18.
//
// Was von der Vorlage abweicht:
//   - Die kaufbaren Länder stehen als grosse Karten mit Produktbild und Preis
//     ganz oben (im Shop: kleine Kacheln unter den Logo-Linien). Was man kaufen
//     kann, soll man zuerst sehen.
//   - Ein Suchfeld statt zwei. Das zweite gab es im Shop, weil das erste 650 px
//     über der Wand stand; hier rücken die Treffer beim Tippen nach oben.
//   - Kein "Mitentscheiden"-Schildchen auf jeder der rund 250 Kacheln; der Satz
//     über der Wand sagt es einmal.
//
// UMBAU AM 22.11.2026 (Labi nach drei Vorbildern von awwwards: "ja oval so wie du
// es vorschlägst, mach Punkt 2 und 3 gleich mit"):
//   1. Die Karte eines Landes zeigt das ZEICHEN GROSS, so wie es auf dem Stoff
//      sitzt, statt des ganzen Hoodies (lib/shop/zeichenbilder.ts). Vorher standen
//      vier fast gleiche schwarze Hoodies nebeneinander, das Zeichen rund 15 % der
//      Karte breit. Vorbild Thebe Magugu: jede Kollektion ist ein eigenes Ding.
//      Seit 04.12.2026 ist dieses Bild bei jedem Land ein Nahfoto des Sticks, kein
//      Ausschnitt aus dem Hoodie-Bild mehr (Grund und Quelle in zeichenbilder.ts).
//   2. Darunter drei ruhige Zeilen mit feinen Linien — Land und Preis, die Teile,
//      die Farben — wie auf der Länderseite und wie bei Unimatic. Vorher zwei
//      Zeilen, Preis und Teile in einem Satz.
//   3. Die Wunschwand ist eine nummerierte Namensliste statt eines Rasters aus
//      Kästchen (Vorbild Offform). Das Wort "Mitentscheiden" erscheint erst beim
//      Darüberfahren; am Telefon steht nur der Pfeil.
//      → Am 05.12.2026 abgelöst, siehe nächster Absatz.
//
// UMBAU AM 05.12.2026 (Labi: "Auf Stick-Kacheln umbauen", nach zwei Fassungen zur Ansicht
// "ich folge deiner Empfehlung"): Die Wunschwand ist ein RASTER AUS STICK-KACHELN, dieselben
// Nahfotos wie unter "Jetzt verfügbar", nur kleiner — 6 je Reihe ab 1024 px, 4 ab 768 px,
// 3 am Telefon; "Jetzt verfügbar" bleibt mit 4 und 2 je Reihe das Grössere.
//   - Warum nicht die Liste mit kleinem Stick-Bild (die zweite Fassung): Bei 40 x 50 px ist
//     vom Stick nichts zu erkennen, und um das beschnittene Bild stand ein schwacher Kasten.
//     Der Stick zeigt sich erst ab rund 110 px Breite.
//   - Warum das dem Entscheid vom 22.11. nicht widerspricht: Der war gegen ein Raster aus
//     KÄSTCHEN. Die Stick-Kacheln haben keinen Kasten, sie laufen oval aus.
//   - Das Wort "Mitentscheiden" und der Pfeil je Zeile sind mit der Liste entfallen; der
//     Satz über der Wand sagt es einmal, das Fenster der Warteliste trägt das Wort weiter.
//
// SEIT 06.12.2026 HAT JEDES LAND DER WAND EINE EIGENE SEITE (components/shop/WunschLand.tsx) mit
// dem Text, "was dieses Land ausmacht", und derselben Warteliste. Für die Wand heisst das:
//   - Die Kachel ist ein LINK auf diese Seite (<a href>), kein Knopf mehr. Ein gewöhnlicher Klick
//     öffnet weiter das Fenster der Warteliste — der eine Klick bis zum Eintrag bleibt. Der Link
//     ist für alles andere da: Suchmaschinen (sie finden die 239 Seiten nur über Links), neuer
//     Tab, Lesegeräte, abgeschaltetes JavaScript. Im Fenster führt "Mehr über …" auf die Seite.
//   - ALLE Länder stehen im ausgelieferten HTML; was eingeklappt nicht zu sehen ist, ist nur
//     ausgeblendet (hidden). Vorher standen dort die ersten 24, und Links auf die übrigen 215
//     gab es für eine Suchmaschine nicht. Die Bilder laden weiter erst beim Hinscrollen
//     (loading="lazy").
//   - SEIT 26.12.2026 TRÄGT EINE AUSGEBLENDETE KACHEL KEIN BILD: Name und Link stehen weiter im
//     HTML, das Bild kommt erst dazu, wenn die Kachel zu sehen ist ("Alle zeigen" oder Suche).
//     Der Satz "ein ausgeblendetes Bild wird nicht geholt" stimmte nur MIT JavaScript. Ohne
//     JavaScript beachtet kein Browser loading="lazy" (so steht es in der Vorgabe für HTML, damit
//     sich niemand über das Nachladen beobachten lässt): Er holte alle 246 Kacheln auf einmal,
//     12,3 MB in 259 Abrufen — für 222 Kacheln, die ohne JavaScript gar nicht aufzuklappen sind.
//     Und so viele Abrufe auf einmal hält die Verbindung zu Vercel oft nicht aus: Am 26.12.2026
//     riss sie in 6 von 23 Aufrufen der Seite ohne JavaScript mitten im Laden ab (Chrome meldet
//     ERR_CONNECTION_RESET, ohne Ankündigung des Servers), 64 bis 118 Bilder kamen nicht an, bis
//     zu 18 davon sichtbare; mit einem zweiten Programm 4 von 20, dieselben Dateien von GitHub
//     0 von 22. Ohne JavaScript holt niemand ein Bild neu — die Fläche blieb leer.
//     Mit JavaScript ändert sich nichts: Das Bild einer ausgeblendeten Kachel wurde auch vorher
//     nie geholt. Messwerte und Skripte: docs/stand.md, Abschnitt vom 26.12.2026.
//   - Fehlt der Text eines Landes in dieser Sprache, bleibt die Kachel ein Knopf wie bisher.
//
// SEIT 06.12.2026 heisst die Überschrift über den Ländern mit Produkten "Die Kollektionen"
// statt "Jetzt verfügbar" (messages, shop_laender.jetzt): Bestellt werden kann nur noch, was
// gerade zur Vorbestellung offen ist (lib/shop/vorbestellung.ts) — "verfügbar" stimmte für
// die übrigen nicht mehr. Die Adresse der Warteliste (WARTELISTE) steht seither in
// WartelisteEintrag.tsx, weil auch die Produktseite sie braucht.
//   - Gemessen am 05.12.2026: bei 1440 px Kachel 210 x 262,5 px, bei 390 px 111,3 x 139,2 px;
//     die 24 eingeklappten Kacheln wiegen 1 080 696 Bytes und laden erst beim Hinscrollen
//     (vorher 24 runde Kacheln zu je rund 8 KB).
//
// SEIT 21.12.2026 ZEIGT DAS FENSTER DER WARTELISTE DAS ZEICHEN GROSS (Labi: "sieht nicht nochmal das
// Motiv in der richtigen Grösse oder gross nochmal vor sich. Es geht irgendwie so unter. Und auf dem
// Handy ist es sowieso dann schwierig zu sehen"). Vorher stand im Fenster nur Text: Wer ein Land
// antippte, sah das Gesicht, für das er sich eintrug, gar nicht mehr — am Telefon ist die Kachel
// 111 px breit, das Gesicht darin rund 65 px.
//   - Ab 768 px steht das Zeichen links neben dem Text, ganz und mit seinem ovalen Auslauf wie auf
//     der Seite des Landes. Das Fenster ist dafür breiter (bis 54rem statt 30rem).
//   - Am Telefon steht es über dem Text und ist um 1,3 vergrössert: Das Gesicht sitzt in allen 250
//     Kacheln zwischen 19,5 und 78 % der Breite und zwischen 20,4 und 79,2 % der Höhe (gemessen am
//     21.12.2026 am Garn jeder Datei). Bei 1,3 bleiben 11,5–88,5 % zu sehen — kein Gesicht wird
//     angeschnitten, und der leere Stoff darum kostet keine Höhe. Der Rand des Ausschnitts läuft
//     über eine Maske weich aus, damit kein Kasten entsteht.
//   - Das Bild nimmt am Telefon, was an Höhe übrig bleibt (höchstens 19rem, mindestens 9.5rem):
//     E-Mail-Feld und Knopf sollen ohne Scrollen zu sehen sein. Deshalb ist das Fenster dort eine
//     Spalte, in der nur das Bild nachgibt, und darf fast den ganzen Bildschirm hoch werden.
//   - Geladen wird die grosse Kachel (public/shop/zeichen/<id>.webp, 144–247 KB) erst beim Öffnen.
//     Bis sie da ist, steht die kleine aus der Wand dahinter — die hat der Browser schon.
//   - Die Karten "Bald verfügbar" (Logo White, Logo Pink) haben kein Stick-Bild; sie zeigen im
//     Fenster ihr Kartenbild (WandLand.bild).

/**
 * Die kleinen Fassungen der Stick-Kacheln für die Wunschwand: public/shop/zeichen/klein/<id>.webp,
 * 400 x 500, WebP Qualität 72, im Mittel 44 KB (die grossen in public/shop/zeichen/ wiegen 144–247 KB
 * und wären für 246 Länder 47 MB). Gemacht mit tools/zeichen-klein.py aus der grossen Kachel; wer eine
 * grosse Kachel ersetzt, lässt das Werkzeug danach für dieses Land laufen.
 *
 * BIS 05.12.2026 zeigte die Wand je Land eine runde Kachel mit dem flachen Motiv (176 x 176, rund 8 KB):
 * aus dem alten Shop (/wp-content/uploads/onefam-assets/collections/<id>.webp), und für 47 Länder eine
 * eigene aus public/shop/kacheln/ (Liste EIGENE_KACHEL) — Kokosinseln und Russland (24.11.2026) sowie
 * 45 Länder, bei denen die Shop-Kachel eine ältere Fassung des Designers zeigte (25.11.2026, gemessen
 * gegen die EPS, ~/Projekte/onefam-material/designs/gesichter-nach-land/LIESMICH.md). Liste und
 * ausführliche Begründung stehen in Git bis Commit 9de3089.
 * Die 47 Dateien in public/shop/kacheln/ sind am 05.12.2026 GELÖSCHT (369 444 Bytes, in Git bis Commit
 * 9614c2e), auf Labis Auftrag und nach Prüfung, dass nichts mehr auf sie zeigt: kein Verweis im Code,
 * keiner im gebauten Stand, keiner in den Abzügen der Shop-Snippets vom 20.–24.11.2026; die
 * Wartelisten-Mail des Shops (Snippet 18) ist reiner Text (text/plain) und kann kein Bild einbinden.
 * Nicht nachgelesen sind die Snippets im Shop selbst (wp-admin war abgemeldet); laut docs/stand.md ist
 * seit dem 25.11. keins geändert worden. Die Adressen /shop/kacheln/<id>.webp antworten seither mit 404.
 * Wer wieder runde Kacheln braucht, holt sie aus Git zurück (Stand 25.11.2026) oder macht sie neu aus
 * dem transparenten Satz in ~/Projekte/onefam-material/designs/gesichter-nach-land/.
 */
const ZEICHEN_KLEIN = '/shop/zeichen/klein';

/** Ab so vielen Einträgen plant OneFam die Auflage — derselbe Wert wie im Shop (WZIEL). */
const ZIEL = WARTELISTE_ZIEL;
/** Erst ab so vielen bestätigten Einträgen wird der Stand gezeigt — wie im Shop. */
const STAND_AB = 10;
/**
 * Eingeklappt zeigt die Wand so viele Länder. Muss durch 3, 4 und 6 teilbar sein
 * (das Raster steht in drei, vier oder sechs Spalten), sonst bleibt in der letzten
 * Reihe eine Lücke. Bis 05.12.2026 war es eine Liste in einer, zwei oder drei Spalten.
 * Ausgeklappt wären es am Telefon 82 Reihen; gesucht wird ohnehin das eigene Land.
 */
const ZEIGEN = 24;

export type Linie = {
  slug: string;
  name: string;
  bild: string;
  /** Das Zeichen gross auf dem Stoff (lib/shop/zeichenbilder.ts); fehlt es, steht das Produktbild im Kasten. */
  zeichen?: string | null;
  produkte: KachelProdukt[];
};
export type WandLand = {
  id: string;
  en: string;
  name: string;
  satz: string;
  /** Der Name in den übrigen Sprachen der Seite, nur für die Suche — siehe `trifft`. */
  auch?: string[];
  /**
   * Gibt es für dieses Land in dieser Sprache eine eigene Seite (seit 06.12.2026,
   * components/shop/WunschLand.tsx)? Dann ist die Kachel ein Link dorthin.
   */
  seite?: boolean;
  /**
   * Eigenes Bild für das Fenster der Warteliste statt der Stick-Kachel — nur die Karten
   * "Bald verfügbar" setzen es (seit 21.12.2026, Kopfkommentar).
   */
  bild?: string;
};
export type BaldKarte = { en: string; bild: string };

/** "Türkei" → "turkei": Akzente weg, damit die Suche auch ohne sie trifft. */
function ohneAkzente(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}
/** "Türkei" → "tuerkei": wer keine Umlaute tippt, schreibt genau so. Beide Wege gibt es im Shop seit 08.09.2026. */
function umlauteAus(s: string) {
  return s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/å/g, 'aa').trim();
}
/**
 * Gesucht wird im Namen der Seitensprache, im englischen UND (seit 21.12.2026) in den Namen der
 * übrigen Sprachen der Seite (`auch`). Vorher fand "Suisse" auf der deutschen Seite nichts, "Suiza"
 * auch nicht — wer aus der Romandie kommt und die deutsche Seite offen hat, tippt sein Land trotzdem
 * so, wie er es nennt. Gezeigt wird weiter nur der Name der Seitensprache. Italienisch gibt es auf
 * der Seite nicht, also auch hier nicht ("Svizzera" findet nichts).
 */
function trifft(suche: string, ...namen: string[]) {
  if (!suche.trim()) return true;
  const a = ohneAkzente(suche);
  const b = umlauteAus(suche);
  return namen.some((n) => ohneAkzente(n).includes(a) || umlauteAus(n).includes(b));
}

/**
 * DIE KARTEN EINER REIHE TEILEN SICH IHRE VIER ZEILEN — Bild, Name mit Preis, Teile, Farben (CSS subgrid).
 * So sitzen die feinen Linien nebeneinander liegender Karten immer auf gleicher Höhe.
 *
 * Warum (05.12.2026, Labis Bildschirmfoto vom Telefon: "die Linien sind nicht auf einer Linie"): Jede Karte
 * war ein eigener Block. Brach in einer Karte der Preis unter den Namen um ("Afghanistan", "Argentinien")
 * und in der Nachbarkarte nicht ("Albanien", "Andorra"), sassen alle Linien darunter 24 px versetzt.
 * Gemessen an 256 Reihen (10 Breiten von 360 bis 1440 px, 4 Sprachen, CHF und EUR): 37 Reihen versetzt,
 * auf dem Telefon bei den Ländern und bei 1024–1100 px bei den Logo-Karten. Am 04.12. fiel es nicht auf,
 * weil nur bei 375 px in CHF geprüft wurde — dort brechen zufällig alle vier gleich um.
 *
 * Dazu gehört unten in der Karte die Regel "schmale Karte = untereinander" (@container): Sie sorgt dafür,
 * dass der Preis in einer Reihe nicht mal neben, mal unter dem Namen steht. Das Unterraster ist das Netz
 * darunter, falls ein Name umbricht (kommende Länder wie "Vereinigte Arabische Emirate").
 *
 * Der Reihenabstand kommt deshalb als Aussenabstand der Karte (mb-10) und nicht mehr als gap-y-10 des
 * Rasters: Ein Zeilenabstand des Rasters läge auch ZWISCHEN den vier Zeilen einer Karte. Das Raster
 * nimmt den letzten Abstand mit -mb-10 wieder weg (KARTEN_RASTER).
 * Die Karte selbst darf KEIN @container sein: Ein Element mit Grössen-Eingrenzung ist kein Unterraster mehr.
 * Browser ohne subgrid (vor Safari 16, Chrome 117) zeigen die Karten wie bisher als einzelne Blöcke.
 */
const KARTE_ZEILEN = 'row-span-4 grid grid-rows-subgrid';
const KARTEN_RASTER = 'mt-6 -mb-10 grid grid-cols-2 gap-x-5 lg:grid-cols-4';

function LinienKarte({ linie, locale }: { linie: Linie; locale: Locale }) {
  const t = useTranslations('shop_laender');
  const tSeiten = useTranslations('shop_seiten');
  const waehrung = useWaehrung();

  // "Hoodie · Sweater · Shirt": das letzte Wort jedes Produktnamens, wie in PreisZeile.
  const arten = linie.produkte.map((p) => p.name.trim().split(/\s+/).pop()).join(' · ');
  const farben = linie.produkte.map((p) => p.farben);
  const meiste = Math.max(...farben);

  // Der günstigste Preis der Linie. Die Währung kennt erst der Browser (Zeitzone);
  // in EUR nur, wenn jedes Teil einen Festpreis hat — sonst lieber keiner als ein falscher.
  let preis: string | null = null;
  if (waehrung === 'CHF') {
    preis = preisText(Math.min(...linie.produkte.map((p) => p.chf)), 'CHF', locale);
  } else if (waehrung === 'EUR' && linie.produkte.every((p) => p.eur != null)) {
    preis = preisText(Math.min(...linie.produkte.map((p) => p.eur as number)), 'EUR', locale);
  }

  return (
    <li className={`${KARTE_ZEILEN} mb-10`}>
      <Link href={kategoriePfad(locale, linie.slug)} className={`group ${KARTE_ZEILEN}`}>
        {linie.zeichen ? (
          // Kein Kasten, keine Fläche: Das Bild ist am Rand durchsichtig und steht direkt auf der Seite.
          <div className="relative aspect-[4/5] w-full">
            <ShopBild
              src={linie.zeichen}
              alt={linie.name}
              fill
              unoptimized
              className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-bg">
            {linie.bild && (
              <ShopBild
                src={linie.bild}
                alt={linie.name}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            )}
          </div>
        )}
        {/* Drei Zeilen, durch feine Linien getrennt.
            SCHMALE KARTE = UNTEREINANDER, BREITE = NEBENEINANDER (seit 05.12.2026, @container): Ist die Karte
            schmaler als 17rem (272 px: Telefon rund 155–190 px, vier Spalten bei 1024–1230 px), steht der Preis
            immer unter dem Namen; ab 17rem daneben. "OneFam Logo" und "desde CHF 40.00" brauchen zusammen rund
            260 px. Vorher entschied flex-wrap je Karte für sich, und in derselben Reihe stand der Preis mal
            daneben, mal darunter (Begründung und Messung über KARTE_ZEILEN). */}
        <div className="@container mt-4">
          <div className="flex flex-col gap-y-1 @[17rem]:flex-row @[17rem]:flex-wrap @[17rem]:items-baseline @[17rem]:justify-between @[17rem]:gap-x-3">
            <h3 className="font-serif text-xl font-normal text-primary sm:text-2xl">{linie.name}</h3>
            {/* Feste Mindesthöhe: der Preis erscheint erst mit der Währung und soll nichts verschieben. */}
            <p className="min-h-[1.25rem] font-body text-sm text-primary" aria-live="polite">
              {preis ? tSeiten('ab_preis', { preis }) : ' '}
            </p>
          </div>
        </div>
        <p className="mt-3 border-t border-white/10 pt-3 font-body text-sm text-secondary">{arten}</p>
        {/* Dieselbe Regel für Farben und "Ansehen": unter 13rem (208 px) untereinander. Am Telefon passte
            "9 Farben" neben "Ansehen", "bis 10 Farben" nicht — in 12 der 256 gemessenen Reihen gemischt. */}
        <div className="@container mt-3 border-t border-white/10 pt-3 font-body text-sm">
          <div className="flex flex-col gap-y-1 @[13rem]:flex-row @[13rem]:flex-wrap @[13rem]:items-center @[13rem]:justify-between @[13rem]:gap-x-3">
            <span className="text-secondary">
              {farben.every((f) => f === meiste) ? tSeiten('farben', { n: meiste }) : t('farben_bis', { n: meiste })}
            </span>
            <span className="text-gold underline-offset-4 group-hover:underline">{t('ansehen')} →</span>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function LaenderWand({
  verfuegbar,
  linien,
  bald,
  wand,
  teilenUrl,
}: {
  verfuegbar: (Linie & { en: string; auch?: string[] })[];
  linien: Linie[];
  bald: BaldKarte[];
  wand: WandLand[];
  teilenUrl: string;
}) {
  const t = useTranslations('shop_laender');
  const tWarte = useTranslations('waitlist');
  const locale = useLocale() as Locale;

  const [suche, setSuche] = useState('');
  const [offen, setOffen] = useState(false);

  // Das Fenster der Warteliste
  const fenster = useRef<HTMLDialogElement>(null);
  const [wunsch, setWunsch] = useState<WandLand | null>(null);
  const [email, setEmail] = useState('');
  const [zustand, setZustand] = useState<'frei' | 'sendet' | 'ok' | 'fehler'>('frei');
  const [bestaetigt, setBestaetigt] = useState<number | null>(null);
  const [kopiert, setKopiert] = useState(false);
  // Ist die grosse Kachel im Fenster geladen? Bis dahin steht die kleine dahinter (Kopfkommentar, 21.12.2026).
  const [grossDa, setGrossDa] = useState(false);

  const treffer = useMemo(
    () => wand.filter((l) => trifft(suche, l.name, l.en, ...(l.auch ?? []))),
    [wand, suche],
  );
  const trefferVerfuegbar = useMemo(
    () => verfuegbar.filter((l) => trifft(suche, l.name, l.en, ...(l.auch ?? []))),
    [verfuegbar, suche],
  );
  const sucht = suche.trim() !== '';
  // Eingeklappt sind nur die ersten ZEIGEN zu sehen; im HTML stehen alle (Kopfkommentar, 06.12.2026) —
  // seit 26.12.2026 mit Name und Link, aber ohne Bild, solange sie ausgeblendet sind.
  const eingeklappt = !sucht && !offen;
  // Die Nummer eines Landes ist sein Platz in der ganzen Liste — sie bleibt beim Suchen dieselbe.
  const nummer = useMemo(() => new Map(wand.map((l, i) => [l.id, String(i + 1).padStart(2, '0')])), [wand]);

  function oeffnen(land: WandLand) {
    setWunsch(land);
    setEmail('');
    setZustand('frei');
    setBestaetigt(null);
    setKopiert(false);
    setGrossDa(false);
    fenster.current?.showModal();
  }

  // Stand der Warteliste für das gewählte Land. Scheitert die Abfrage, bleibt es
  // beim Satz ohne Zahl — das Fenster funktioniert trotzdem.
  useEffect(() => {
    if (!wunsch) return;
    let aktuell = true;
    fetch(`${WARTELISTE}/count?country=${encodeURIComponent(wunsch.en)}`)
      .then((r) => r.json())
      .then((j: { ok?: boolean; confirmed?: number }) => {
        if (aktuell && j?.ok && typeof j.confirmed === 'number') setBestaetigt(j.confirmed);
      })
      .catch(() => {});
    return () => {
      aktuell = false;
    };
  }, [wunsch]);

  async function eintragen(ereignis: React.FormEvent) {
    ereignis.preventDefault();
    if (!wunsch) return;
    setZustand('sendet');
    try {
      const antwort = await fetch(WARTELISTE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // `country` ist der englische Name — unter ihm führt der Shop die Liste.
        body: JSON.stringify({ email, country: wunsch.en, lang: locale }),
      });
      const daten = (await antwort.json().catch(() => null)) as { ok?: boolean } | null;
      setZustand(antwort.ok && daten?.ok === true ? 'ok' : 'fehler');
    } catch {
      setZustand('fehler');
    }
  }

  const teilenText = wunsch ? `${t('teilen_text', { land: wunsch.satz })} ${teilenUrl}` : '';
  const kannTeilen = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const teilKnopf =
    'rounded-full border border-white/25 px-4 py-2 font-body text-xs text-primary transition-colors hover:border-white/50';

  return (
    <>
      <label className="mt-6 block max-w-[31rem]">
        <span className="sr-only">{t('suche')}</span>
        <input
          type="search"
          value={suche}
          onChange={(e) => setSuche(e.target.value)}
          placeholder={t('suche')}
          autoComplete="off"
          className="w-full rounded-[4px] border border-white/20 bg-transparent px-4 py-3 font-body text-primary placeholder:text-faint focus:border-gold focus:outline-none"
        />
      </label>

      {/* Jetzt verfügbar */}
      {trefferVerfuegbar.length > 0 && (
        <section id="jetzt" className="scroll-mt-20 pt-10 md:pt-12">
          <h2 className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] font-normal text-primary">{t('jetzt')}</h2>
          <ul className={KARTEN_RASTER}>
            {trefferVerfuegbar.map((l) => (
              <LinienKarte key={l.slug} linie={l} locale={locale} />
            ))}
          </ul>
        </section>
      )}

      {/* Signature — beim Suchen ausgeblendet: gesucht wird ein Land, und die Treffer sollen nicht darunter liegen. */}
      {!sucht && (linien.length > 0 || bald.length > 0) && (
        <section id="signature" className="scroll-mt-20 pt-14 md:pt-20">
          <h2 className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] font-normal text-primary">
            {t('signature_titel')}
          </h2>
          <p className="mt-3 max-w-[31rem] font-body leading-[1.75] tracking-[0.012em] text-secondary">
            {t('signature_text')}
          </p>
          <ul className={KARTEN_RASTER}>
            {linien.map((l) => (
              <LinienKarte key={l.slug} linie={l} locale={locale} />
            ))}
            {bald.map((b) => (
              // Belegt dieselben vier Zeilen wie eine Karte mit Preis, sonst steckte sie allein in der
              // Bildzeile und zöge diese für die ganze Reihe auf. Selbst kein Unterraster: Sie hat keine Linien.
              <li key={b.en} className="row-span-4 mb-10">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => oeffnen({ id: b.en, en: b.en, name: b.en, satz: b.en, bild: b.bild })}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-bg">
                    <ShopBild src={b.bild} alt={b.en} fill unoptimized className="object-cover opacity-80" />
                    <span className="absolute left-3 top-3 rounded-full bg-bg/85 px-3 py-1 font-body text-[11px] uppercase tracking-[0.14em] text-primary">
                      {t('bald')}
                    </span>
                  </div>
                  <span className="mt-4 block font-serif text-2xl font-normal text-secondary group-hover:text-primary">
                    {b.en}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Alle Länder */}
      <section id="laender" className="scroll-mt-20 pt-14 md:pt-20">
        <h2 className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] font-normal text-primary">{t('alle')}</h2>
        <p className="mt-3 max-w-[31rem] font-body leading-[1.75] tracking-[0.012em] text-secondary">
          {t('alle_text')}
        </p>

        {treffer.length === 0 && trefferVerfuegbar.length === 0 ? (
          <p className="mt-8 font-body text-secondary">{t('kein_treffer')}</p>
        ) : (
          // Raster aus Stick-Kacheln (Umbau vom 05.12.2026, Kopfkommentar). Kein Kasten: Das Bild läuft
          // oval aus und steht direkt auf der Seite, wie unter "Jetzt verfügbar".
          <ol className="mt-6 grid grid-cols-3 gap-x-3 gap-y-7 md:grid-cols-4 md:gap-x-5 lg:grid-cols-6">
            {treffer.map((l, i) => {
              const Kachel = l.seite ? 'a' : 'button';
              // Eine ausgeblendete Kachel trägt kein Bild (Kopfkommentar, 26.12.2026): Ohne JavaScript
              // holte der Browser sonst alle 246 auf einmal, und die Verbindung riss dabei oft ab.
              const versteckt = eingeklappt && i >= ZEIGEN;
              return (
              <li key={l.id} className={versteckt ? 'hidden' : undefined}>
                <Kachel
                  {...(l.seite ? { href: kategoriePfad(locale, l.id) } : { type: 'button' as const })}
                  aria-haspopup="dialog"
                  onClick={(e: React.MouseEvent) => {
                    // Mit Zusatztaste oder mittlerer Taste will jemand die Seite des Landes in einem
                    // neuen Tab — das bleibt dem Browser überlassen. Sonst öffnet das Fenster.
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    oeffnen(l);
                  }}
                  className="group block w-full text-left"
                >
                  <span className="relative block aspect-[4/5] w-full">
                    {!versteckt && (
                      <ShopBild
                        src={`${ZEICHEN_KLEIN}/${l.id}.webp`}
                        alt=""
                        fill
                        unoptimized
                        loading="lazy"
                        className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    )}
                  </span>
                  <span className="flex items-baseline gap-2 border-t border-white/10 pt-2">
                    {/* Am Telefon ohne Nummer und in 13 px: Die Spalte ist dort 111 px breit, mit Nummer blieben
                        dem Namen 88 px, und "Äquatorialguinea" oder "Aserbaidschan" wurden getrennt (gemessen
                        am 05.12.2026 bei 390 px). Lange Namen brechen um oder werden getrennt, nie abgeschnitten. */}
                    <span aria-hidden="true" className="flex-none font-body text-[11px] tabular-nums text-faint max-md:hidden">
                      {nummer.get(l.id)}
                    </span>
                    <span className="min-w-0 hyphens-auto break-words font-body text-[13px] leading-snug text-primary transition-colors group-hover:text-gold md:text-base">
                      {l.name}
                    </span>
                  </span>
                </Kachel>
              </li>
              );
            })}
          </ol>
        )}

        {!sucht && !offen && treffer.length > ZEIGEN && (
          <p className="mt-8">
            <Button type="button" variant="secondary" onClick={() => setOffen(true)}>
              {t('mehr', { n: treffer.length })}
            </Button>
          </p>
        )}
      </section>

      {/* Fenster der Warteliste — seit 21.12.2026 mit dem Zeichen gross (Kopfkommentar).
          Am Telefon eine Spalte: Bild oben, Text darunter; nur das Bild gibt nach, wenn die Höhe nicht reicht.
          Ab 768 px zwei Spalten: Bild links, Text rechts.
          outline-none: Safari zeichnete beim Öffnen einen blauen Fokusrahmen um das ganze Fenster — der Fokus liegt
          dann auf dem Fenster selbst, und WebKit zeigt das an (am 21.12.2026 in WebKit gemessen, auf dem iPhone und
          am Mac, auch auf der Live-Seite; Chrome zeigt ihn nicht). Die Knöpfe und das Feld im Fenster behalten
          ihren Fokusrahmen. */}
      <dialog
        ref={fenster}
        onClose={() => setWunsch(null)}
        onClick={(e) => {
          // Klick auf den abgedunkelten Rand schliesst — der Rand ist das dialog-Element selbst.
          if (e.target === fenster.current) fenster.current?.close();
        }}
        className="m-auto max-h-[calc(100dvh-1rem)] w-[min(92vw,30rem)] rounded-[4px] border border-white/15 bg-bg p-0 text-primary outline-none backdrop:bg-black/75 md:w-[min(92vw,54rem)]"
      >
        {wunsch && (
          <div className="relative flex max-h-[calc(100dvh-1rem-2px)] flex-col overflow-y-auto md:grid md:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]">
            {/* Beim Öffnen liegt der Fokus auf dem Fenster selbst (es ist in dem Augenblick noch leer), nicht
                auf dem E-Mail-Feld. Das soll so bleiben: Sonst führe am Telefon sofort die Tastatur über das Bild.
                Der Schliessknopf steht als Erstes, damit die Tabulatortaste zuerst bei ihm ankommt. */}
            <button
              type="button"
              onClick={() => fenster.current?.close()}
              aria-label={t('schliessen')}
              className="absolute right-2 top-2 z-10 px-3 py-2 font-body text-lg text-secondary hover:text-primary"
            >
              ✕
            </button>

            {/* Das Zeichen. flex-[0_1_19rem]: so hoch wie 19rem, wenn Platz ist, sonst kleiner bis 9.5rem. */}
            <div className="relative min-h-[9.5rem] flex-[0_1_19rem] md:my-7 md:ml-7 md:min-h-[26rem] md:flex-none">
              {wunsch.bild ? (
                <div className="absolute inset-y-4 left-1/2 aspect-[4/5] -translate-x-1/2 overflow-hidden rounded-[4px] md:inset-0 md:left-0 md:aspect-auto md:translate-x-0">
                  <ShopBild src={wunsch.bild} alt={wunsch.name} fill unoptimized className="object-cover" />
                </div>
              ) : (
                // Zwei Masken ineinander, eine je Richtung: Der Ausschnitt läuft an allen vier Seiten über 8 % weich
                // aus. Jedes Gesicht bleibt mindestens 10,4 % vom Rand des Ausschnitts weg (Kopfkommentar), wird
                // also nirgends blasser. Eine einzelne ovale Maske ginge nicht: Sie blendete die äusseren Enden
                // der Brauen aus (am 21.12.2026 so gesehen). Ab 768 px ohne Vergrösserung und ohne Maske.
                <div className="absolute inset-y-0 left-1/2 aspect-[4/5] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent,#000_8%,#000_92%,transparent)] md:inset-0 md:left-0 md:aspect-auto md:translate-x-0 md:[mask-image:none]">
                  <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] md:overflow-visible md:[mask-image:none]">
                    {/* Das kleine Vorschaubild liegt auf diesem Feld, nicht auf dem Bild selbst (seit 25.12.2026):
                        Ein Bild des Shops ist unsichtbar, bis es geladen ist (lib/shop/bildwache.ts), und sein
                        eigener Hintergrund wäre mit versteckt. Vergrösserung und Lage sind dieselben wie vorher. */}
                    <div
                      className="absolute inset-0 scale-[1.3] bg-contain bg-center bg-no-repeat md:scale-100"
                      style={grossDa ? undefined : { backgroundImage: `url(${ZEICHEN_KLEIN}/${wunsch.id}.webp)` }}
                    >
                      <ShopBild
                        key={wunsch.id}
                        src={`/shop/zeichen/${wunsch.id}.webp`}
                        alt={t('wunsch_bild_alt', { name: wunsch.name })}
                        fill
                        unoptimized
                        onLoad={() => setGrossDa(true)}
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex-none px-5 pb-6 pt-3 md:self-center md:px-9 md:py-9">
              <p className="font-body text-xs font-medium uppercase tracking-[0.22em] text-gold">
                {t('mitentscheiden')}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-primary md:mt-3">{wunsch.name}</h2>
              {/* Am Telefon 15 px und engere Abstände: Jede Zeile, die der Text spart, bekommt das Bild darüber.
                  Nach dem Eintrag entfällt der Satz ("Trag dich ein …" ist dann erledigt, darunter steht, was als
                  Nächstes zu tun ist). Mit ihm scrollte das Fenster am Telefon um 63 px, und der letzte Link war
                  abgeschnitten (gemessen am 21.12.2026 bei 390 x 664 px). */}
              {zustand !== 'ok' && (
                <p className="mt-3 font-body text-[15px] leading-[1.6] text-secondary md:mt-4 md:text-base md:leading-[1.7]">
                  {t('dialog_intro', { land: wunsch.satz })}
                </p>
              )}
              {wunsch.seite && (
                <p className="mt-3 font-body text-sm">
                  <Link
                    href={kategoriePfad(locale, wunsch.id)}
                    className="text-gold underline-offset-4 hover:underline"
                  >
                    {t('mehr_land', { land: wunsch.satz })} →
                  </Link>
                </p>
              )}
              <p className="mt-3 font-body text-sm text-faint" aria-live="polite">
                {bestaetigt != null && bestaetigt >= STAND_AB
                  ? t('stand', { n: bestaetigt, ziel: ZIEL })
                  : t('ziel', { ziel: ZIEL })}
              </p>

              {zustand !== 'ok' ? (
                <form onSubmit={eintragen} className="mt-5 flex flex-col gap-3 md:mt-6">
                  <label>
                    <span className="sr-only">{t('email')}</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('email')}
                      autoComplete="email"
                      className="w-full rounded-[4px] border border-white/20 bg-transparent px-4 py-3 font-body text-primary placeholder:text-faint focus:border-gold focus:outline-none"
                    />
                  </label>
                  <Button type="submit" disabled={zustand === 'sendet'} className="w-full disabled:cursor-wait disabled:opacity-60">
                    {t('knopf', { land: wunsch.satz })}
                  </Button>
                  {/* Derselbe Hinweis wie an der Warteliste der Startseite. */}
                  <p className="font-body text-xs text-faint">{tWarte('hinweis')}</p>
                  {zustand === 'fehler' && (
                    <p className="font-body text-sm text-secondary" role="alert">
                      {t('fehler')}
                    </p>
                  )}
                </form>
              ) : (
                <div className="mt-6">
                  <p className="font-body text-primary" role="status">
                    {t('ok')}
                  </p>
                  <p className="mt-6 font-body text-sm text-secondary">{t('teilen_titel', { land: wunsch.satz })}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      className={teilKnopf}
                      target="_blank"
                      rel="noopener noreferrer"
                      href={`https://wa.me/?text=${encodeURIComponent(teilenText)}`}
                    >
                      {t('whatsapp')}
                    </a>
                    {kannTeilen && (
                      <button
                        type="button"
                        className={teilKnopf}
                        onClick={() => navigator.share({ text: teilenText, url: teilenUrl }).catch(() => {})}
                      >
                        {t('teilen')}
                      </button>
                    )}
                    <button
                      type="button"
                      className={teilKnopf}
                      onClick={() =>
                        navigator.clipboard
                          .writeText(teilenUrl)
                          .then(() => setKopiert(true))
                          .catch(() => {})
                      }
                    >
                      {kopiert ? t('kopiert') : t('kopieren')}
                    </button>
                  </div>
                  {linien.length > 0 && (
                    <p className="mt-6 border-t border-white/10 pt-5 font-body text-sm text-secondary">
                      <a
                        href="#signature"
                        onClick={() => fenster.current?.close()}
                        className="text-gold underline-offset-4 hover:underline"
                      >
                        {t('bis_dahin')} →
                      </a>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
