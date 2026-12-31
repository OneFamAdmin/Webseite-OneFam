'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import ShopBild, { ShopBildSchlicht } from '@/components/shop/ShopBild';
import Link from 'next/link';
import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import Button from '@/components/Button';
import { BRAND_GRADIENT_CTA } from '@/lib/brand';
import { ZAHLARTEN_BILDER } from '@/lib/shop/kasse';
import { merkeKorbAnzahl } from '@/lib/shop/korbZaehler';
import type { Produkt, Warenkorb } from '@/lib/shop/typen';
import { type KaufWechsel, type Kaufstand, datumText, heuteImShop, kaufstandAm } from '@/lib/shop/vorbestellung';
import { preisText } from '@/lib/shop/waehrung';
import { useWaehrung } from './useWaehrung';
import VorbestellHinweis from './VorbestellHinweis';
import WartelisteEintrag from './WartelisteEintrag';

// Produktseite auf onefam.ch (Probeaufbau 20.11.2026, umgebaut am 21.11.2026).
//
// Inhaltlich wie die heutige Seite im Shop: Farbe, Grösse, Galerie je Farbe,
// Preis in CHF oder EUR. Farben als Bildchen statt als Klappliste — das Bildchen
// ist das freihängende Teil in genau dieser Farbe. Ein gemalter Farbpunkt wäre
// eine Behauptung über den Farbton; das Foto zeigt ihn.
//
// Die Galerie wechselt mit der Farbe. Die Grösse wird bewusst NICHT
// vorausgewählt: Wer nicht wählt, bestellt sonst die erste Grösse der Liste —
// und für Lieferungen in die Schweiz gibt es kein Rückgaberecht bei falsch
// gewählter Grösse.
//
// UMBAU VOM 21.11.2026 — Vorbilder von awwwards.com, von Labi so freigegeben
// (Almada Label für den Aufbau, Kindred of Ireland für "auf Bestellung" und die
// Reiter). Anlass war die Durchsicht vom selben Tag, gemessen bei 412 × 800 px:
// Preis ab 790 px, Kaufknopf ab 1246 px (zweiter Bildschirm), Grössentabelle ab
// 2427 px am Seitenende.
//
//   1. Titel kleiner (28–34 px statt bis 46 px). Fünf Referenzshops liegen bei
//      13,5–32 px (docs/REFERENZ-shopdesign.md). Aufrecht, nicht kursiv wie bei
//      Almada: Kursiv ist auf onefam.ch den Zitaten vorbehalten.
//   2. Auf dem Handy stehen Titel und Preis ÜBER dem Bild, und unten läuft eine
//      schmale Kaufleiste mit, solange der Kaufknopf nicht im Bild ist.
//   3. "Grössentabelle" steht bei der Grössenwahl, nicht mehr am Seitenende.
//   4. "Wird erst für dich gedruckt" bei der Grösse — der Kunde soll es vor dem
//      Kauf wissen, nicht aus den AGB.
//   5. Unter dem Kaufknopf: Lieferzeit und Zahlarten. Dann die Angaben zum Teil.
//   6. Erzählung, Grössen, Material und Versand als Reiter statt als Textwand
//      mit drei Klappen am Ende. Alle Reiter stehen im HTML (nur ausgeblendet).
//   7. Die Galerie bleibt am Bildschirm stehen, während rechts gelesen wird —
//      vorher blieben links rund 500 px leer.
//
// UMBAU VOM 06.12.2026 — VORBESTELLUNG. PodOS (Shirt-King) ist seit diesem Tag vom
// Shop getrennt; niemand druckt mehr ein einzelnes Teil auf Bestellung. Labis
// Entscheid: nur noch bezahlte Vorbestellung in Runden, zuerst Albanien; alles
// andere bleibt sichtbar, ist aber nicht bestellbar. Die Regel und ihre Quelle
// stehen in lib/shop/vorbestellung.ts. Die Seite kennt seither zwei Fassungen
// (`kauf`):
//
//   vorbestellung  Grössenwahl und Knopf wie bisher, der Knopf heisst "Jetzt
//                  vorbestellen". Darunter stehen Rundenende, Mindestmenge,
//                  spätester Liefertermin und die Erstattung
//                  (VorbestellHinweis) — an der Stelle der Lieferzeit-Zeile.
//   gesperrt       Keine Grössenwahl, kein Knopf, keine Kaufleiste. An ihrer
//                  Stelle steht, warum, und der Eintrag in die Warteliste.
//
// Was dabei entfallen ist: Punkt 4 "Wird erst für dich gedruckt" und die
// Lieferzeit-Zeile des Shops ("3-7 Werktage", Snippet 102) — beides waren Zusagen
// von Shirt-King. Bei der Grösse steht jetzt, dass nur die bestellte Menge
// hergestellt wird; der Grund, genau hinzusehen, ist derselbe geblieben.

// 'abgelehnt': Der Server nimmt das Teil nicht an, weil es (nicht mehr) zu einer offenen Runde gehört.
type Zustand = 'frei' | 'laeuft' | 'drin' | 'fehler' | 'ohne_groesse' | 'abgelehnt';

const FLIESSTEXT = clsx(
  'font-body leading-[1.75] tracking-[0.012em] text-secondary',
  '[&_p]:mb-4 [&_em]:text-primary [&_a]:text-gold [&_a]:underline-offset-4 hover:[&_a]:underline',
  '[&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:font-serif [&_h3]:text-lg [&_h3]:text-primary',
  // Grössentabelle: seit 25.12.2026 hochkant (lib/shop/masstabelle.ts), eine Zeile je Grösse und vier
  // Spalten. Sie nimmt die ganze Breite; die Zahlen stehen untereinander (tabular-nums), die Köpfe
  // dürfen umbrechen ("Halbe Brustweite" am Handy). Bis dahin stand sie quer in einem eigenen
  // Schiebefeld, und "5XL" lag ausserhalb des Bildes.
  // overflow-x-auto am ganzen Textblock ist nur der Notausgang: Liefert der Shop die Tabelle einmal
  // in einer Form, die masstabelle.ts nicht dreht, lässt sie sich seitlich schieben, statt die
  // ganze Seite breiter als den Bildschirm zu machen.
  'overflow-x-auto',
  '[&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_table]:tabular-nums',
  '[&_th]:px-2 [&_th]:py-1.5 [&_th]:text-left [&_th]:align-bottom [&_th]:font-normal [&_th]:text-primary [&_td]:px-2 [&_td]:py-1.5',
  '[&_thead_th]:border-b [&_thead_th]:border-white/15 [&_tbody_tr]:border-b [&_tbody_tr]:border-white/5',
  '[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1 [&_strong]:font-medium [&_strong]:text-primary',
);

// Für useSyncExternalStore: Der heutige Tag meldet sich nicht von selbst.
const ohneAbo = () => () => {};

export default function ProduktAnsicht({
  produkt,
  warenkorbPfad,
  kategoriePfad,
  kategorieName,
  kauf: kaufVomServer,
  kaufWechsel,
  warteliste,
}: {
  produkt: Produkt;
  warenkorbPfad: string;
  kategoriePfad: string | null;
  kategorieName: string | null;
  /** Vorbestellbar oder gesperrt — auf dem Server aus der Runde des Shops bestimmt (lib/shop/vorbestellung.ts). */
  kauf: Kaufstand;
  /** Was der Kalender noch ändert: ab welchem Tag ein anderer Stand gilt (kaufstandMitWechseln). */
  kaufWechsel: KaufWechsel[];
  /** Schlüssel der Länder-Warteliste für diese Kollektion; null, wenn es keinen gibt. */
  warteliste: string | null;
}) {
  const t = useTranslations('shop_seiten');
  const locale = useLocale();
  const waehrung = useWaehrung();

  const [farbe, setFarbe] = useState(produkt.startFarbe);
  const [groesse, setGroesse] = useState<string | null>(null);
  const [bildNr, setBildNr] = useState(0);
  const [zustand, setZustand] = useState<Zustand>('frei');

  // Der Stand vom Server gilt für den Tag, an dem die Seite gerechnet wurde. Sie wird gespeichert
  // ausgeliefert und kann älter sein (31.12.2026, Begründung bei kaufstandMitWechseln). Der
  // Browser kennt den heutigen Tag und wählt danach. Auf dem Server und beim ersten Zeichnen
  // gilt der Stand vom Server, damit beide dasselbe zeichnen.
  const heute = useSyncExternalStore(ohneAbo, heuteImShop, () => null);
  const kauf = heute ? kaufstandAm(kaufVomServer, kaufWechsel, heute) : kaufVomServer;
  const vb = kauf.art === 'vorbestellung' ? kauf : null;
  // Warum das Teil nicht bestellbar ist. Der Satz nennt die Kollektion nicht beim
  // Namen: "für Albanien" bräuchte je Sprache und Land eine eigene Form
  // (lib/shop/laender.ts, `satz`), und für die vier kaufbaren Länder fehlt sie dort.
  const gesperrtText =
    kauf.art !== 'gesperrt'
      ? ''
      : kauf.grund === 'geplant'
        ? kauf.start
          ? t('gesperrt_geplant_am', { start: datumText(kauf.start, locale) })
          : t('gesperrt_geplant')
        : kauf.grund === 'herstellung'
          ? t('gesperrt_herstellung')
          : kauf.grund === 'beendet'
            ? t('gesperrt_beendet')
            : t('gesperrt_ohne_runde');

  const bilder = produkt.farben.find((f) => f.name === farbe)?.bilder ?? [];
  const bild = bilder[Math.min(bildNr, bilder.length - 1)];

  const variante = useMemo(
    () => produkt.varianten.find((v) => v.farbe === farbe && v.groesse === groesse) ?? null,
    [produkt.varianten, farbe, groesse],
  );
  // Preis vor der Grössenwahl: alle Varianten kosten gleich viel (CLAUDE.md, Preise).
  // Genommen wird trotzdem die erste lieferbare der Farbe, nicht ein fester Wert.
  const preisVariante = variante ?? produkt.varianten.find((v) => v.farbe === farbe) ?? null;
  const betrag = !preisVariante || !waehrung ? null : waehrung === 'CHF' ? preisVariante.chf : preisVariante.eur;
  const preis = betrag != null && waehrung ? preisText(betrag, waehrung, locale) : null;
  const preisFehlt = waehrung === 'EUR' && !!preisVariante && preisVariante.eur == null;

  // Die Reiter. Die drei Klappen des Shops kommen in fester Reihenfolge
  // (Grössentabelle, Material, Versand) und bekommen kurze Namen. Liefert der
  // Shop einmal eine andere Zahl, heissen sie so, wie der Shop sie nennt.
  const reiter = useMemo(() => {
    const { erzaehlung, klappen } = produkt.abschnitte;
    const kurz = ['groessen', 'material', 'versand'] as const;
    const namen = { groessen: t('reiter_groessen'), material: t('reiter_material'), versand: t('reiter_versand') };
    const liste: { id: string; titel: string; html: string }[] = [];
    if (erzaehlung) liste.push({ id: 'geschichte', titel: t('reiter_geschichte'), html: erzaehlung });
    klappen.forEach((k, i) => {
      const fest = klappen.length === 3 ? kurz[i] : null;
      liste.push({ id: fest ?? `klappe-${i}`, titel: fest ? namen[fest] : k.titel, html: k.html });
    });
    return liste;
  }, [produkt.abschnitte, t]);
  const [aktiv, setAktiv] = useState(reiter[0]?.id ?? '');
  const hat = (id: string) => reiter.some((r) => r.id === id);

  const reiterRef = useRef<HTMLDivElement>(null);
  const groesseRef = useRef<HTMLDivElement>(null);
  const knopfRef = useRef<HTMLDivElement>(null);

  // Der Sprung von "zzgl. Versand" (am Preis) und "Grössentabelle" (an der Grössenwahl) zum
  // passenden Reiter. Bis 21.12.2026 scrollte er nur: Der Fokus blieb auf dem Auslöser, der dann
  // nicht mehr im Bild war — wer mit der Tastatur weiterging, landete wieder oben bei den Farben
  // statt im Abschnitt, zu dem er gerade gesprungen war. Jetzt geht der Fokus auf den Reiter
  // selbst; von dort führt Tab in den Text darunter und Umschalt+Tab zurück nach oben.
  // preventScroll, weil das Scrollen die Zeile darüber übernimmt (weich, mit scroll-mt-24).
  // Die Reiter stehen immer im HTML, auch der nicht gewählte — deshalb ohne Warten.
  function zeigeReiter(id: string) {
    setAktiv(id);
    reiterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const reiterKnopf = document.getElementById(`reiter-${id}`);
    reiterKnopf?.focus({ preventScroll: true });
    // Am schmalen Handy laufen die Reiter seitlich über: den gewählten in die Leiste holen,
    // sonst sässe der Fokus auf einem Knopf ausserhalb des Bildes.
    const leiste = reiterKnopf?.parentElement;
    if (reiterKnopf && leiste) {
      const k = reiterKnopf.getBoundingClientRect();
      const l = leiste.getBoundingClientRect();
      if (k.left < l.left || k.right > l.right) leiste.scrollLeft += k.left - l.left;
    }
  }

  // Die Kaufleiste am Handy erscheint, solange der eigentliche Kaufknopf nicht im
  // Bild ist — also schon beim Öffnen der Seite (dort steht das Foto), und wieder,
  // wenn weiter unten gelesen wird.
  const [knopfImBild, setKnopfImBild] = useState(true);
  useEffect(() => {
    const el = knopfRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const beobachter = new IntersectionObserver(([eintrag]) => setKnopfImBild(eintrag.isIntersecting));
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, []);

  async function hinzufuegen() {
    if (!variante) {
      setZustand('ohne_groesse');
      // Von der Kaufleiste aus ist die Grössenwahl oft nicht im Bild.
      groesseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setZustand('laeuft');
    try {
      const antwort = await fetch('/api/shop/warenkorb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-onefam-sprache': locale },
        body: JSON.stringify({ aktion: 'hinzu', id: variante.id, menge: 1 }),
      });
      if (antwort.ok) merkeKorbAnzahl(((await antwort.json()) as Warenkorb).anzahl);
      // 409: nicht (mehr) bestellbar — etwa weil die Runde seit dem Laden der Seite endete.
      setZustand(antwort.ok ? 'drin' : antwort.status === 409 ? 'abgelehnt' : 'fehler');
    } catch {
      setZustand('fehler');
    }
  }

  const gesperrt = zustand === 'laeuft' || preisFehlt;

  return (
    <>
      {/* Raster mit drei Flächen: Kopf, Galerie, Auswahl. Im HTML in dieser
          Reihenfolge — so steht am Handy der Titel über dem Bild. Am Bildschirm
          rückt die Galerie nach links und läuft über beide Zeilen.
          grid-cols-[minmax(0,1fr)] auch auf dem Handy: Ohne feste Spalte wächst das
          Raster auf die Breite seines breitesten Inhalts — die waagrecht scrollende
          Bildchenleiste —, und die ganze Seite wurde breiter als der Bildschirm
          (gemessen 20.11.2026 bei 412 px). */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {/* Kopf */}
        <div className="max-w-[31rem] lg:col-start-2 lg:row-start-1">
          {kategorieName && (
            <p className="font-body text-xs uppercase tracking-[0.22em] text-gold">
              {kategoriePfad ? (
                // -my-4 py-4: 47 px Tippfläche, ohne dass die Zeile höher wird (gemessen vorher 77 x 15).
                <Link href={kategoriePfad} className="-my-4 inline-block py-4 underline-offset-4 hover:underline">
                  {kategorieName}
                </Link>
              ) : (
                kategorieName
              )}
            </p>
          )}
          <h1 className="mt-2 font-serif text-[clamp(1.75rem,2.4vw,2.125rem)] font-normal leading-[1.15] text-primary">
            {produkt.name}
          </h1>
          {/* Feste Höhe: der Preis erscheint erst, wenn die Währung feststeht, und darf dabei nichts verschieben. */}
          <p className="mt-2 flex h-7 items-baseline gap-3 font-body" aria-live="polite">
            <span className="text-lg text-primary">{preis ?? ' '}</span>
            {preis && hat('versand') && (
              // "zzgl. Versand" gehört zum Preis (in Deutschland § 6 PAngV). Der Betrag
              // hängt vom Land ab und steht im Reiter und im Warenkorb.
              <button
                type="button"
                onClick={() => zeigeReiter('versand')}
                className="-my-3 py-3 text-sm text-secondary underline decoration-white/25 underline-offset-4 hover:text-primary"
              >
                {t('zzgl_versand')}
              </button>
            )}
          </p>
          {preisFehlt && <p className="mt-2 font-body text-sm text-secondary">{t('preis_fehlt')}</p>}
        </div>

        {/* Galerie.
            AM COMPUTER (ab 1024 px) seit 31.12.2026: die kleinen Bilder stehen senkrecht LINKS neben dem
            grossen Bild, und das grosse Bild ist nie höher als das Fenster. Vorher füllte das Bild die
            ganze Spalte, im Format 4:5 war es damit höher als das Fenster: auf Labis Laptop
            (1512 × 827) 732 × 915, davon 216 px unter dem Fensterrand, die kleinen Bilder 308 px
            darunter. Weil die Spalte beim Rollen haftet (lg:sticky), blieb das so, bis die Seite fast
            zu Ende war: Man sah das Modell nur bis zur Hüfte und die kleinen Bilder erst auf den
            letzten rund 570 px Rollweg. Jetzt 546 × 683, alles im Fenster, am Seitenanfang und beim
            Rollen (gemessen bei sechs Fenstergrössen, docs/stand.md). Labi hat den Vorschlag als
            Bilderpaar gesehen und freigegeben.
            Unter 1024 px bleibt alles, wie es war: Bild in voller Breite, kleine Bilder darunter.
            Die Reihenfolge im HTML bleibt Bild, dann Bildchen; nur das Raster stellt sie um. */}
        <div className="mt-5 lg:sticky lg:top-24 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:grid lg:grid-cols-[4rem_minmax(0,1fr)] lg:items-start lg:gap-x-3 lg:self-start">
          {/* Fläche in Seitenfarbe (bis 22.11.2026 hellgrau #F1F1F1): Freistehende Bilder haben
              einen durchsichtigen Hintergrund (lib/shop/schwebebilder.ts) und sollen ohne Kasten
              auf der Seite stehen. Shop-Bilder mit eigenem hellem Grund füllen die Fläche ohnehin. */}
          {/* Die Breite am Computer: so breit wie die Spalte, aber höchstens so, dass die Höhe (Breite ÷ 0,8)
              ins Fenster passt. 9rem = 128 px, bei denen das Bild am Seitenanfang beginnt, plus 16 px Luft
              darunter. Die Breite und nicht eine Höchst-HÖHE: Mit max-height bliebe das Feld breit und
              verlöre das Format 4:5, das Bild würde beschnitten. Mindestens 20rem, damit das Bild in einem
              sehr niedrigen Fenster nicht winzig wird (dann ragt es wieder über den Rand, das ist das
              kleinere Übel). */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-bg lg:col-start-2 lg:row-start-1 lg:w-[min(100%,max(20rem,calc((100vh_-_9rem)_*_0.8)))]">
            {bild && (
              <ShopBild
                key={bild.src}
                src={bild.src}
                alt={bild.alt}
                fill
                priority={bildNr === 0}
                unoptimized
                className="object-cover"
              />
            )}
          </div>
          {/* Der goldene Rahmen des gewählten Bildchens liegt 1 px AUSSERHALB des Bildchens (ring-1). Eine
              rollbare Zeile schneidet alles ab, was über ihre Innenkante ragt, und zwar in beide
              Richtungen: Wer overflow-x setzt, bekommt vom Browser overflow-y dazu. Bis 31.12.2026 hatte
              die Zeile oben und links keinen Rand, der Rahmen war deshalb oben bei jedem Bildchen
              abgeschnitten und beim ersten auch links (Labi: „es ergibt beim Durchklicken nie einen
              ganzen goldenen Rahmen“). Jetzt hat die Zeile ringsum 4 px Innenrand, und die Aussenränder
              ziehen sie um dieselben 4 px zurück (-mx-1, mt-2 statt mt-3): Die Bildchen stehen auf den
              Pixel dort, wo sie standen, der Rahmen hat Platz. 4 px und nicht 1 px, damit auch der
              Rahmen, den der Browser beim Bedienen mit der Tastatur zeichnet, ganz zu sehen ist.
              Wer den Innenrand wegnimmt oder den Rahmen dicker macht, schneidet ihn wieder ab;
              bildwache.test.ts wacht darüber.
              Am Computer steht die Zeile senkrecht in der ersten Spalte des Rasters (siehe oben). Der
              Innenrand bleibt, die Aussenränder ziehen ihn auch oben und unten zurück (lg:-my-1). Sind
              es einmal mehr Bildchen, als neben das grosse Bild passen, rollt die Spalte senkrecht
              (höchstens so hoch wie das grosse Bild im Fenster sein kann, plus die 8 px Innenrand). */}
          <div className="-mx-1 mt-2 flex gap-2 overflow-x-auto p-1 lg:col-start-1 lg:row-start-1 lg:-my-1 lg:max-h-[calc(100vh_-_9rem_+_0.5rem)] lg:flex-col lg:overflow-y-auto">
            {bilder.map((b, i) => (
              <button
                key={b.src}
                type="button"
                onClick={() => setBildNr(i)}
                aria-label={t('bild', { n: i + 1, gesamt: bilder.length })}
                aria-current={i === bildNr}
                className={clsx(
                  'relative h-20 w-16 flex-none overflow-hidden rounded-[3px] bg-bg transition-opacity',
                  i === bildNr ? 'ring-1 ring-gold' : 'opacity-70 hover:opacity-100',
                )}
              >
                <ShopBild src={b.klein} alt="" fill unoptimized className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Auswahl */}
        <div className="mt-8 max-w-[31rem] lg:col-start-2 lg:row-start-2">
          <div>
            <p className="font-body text-sm text-secondary">
              {t('farbe')}: <span className="text-primary">{farbe}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {produkt.farben.map((f) => (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => {
                    setFarbe(f.name);
                    setBildNr(0);
                    setZustand('frei');
                  }}
                  aria-label={f.name}
                  aria-pressed={f.name === farbe}
                  title={f.name}
                  className={clsx(
                    'relative h-14 w-12 overflow-hidden rounded-[3px] bg-bg',
                    f.name === farbe ? 'ring-1 ring-gold ring-offset-2 ring-offset-bg' : 'opacity-80 hover:opacity-100',
                  )}
                >
                  {/* Das Musterbild, nicht das erste der Galerie: Bei den Stick-Bildern beginnt die
                      Galerie mit dem Modell, das Bildchen soll aber das Teil allein zeigen (20.12.2026). */}
                  {f.muster && <ShopBild src={f.muster.klein} alt="" fill unoptimized className="object-cover" />}
                </button>
              ))}
            </div>
          </div>

          {vb ? (
            <>
              <div ref={groesseRef} className="mt-8">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-body text-sm text-secondary">
                    {t('groesse')}
                    {groesse && <span className="text-primary">: {groesse}</span>}
                  </p>
                  {hat('groessen') && (
                    <button
                      type="button"
                      onClick={() => zeigeReiter('groessen')}
                      className="-my-3 py-3 font-body text-sm text-gold underline-offset-4 hover:underline"
                    >
                      {t('groessentabelle')} →
                    </button>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {produkt.groessen.map((g) => {
                    const v = produkt.varianten.find((x) => x.farbe === farbe && x.groesse === g);
                    const geht = !!v?.lieferbar;
                    return (
                      <button
                        key={g}
                        type="button"
                        disabled={!geht}
                        onClick={() => {
                          setGroesse(g);
                          setZustand('frei');
                        }}
                        aria-pressed={g === groesse}
                        title={geht ? g : `${g}: ${t('nicht_lieferbar')}`}
                        className={clsx(
                          'rounded-[3px] border py-3 font-body text-sm transition-colors',
                          g === groesse ? 'border-gold text-primary' : 'border-white/20 text-secondary hover:border-white/40',
                          !geht && 'cursor-not-allowed line-through opacity-40',
                        )}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
                {/* Vorbestellung: gehört zur Grössenwahl, weil es der Grund ist, genau
                    hinzusehen — hergestellt wird nur, was bestellt ist. Ein Punkt in Gold,
                    kein Schild. (Bis 06.12.2026 stand hier "Wird erst für dich gedruckt".) */}
                <p className="mt-4 flex items-center gap-2 font-body text-sm text-secondary">
                  <span aria-hidden className="inline-block h-1.5 w-1.5 flex-none rounded-full bg-gold" />
                  {t('vb_hinweis')}
                </p>
              </div>

              <div ref={knopfRef} className="mt-7 flex flex-col gap-3">
                <Button
                  type="button"
                  onClick={hinzufuegen}
                  disabled={gesperrt}
                  className="w-full disabled:cursor-wait disabled:opacity-60"
                  // Der Markenverlauf auf dem Kaufknopf: Labis Entscheid vom 21.11.2026
                  // ("wie im Entwurf"). Auf den Shop-Seiten ist das die eine Hauptaktion;
                  // "Join the Fam" in der Kopfzeile tritt dort zurück (components/Nav.tsx).
                  // Die Schrift steht in der Mitte des breiten Knopfs, weit weg vom
                  // violetten Ende — Kontrastregel in lib/brand.ts.
                  style={{ background: BRAND_GRADIENT_CTA }}
                >
                  {zustand === 'laeuft' ? t('wird_gelegt') : t('vb_knopf')}
                </Button>
                <p className="min-h-6 font-body text-sm" aria-live="polite">
                  {zustand === 'ohne_groesse' && <span className="text-secondary">{t('groesse_waehlen')}</span>}
                  {zustand === 'fehler' && <span className="text-secondary">{t('fehler')}</span>}
                  {zustand === 'abgelehnt' && <span className="text-secondary">{t('nicht_bestellbar')}</span>}
                  {zustand === 'drin' && (
                    <span className="text-primary">
                      {t('hinzugefuegt')}{' '}
                      <Link href={warenkorbPfad} className="-my-3 inline-block py-3 text-gold underline-offset-4 hover:underline">
                        {t('zum_warenkorb')} →
                      </Link>
                    </span>
                  )}
                </p>
              </div>

              {/* Was vor dem Kauf zählt, direkt unter dem Knopf: bis wann die Runde läuft,
                  bis wann geliefert wird, was unter der Mindestmenge geschieht — und womit
                  man zahlt. (Bis 06.12.2026 stand hier die Lieferzeit-Zeile des Shops,
                  Snippet 102: die 3-7 Werktage von Shirt-King.) */}
              <div className="border-t border-white/10 pt-5">
                <VorbestellHinweis vb={vb} />
                <ul aria-label={t('zahlarten')} className="mt-4 flex flex-wrap items-center gap-2">
                  {ZAHLARTEN_BILDER.map((z) => (
                    <li key={z.name}>
                      <ShopBildSchlicht src={z.src} alt={z.name.replace('_', ' ')} width={33} height={22} className="h-[22px] w-auto" loading="lazy" />
                    </li>
                  ))}
                </ul>
              </div>

            </>
          ) : (
            // Nicht bestellbar: An der Stelle von Grössenwahl und Knopf steht, warum —
            // und der Eintrag in die Warteliste (Labis Entscheid vom 06.12.2026).
            <div className="mt-8 rounded-[4px] border border-white/15 p-5">
              <p className="font-serif text-xl font-normal text-primary">{t('gesperrt_titel')}</p>
              <p className="mt-3 font-body text-sm leading-[1.7] text-secondary">{gesperrtText}</p>
              {warteliste && (
                <div className="mt-5">
                  <WartelisteEintrag schluessel={warteliste} />
                </div>
              )}
            </div>
          )}

          {/* Die Angaben zum Teil: Schnitt, Stoff, Herkunft — eine Zeile aus dem Shop. */}
          {produkt.abschnitte.stueck && (
            <div
              className={clsx('mt-7', FLIESSTEXT)}
              dangerouslySetInnerHTML={{ __html: `<p>${produkt.abschnitte.stueck}</p>` }}
            />
          )}

          {/* Reiter. HTML aus dem Shop (Snippets 61, 62, 68, 69); gestaltet wird es hier. */}
          {reiter.length > 0 && (
            <div ref={reiterRef} className="mt-6 scroll-mt-24">
              {/* Am Handy enger und eine Stufe kleiner: Bei 412 px waren die vier Namen
                  27 px breiter als die Spalte, der letzte Reiter war angeschnitten.
                  Der graue Grundstrich ist seit 29.12.2026 ein Schatten nach innen, kein Rand: So liegt der
                  goldene Strich des gewählten Reiters darüber. Vorher ragten die Knöpfe mit -mb-px 1 px aus
                  dem Feld (53 statt 52 px). Genau dieser Pixel war der goldene Strich, er war deshalb nie
                  zu sehen; und overflow-x-auto machte die Zeile auch senkrecht rollbar, mit einem hellen
                  Balken neben „Versand & Rückgabe“, wo der Browser Leisten dauernd zeigt. overflow-y-hidden
                  bleibt als Absicherung gegen Rundung beim Vergrössern der Seite. */}
              <div
                role="tablist"
                className="flex gap-4 overflow-x-auto overflow-y-hidden shadow-[inset_0_-1px_0] shadow-white/10 sm:gap-6"
              >
                {reiter.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    id={`reiter-${r.id}`}
                    aria-selected={r.id === aktiv}
                    aria-controls={`feld-${r.id}`}
                    onClick={() => setAktiv(r.id)}
                    className={clsx(
                      'flex-none whitespace-nowrap border-b py-3 font-serif text-base transition-colors sm:text-lg',
                      r.id === aktiv ? 'border-gold text-primary' : 'border-transparent text-faint hover:text-secondary',
                    )}
                  >
                    {r.titel}
                  </button>
                ))}
              </div>
              {reiter.map((r) => (
                <div
                  key={r.id}
                  role="tabpanel"
                  id={`feld-${r.id}`}
                  aria-labelledby={`reiter-${r.id}`}
                  hidden={r.id !== aktiv}
                  className={clsx('pt-6', FLIESSTEXT)}
                  dangerouslySetInnerHTML={{ __html: r.html }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Kaufleiste am Handy. Schmal, ohne Schatten und ohne Bild: Preis links, der
          eine Knopf rechts. Ist keine Grösse gewählt, führt der Knopf zur Grössenwahl.
          Nur wenn bestellt werden kann — sonst gibt es nichts, wohin sie führt. */}
      {vb && (
      <div
        className={clsx(
          'fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-bg/95 px-4 py-3 backdrop-blur-sm transition-transform duration-200 lg:hidden',
          knopfImBild ? 'pointer-events-none translate-y-full' : 'translate-y-0',
        )}
        aria-hidden={knopfImBild}
      >
        {zustand === 'drin' ? (
          // Nach dem Hineinlegen ist der nächste Schritt der Warenkorb — der Knopf
          // wechselt, statt daneben einen abgeschnittenen Link zu zeigen.
          <div className="flex items-center gap-4">
            <p className="min-w-0 flex-1 truncate font-body text-sm text-primary">{t('hinzugefuegt')}</p>
            <Button
              as="a"
              href={warenkorbPfad}
              variant="secondary"
              tabIndex={knopfImBild ? -1 : 0}
              className="flex-none !px-5 !py-3 !text-sm"
            >
              {t('zum_warenkorb')} →
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1 font-body">
              <p className="truncate text-base text-primary">{preis ?? ' '}</p>
              <p className="truncate text-xs text-secondary">
                {groesse ? `${farbe} · ${groesse}` : zustand === 'ohne_groesse' ? t('groesse_waehlen') : t('groesse_kurz')}
              </p>
            </div>
            <Button
              type="button"
              onClick={hinzufuegen}
              disabled={gesperrt}
              tabIndex={knopfImBild ? -1 : 0}
              className="flex-none !px-5 !py-3 !text-sm disabled:cursor-wait disabled:opacity-60"
              style={{ background: BRAND_GRADIENT_CTA }}
            >
              {t('vb_knopf')}
            </Button>
          </div>
        )}
      </div>
      )}
      {/* Platz, damit die Leiste am Handy nicht die Fusszeile verdeckt. */}
      {vb && <div aria-hidden className="h-16 lg:hidden" />}
    </>
  );
}
