'use client';

import React, { useEffect, useRef, useState } from 'react';
// ShopBild statt next/image (25.12.2026): Die Wortmarke steht auf jeder Seite des Shops. Scheitert ihr Abruf,
// soll dort nichts stehen statt eines Fehlbilds, und der Abruf wird wiederholt (components/shop/ShopBild.tsx).
import ShopBild from '@/components/shop/ShopBild';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import MaxWidth from './MaxWidth';
import Button from './Button';
import { BRAND_GRADIENT_CTA } from '@/lib/brand';
import LocaleSwitcher from './LocaleSwitcher';
import { homePath, istOhneSprache, joinPath, shopEinstieg, warenkorbPfad, type Locale } from '@/i18n/routing';
import { KORB_EREIGNIS, leseKorbAnzahl } from '@/lib/shop/korbZaehler';

// Shop-Adresse pro Sprache — siehe i18n/routing.ts. Stand vorher fest auf /de/.

/**
 * Der weiche Verlauf oben statt eines Balkens mit Kante.
 *
 * Vorher wurde die Kopfzeile ab 8 px Scroll zu einem Balken: bg-bg/85, Weich-
 * zeichner, dazu border-b border-line. Diese Linie (#2a2a2a) war der "gelbe
 * Strich" auf dem Telefon — grau gemessen, aber gegen das schwarze OLED-Bild
 * und die warmen Hero-Farbe darunter liest sie sich warm.
 *
 * Der Shop hat dasselbe Problem am 30.08.2026 so geloest: kein Balken, keine
 * Kante, stattdessen ein fest verankerter Verlauf, der von oben nach unten
 * ausblendet. Der haelt die Lesbarkeit in JEDEM Scrollzustand, ohne dass
 * irgendwo eine Kante entsteht — es gibt schlicht keine Unterkante mehr.
 * Dieselben Stufen wie dort, damit beide Kopfzeilen gleich aussehen.
 */
const KOPF_VERLAUF =
  'linear-gradient(180deg, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.78) 42%, rgba(10,10,10,0.34) 74%, rgba(10,10,10,0) 100%)';

/**
 * `ueberHero` setzt die Startseite von den uebrigen Seiten ab.
 *
 * Nur dort liegt unter der Kopfzeile ein Hero, ueber dem sie schweben KANN.
 * Auf /join, /login und /mein-bereich faengt direkt Inhalt an; ein 190 px hoher
 * Verlauf waere dort ein dunkles Band ueber dem Seitenanfang. Diese Seiten
 * behalten den Balken beim Scrollen — nur ohne die Linie darunter.
 */

/**
 * `shop` schaltet die Kopfzeile auf den Shop-Seiten um (Produkt, Länderseite,
 * Warenkorb), seit 21.11.2026:
 *
 * 1. Ein Warenkorb-Symbol kommt dazu, am Desktop und am Telefon. Wer etwas
 *    hineingelegt hat, muss es von jeder Shop-Seite aus wiederfinden.
 * 2. "Join the Fam" verliert dort den Markenverlauf und wird zum Umrissknopf.
 *    Der Verlauf markiert die EINE Hauptaktion einer Seite. Auf der Startseite
 *    ist das "Join the Fam"; im Shop ist es der Knopf, der zum Kauf führt
 *    (Labis Entscheid vom 21.11.2026, wie im Entwurf "Premium One-Page"). Zwei
 *    Verlaufsknöpfe gleichzeitig nähmen beiden die Wirkung.
 */
const Nav = ({ ueberHero = false, shop = false }: { ueberHero?: boolean; shop?: boolean }) => {
  const t = useTranslations('nav');
  const tShop = useTranslations('shop_seiten');
  const pfad = usePathname();

  // Auf Seiten ausserhalb von app/[locale]/ ist der Sprachumschalter falsch.
  //
  // Gemessen am 08.09.2026 auf /mein-bereich: der Knopf zeigte die britische
  // Flagge und "EN", obwohl jedes Wort der Seite deutsch ist. Der Grund ist
  // kein Fehler im Umschalter — diese Seiten laufen an next-intl vorbei (Liste
  // OHNE_SPRACHE in i18n/routing.ts), also faellt useLocale() auf die
  // Standardsprache Englisch zurueck.
  //
  // Die falsche Flagge waere nur die halbe Wahrheit. Auch mit deutscher Flagge
  // bliebe der Knopf falsch: /login und /mein-bereich gibt es nicht in vier
  // Sprachen, und die Eintraege im Klappmenue fuehren ohnehin auf die
  // STARTSEITE der jeweiligen Sprache. Ein Umschalter, der die aktuelle Seite
  // verlaesst, verspricht eine Uebersetzung, die es nicht gibt.
  //
  // Deshalb wird er hier gar nicht erst gezeigt — es gibt nichts zu wechseln.
  // Sobald eine dieser Seiten uebersetzt ist, zieht sie unter app/[locale]/ um
  // und faellt aus OHNE_SPRACHE; dann ist der Umschalter automatisch wieder da.
  const ohneSprache = istOhneSprache(pfad);
  const locale = useLocale() as Locale;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [korbAnzahl, setKorbAnzahl] = useState(0);

  // Die Ziffer am Warenkorb kommt aus dem Gedächtnis des Browsers, nicht aus
  // einer Anfrage an den Shop — Begründung in lib/shop/korbZaehler.ts.
  useEffect(() => {
    if (!shop) return;
    const lesen = () => setKorbAnzahl(leseKorbAnzahl());
    lesen();
    window.addEventListener(KORB_EREIGNIS, lesen);
    window.addEventListener('storage', lesen);
    return () => {
      window.removeEventListener(KORB_EREIGNIS, lesen);
      window.removeEventListener('storage', lesen);
    };
  }, [shop]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Tastatur und Vorleseprogramme (21.12.2026). Das geschlossene Handymenü war nur aus dem Bild
  // geschoben (translate-x-full) — seine Knöpfe und Links blieben in der Tab-Reihenfolge: Wer am
  // Telefon oder im schmalen Fenster mit der Tastatur durch die Seite ging, lief nach dem
  // Menüknopf durch lauter unsichtbare Einträge. Deshalb dreierlei:
  //   1. Geschlossen ist das Menü `inert` (siehe unten am Überzug): nicht fokussierbar, nicht
  //      vorgelesen, nicht klickbar.
  //   2. Beim Öffnen geht der Fokus auf "Schliessen" — sonst bliebe er auf dem Menüknopf, der
  //      jetzt unter dem Überzug liegt. Das geht erst NACH dem Rendern, vorher ist das Menü inert.
  //   3. Schliessen über das Kreuz oder Escape bringt den Fokus zurück zum Menüknopf. Bewusst
  //      NICHT beim Klick auf einen Menüpunkt: Dort wechselt die Seite oder springt zu einem
  //      Abschnitt, und der Fokus soll dem Ziel folgen, nicht in den Kopf zurück.
  // preventScroll, weil der Überzug beim Öffnen noch 300 ms von rechts hereinfährt.
  const menueKnopf = useRef<HTMLButtonElement>(null);
  const schliessKnopf = useRef<HTMLButtonElement>(null);
  const schliessen = () => {
    setOpen(false);
    menueKnopf.current?.focus({ preventScroll: true });
  };
  useEffect(() => {
    if (!open) return;
    schliessKnopf.current?.focus({ preventScroll: true });
    const beiTaste = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menueKnopf.current?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', beiTaste);
    return () => window.removeEventListener('keydown', beiTaste);
  }, [open]);

  // Absolute (/#…) so the nav works from EVERY page, not just the homepage: from a sub-route a
  // bare "#werte" would be a dead in-page anchor; "/#werte" jumps to the homepage section.
  // Die Sprungmarken hängen an der Startseite DER AKTUELLEN SPRACHE. Ein blosses
  // "/#about" würde einen französischen Besucher von /fr auf die englische
  // Startseite werfen — der Sprung funktionierte, die Sprache wäre weg.
  const home = homePath(locale);

  // Der Menüpunkt "Destination" führte bis zum 10.08.2026 auf /reiseziel. Die Seite
  // zeigte nur einen Platzhalter, während die AGB festhalten, dass kein
  // Travel-Pool-Programm stattfindet — und ist deshalb gelöscht. Kommt das Voting
  // wirklich, kommen Seite und Menüpunkt zusammen zurück.
  const links = [
    { label: t('about'), href: `${home}#about`, external: false },
    { label: t('werte'), href: `${home}#werte`, external: false },
    { label: t('faq'), href: `${home}#faq`, external: false },
    // "Shop" führt auf shop.onefam.ch oder auf die Übersicht hier — Schalter in i18n/routing.ts.
    { label: t('shop'), href: shopEinstieg(locale).href, external: shopEinstieg(locale).extern },
  ];

  const korbLink = (
    <Link
      href={warenkorbPfad(locale)}
      aria-label={korbAnzahl > 0 ? `${tShop('warenkorb')} (${korbAnzahl})` : tShop('warenkorb_oeffnen')}
      // 44 x 44 px Tippfläche (vorher 40) — wie Menüknopf und Schliessen daneben.
      className="relative flex h-11 w-11 items-center justify-center text-primary transition-colors duration-[180ms] hover:text-gold"
    >
      <ShoppingBag size={22} strokeWidth={1.5} />
      {korbAnzahl > 0 && (
        <span className="absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 font-body text-[11px] font-medium leading-none text-bg">
          {korbAnzahl}
        </span>
      )}
    </Link>
  );

  return (
    <>
    {ueberHero && (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[190px]"
        style={{ background: KOPF_VERLAUF }}
      />
    )}
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-300 ${
        !ueberHero && scrolled ? 'bg-bg/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <MaxWidth>
        {/* Drei Spalten statt justify-between. Mit justify-between sass das Menü
            zwischen Wortmarke und rechter Gruppe eingeklemmt, und weil die rechte
            Gruppe (Sprache + Knopf, rund 230 px) deutlich breiter ist als die
            Wortmarke (rund 135 px), stand es sichtbar links von der Seitenmitte.
            Seit "Reiseziel" am 10.08.2026 aus dem Menü ist, ist die Gruppe zudem
            schmaler geworden — es sah aus, als fehle etwas.
            1fr auto 1fr heisst: die beiden Randspalten sind gleich breit, die
            Mittelspalte steht damit genau auf der Seitenmitte, unabhängig davon,
            wie breit Wortmarke und rechte Gruppe sind.
            Die Spalten stehen ausdrücklich an den Kindern (col-start-*): auf dem
            Telefon ist das Menü display:none und belegt gar keine Zelle — ohne
            die Angabe rutschte der Hamburger in die Mittelspalte.
            gap-x-6 hält 24 px Luft zwischen den Spalten frei. Knapp über 800 px,
            wo das Menü gerade erst erscheint, stiess "Shop" sonst fast an die
            Flagge. Dort weicht die Mitte um rund 13 px, weil die rechte Spalte
            breiter wird, als ihr Anteil hergäbe — sichtbar wird das nicht, ein
            Zusammenstossen schon. */}
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-x-6 md:h-16">
          {/* Logo */}
          <Link
            href={`${homePath(locale)}#hero`}
            aria-label="OneFam — Home"
            className="col-start-1 flex h-11 items-center justify-self-start"
          >
            {/* wordmark only — the gradient face mark now lives big in the hero centre.
                20 px auf dem Telefon, 24 px ab md. Vorher 24 / 28: mit dem alten
                Schriftzug (2,88 : 1) waren 24 px gerade 69 px breit, mit dem neuen
                (4,81 : 1) sind es 115 — also 29 % der Bildschirmbreite statt 18 %.
                Die Hoehe blieb gleich, die Flaeche wuchs um zwei Drittel, und genau
                das sieht man. 20 px sind 96 px breit (24 %) und stehen im selben
                Verhaeltnis zur Kopfzeile wie im Shop: rund 36 % ihrer Hoehe.
                aspect-[1312/273] (seit 25.12.2026 nachts) ist das genaue Seitenverhaeltnis der
                Datei. Die Angaben width/height (656 x 137) treffen es nur fast (4,788 statt
                4,806): Ohne JavaScript, wo das Bild als Hintergrund kommt und kein eigenes
                Seitenverhaeltnis mitbringt, war die Wortmarke deshalb 95,77 statt 96,1 px breit
                (gemessen). Die Klasse steht an allen fuenf Stellen der Wortmarke
                (lib/shop/bildwache.test.ts prueft das). */}
            <ShopBild src="/assets/logo-white.png" alt="OneFam" width={656} height={137} priority className="aspect-[1312/273] h-5 w-auto md:h-6" />
          </Link>

          {/* Desktop links */}
          <nav className="col-start-2 hidden items-center gap-8 justify-self-center md-1:flex">
            {links.map((l) =>
              l.external ? (
                <a
                  key={l.label}
                  href={l.href}
                  className="font-body text-[15px] font-medium text-secondary transition-colors duration-[180ms] hover:text-primary"
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  key={l.label}
                  href={l.href}
                  className="font-body text-[15px] font-medium text-secondary transition-colors duration-[180ms] hover:text-primary"
                >
                  {l.label}
                </Link>
              ),
            )}
          </nav>

          {/* Rechte Gruppe. Sprachumschalter, Knopf und Hamburger liegen bewusst
              in EINER Zelle: sonst waere der Hamburger ein eigenes Rasterkind und
              muesste sich auf dem Telefon mit der leeren Mittelspalte arrangieren. */}
          <div className="col-start-3 flex items-center justify-self-end">
            {/* Desktop: Sprachumschalter + CTA */}
            <div className="hidden items-center gap-5 md-1:flex">
              {!ohneSprache && <LocaleSwitcher />}
              {/* whitespace-nowrap: ohne das darf der Knopf umbrechen, und dann
                  ist "Join the / Fam" seine Mindestbreite — knapp über 800 px
                  nimmt sich das Raster genau diese und der Knopf steht plötzlich
                  zweizeilig in einer einzeiligen Kopfzeile. */}
              {shop && korbLink}
              <Button
                as="a"
                href={joinPath(locale)}
                variant={shop ? 'secondary' : 'primary'}
                className="whitespace-nowrap px-5 py-2.5 text-[15px]"
                style={shop ? undefined : { background: BRAND_GRADIENT_CTA }}
              >
                {t('join')}
              </Button>
            </div>

            {/* Telefon: Warenkorb neben dem Hamburger, nur auf Shop-Seiten */}
            {shop && <div className="md-1:hidden">{korbLink}</div>}

            {/* Mobile hamburger. Tippfläche 44 x 44 px: am 21.11.2026 gemessen war der Knopf
                26 x 26 — so gross wie das Zeichen selbst. Der negative Rand hält das Zeichen
                dort, wo es vorher stand. */}
            <button
              ref={menueKnopf}
              className="-mr-2 flex h-11 w-11 items-center justify-center text-primary md-1:hidden"
              aria-label={t('menu_open')}
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu size={26} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </MaxWidth>
    </header>

      {/* Mobile overlay — OUTSIDE <header>: when scrolled the header gets backdrop-blur, which makes
          it the containing block for fixed children and would shrink this inset-0 overlay to the
          header height (→ menu floats over a see-through area). As a sibling it covers the viewport. */}
      <div
        // Geschlossen inert — Begründung oben bei menueKnopf (21.12.2026).
        inert={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-bg transition-transform duration-300 md-1:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center">
            {/* dieselbe Groesse wie im Kopf daneben */}
            <ShopBild src="/assets/logo-white.png" alt="OneFam" width={656} height={137} className="aspect-[1312/273] h-5 w-auto" />
          </div>
          <button
            ref={schliessKnopf}
            aria-label={t('menu_close')}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-primary"
            onClick={schliessen}
          >
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col items-center justify-center gap-8">
          {links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-serif text-[2rem] font-normal text-primary transition-colors duration-[180ms] hover:text-gold"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-serif text-[2rem] font-normal text-primary transition-colors duration-[180ms] hover:text-gold"
              >
                {l.label}
              </Link>
            ),
          )}
          <Button
            as="a"
            href={joinPath(locale)}
            variant={shop ? 'secondary' : 'primary'}
            className="mt-2"
            style={shop ? undefined : { background: BRAND_GRADIENT_CTA }}
            onClick={() => setOpen(false)}
          >
            {t('join')}
          </Button>
          {!ohneSprache && <LocaleSwitcher variant="mobile" onNavigate={() => setOpen(false)} />}
        </nav>
      </div>
    </>
  );
};

export default Nav;
