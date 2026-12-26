'use client';

import Image, { getImageProps, type ImageProps } from 'next/image';
import { type CSSProperties, type ImgHTMLAttributes, type SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react';
import { cssAdresse, ersatzAdresse } from '@/lib/shop/ersatzbild';

/**
 * Ein Bild, das nie als Fehlbild erscheint und einen gescheiterten Abruf von selbst wiederholt.
 * Zuerst für den Shop gebaut, seit 25.12.2026 (nachts) für JEDES Bild der öffentlichen Seiten: auch
 * Gesichtsmarke, Trägerbilder, „Warum“ und Ansichtskarte der Startseite und das Zeichen über den
 * Rechtstexten. Der Name ist geblieben. lib/shop/bildwache.test.ts scheitert, wenn eine öffentliche
 * Seite ein Bild an diesem Baustein vorbei einhängt.
 *
 * Warum es das gibt (25.12.2026): Bei der Prüfung in der iPhone-Umgebung stand auf der
 * Produktseite von Logo White einmal statt des Bildes ein leerer Rahmen mit dem Alt-Text
 * und einem Fragezeichen. Die Datei war in Ordnung (200, Prüfsumme gleich dem Repo), der
 * eine Abruf war gescheitert; in 32 weiteren Durchläufen mit 768 Bildern kam es nicht wieder.
 * Ein einzelner Abruf kann auf jedem Handy scheitern (Funkloch, Netzwechsel). Ohne diesen
 * Baustein bleibt der Rahmen dann stehen, bis die Seite neu geladen wird.
 *
 * Was er tut:
 * - Das Bild ist unsichtbar, bis es geladen ist (Bildwache, seit 25.12.2026 abends; alles dazu in
 *   lib/shop/bildwache.ts). Ein Bild, dessen Abruf scheitert, war damit nie zu sehen: kein Rahmen,
 *   kein Zeichen, kein Alt-Text, auch nicht für ein einzelnes gezeichnetes Bild. Die erste Fassung
 *   vom Mittag versteckte das Bild erst im Fehler-Ereignis. Chrome meldet den Fehler aber, NACHDEM
 *   es das Fehlbild einmal gezeichnet hat (gemessen: ein gezeichnetes Bild je gescheitertem Abruf),
 *   und vor React hörte niemand auf den Fehler. Labi dazu: „das darf nicht sein“.
 * - Nach einer kurzen Pause wird das Bild neu eingehängt und damit neu abgerufen, bis zu
 *   dreimal. Der zweite Abruf geht an dieselbe Adresse; ab dem dritten hängt "?neu=<n>"
 *   daran, damit auch eine verdorbene Antwort im Zwischenspeicher des Browsers umgangen
 *   wird. Der Shop und Vercel liefern die Datei mit und ohne diesen Zusatz gleich aus.
 * - Scheitern alle Abrufe, bleibt die Fläche leer. Das ist kein schönes Bild, aber kein
 *   Fehlerbild.
 * - Läuft das Skript der Bildwache nicht (JavaScript aus), zeichnet das Bild sich gar nicht selbst:
 *   Die Regel in app/globals.css gibt ihm einen leeren Inhalt und legt die Datei als Hintergrund
 *   darunter. Die Adresse dafür steht hier am Bild, in `--bild`. Ein Hintergrund, dessen Abruf
 *   scheitert, ist in jedem Browser einfach nicht da. Gemessen und begründet in lib/shop/bildwache.ts,
 *   Abschnitt „Ohne JavaScript“.
 *
 * Dinge, die beim Bauen aufgefallen sind (alle gemessen, 25.12.2026):
 * - Die beiden Ereignis-Funktionen müssen über alle Zeichnungen DIESELBEN bleiben (useCallback
 *   ohne Abhängigkeiten). next/image hängt seine ref-Funktion an `onError`; ändert sich die, setzt
 *   es `img.src = img.src` neu — in Chrome startet das den Abruf noch einmal, und das Bild war
 *   geladen, aber unsichtbar.
 * - Sichtbar wird das Bild direkt am Element (Merkmal `data-da`), nicht über den Zustand von React,
 *   und im Ereignis des Browsers selbst, nicht in `onLoad` von next/image: Das ruft erst, wenn das
 *   Bild auch entpackt ist, und bis React neu gezeichnet hat, vergingen weitere Bilder.
 * - Ein Bild, das schon fertig ist, wenn der Baustein eingehängt wird (aus dem Speicher des
 *   Browsers), wird sofort sichtbar: Sein „geladen“ kann gefeuert haben, bevor das Element in der
 *   Seite hing. Wer nur auf das Ereignis hörte, liesse dieses Bild für immer unsichtbar.
 * - Jede Adresse bekommt ihr eigenes Element (der Schlüssel enthält sie). Bliebe das Element beim
 *   Bildwechsel dasselbe, trüge es `data-da` vom alten Bild weiter, und ein Fehler des neuen wäre
 *   wieder zu sehen.
 * - Ein Bild darf keinen eigenen Hintergrund tragen, der schon vor dem Laden zu sehen sein soll:
 *   Der wäre mit versteckt. Die Länderwand legt ihr kleines Vorschaubild deshalb auf das Feld um
 *   das Bild, nicht auf das Bild. Ohne JavaScript gehört der Hintergrund ohnehin der Datei selbst.
 * - Wie das Bild sein Feld füllt, steht als Klasse am Bild (`object-contain`, `object-cover`,
 *   `object-top`). Die Regel für „ohne JavaScript“ übersetzt genau diese drei für den Hintergrund.
 *   Wer eine andere `object-`Klasse braucht, zieht die Regel in app/globals.css nach (der Test
 *   scheitert sonst).
 * - Ein Bild mit freier Breite (`w-auto`) oder freier Höhe (`h-auto`) braucht die Angaben `width`
 *   und `height`: Ohne JavaScript hat es keinen eigenen Inhalt mehr, aus dem der Browser das
 *   Seitenverhältnis lesen könnte. Deshalb tragen die Zeichen der Zahlarten ihre Breite (3 : 2).
 * - Früher versteckte der Baustein ein gescheitertes Bild zusätzlich selbst (`visibility` am
 *   Element, als Rückfall für den Fall, dass das Skript der Bildwache fehlt). Das ist seit
 *   25.12.2026 (nachts) weg: Ohne das Skript zeichnet das Bild sich nicht mehr selbst, es gibt also
 *   nichts zu verstecken, und die Angabe hätte den Hintergrund mit versteckt, auch wenn er da ist.
 *
 * Wer hier etwas ändert, prüft es nach (Skripte nur lokal, in
 * docs/privat/shop-snippets/logo-bilder-24122026/): rahmen-probe-lokal.mjs lässt einzelne Abrufe
 * absichtlich scheitern und sieht nach, ob das Bild danach steht und ob je ein Fehlbild sichtbar
 * war; fehlbild-pixel.mjs lässt ALLE Bilder scheitern und vergleicht Bildpunkt für Bildpunkt mit
 * „nichts gezeichnet“ (mit `--modus ohne-skripte` ohne JavaScript); ohne-js-gut.mjs sieht nach, ob
 * ohne JavaScript jedes Bild da ist, wenn nichts scheitert.
 *
 * OHNE JAVASCRIPT HOLT DER BROWSER JEDES BILD SOFORT (26.12.2026): `loading="lazy"` gilt dort nicht.
 * Eine Seite, die viele Bilder „für später“ im HTML trägt, holt sie dann alle auf einmal — und bei
 * 259 Abrufen auf einmal riss die Verbindung zu Vercel in 6 von 23 Aufrufen ab (Länderübersicht;
 * Kopfkommentar von LaenderWand.tsx). Ohne JavaScript holt niemand ein Bild neu, die Fläche bleibt
 * leer. Deshalb: Was ausgeblendet ist, trägt kein Bild. Nachmessen mit abriss-probe.mjs (ruft eine
 * Seite oft auf und hält je Abruf die Fehlermeldung fest) und wand-probe.mjs (Länderwand ohne
 * JavaScript, eingeklappt, aufgeklappt, Suche).
 */

// Pausen vor dem zweiten, dritten und vierten Abruf, in Millisekunden.
const PAUSEN = [250, 1000, 3000];

type Ereignis = SyntheticEvent<HTMLImageElement>;

/**
 * Das Gemeinsame beider Bausteine unten: Wiederholung nach einem Fehler und die Bildwache.
 * `schluessel` gehört als `key` ans Bild, `merken` als `ref`, die beiden Ereignis-Funktionen an
 * `onLoad` und `onError`.
 */
function useNachladen<Q>(src: Q, onLoad?: (e: Ereignis) => void, onError?: (e: Ereignis) => void) {
  // `versuch` zählt die Abrufe für die Zeichnung, `zaehler` hält denselben Wert für die
  // Ereignis-Funktion bereit, die sich nie ändern darf (siehe oben).
  const [versuch, setVersuch] = useState(0);
  const zaehler = useRef(0);
  const uhr = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Eigene Funktionen des Aufrufers (die Länderwand hängt eine an onLoad): über einen Halter
  // gereicht, damit die Ereignis-Funktionen unten trotzdem dieselben bleiben.
  const eigene = useRef({ onLoad, onError });
  useEffect(() => {
    eigene.current = { onLoad, onError };
  }, [onLoad, onError]);

  // Bekommt derselbe Baustein ein anderes Bild (die Länderwand tauscht das Bild des gewählten
  // Landes aus, ohne den Baustein neu einzuhängen), beginnt alles von vorn: Sonst erbte das neue
  // Bild die verbrauchten Wiederholungen des alten und bliebe nach einem Fehler unsichtbar.
  const [quelle, setQuelle] = useState(src);
  if (quelle !== src) {
    setQuelle(src);
    setVersuch(0);
  }
  useEffect(() => {
    zaehler.current = 0;
    if (uhr.current) {
      clearTimeout(uhr.current);
      uhr.current = null;
    }
    return () => {
      if (uhr.current) clearTimeout(uhr.current);
      uhr.current = null;
    };
  }, [src]);

  const beiFehler = useCallback((e: Ereignis) => {
    // Mit Bildwache ist das Bild hier schon unsichtbar (es wurde nie geladen). Die Zeile gilt dem
    // seltenen Fall, dass ein Element nach einem gelungenen Abruf noch einmal lädt und scheitert.
    e.currentTarget.removeAttribute('data-da');
    eigene.current.onError?.(e);
    if (uhr.current || zaehler.current >= PAUSEN.length) return;
    uhr.current = setTimeout(() => {
      uhr.current = null;
      zaehler.current += 1;
      setVersuch(zaehler.current);
    }, PAUSEN[zaehler.current]);
  }, []);

  const beiLaden = useCallback((e: Ereignis) => {
    if (uhr.current) {
      clearTimeout(uhr.current);
      uhr.current = null;
    }
    e.currentTarget.setAttribute('data-da', '');
    eigene.current.onLoad?.(e);
  }, []);

  // Bildwache: sichtbar machen, sobald das Bild geladen ist (Kopfkommentar). Auf das Ereignis des
  // Browsers hören, nicht auf React, und ein schon fertiges Bild sofort zeigen.
  const merken = useCallback((el: HTMLImageElement | null) => {
    if (!el) return;
    const da = () => el.setAttribute('data-da', '');
    if (el.complete && el.naturalWidth > 0) da();
    el.addEventListener('load', da);
    return () => el.removeEventListener('load', da);
  }, []);

  return { versuch, beiFehler, beiLaden, merken };
}

// Die Adresse für den Hintergrund „ohne JavaScript“ als Angabe am Bild (Kopfkommentar).
const mitErsatz = (style: CSSProperties | undefined, adresse: string) => ({ ...style, '--bild': cssAdresse(adresse) }) as CSSProperties;

// Ab dem dritten Abruf eine frische Adresse (Kopfkommentar).
const mitZusatz = (src: string, versuch: number) =>
  versuch >= 2 ? `${src}${src.includes('?') ? '&' : '?'}neu=${versuch}` : src;

export default function ShopBild({ src, alt, style, onLoad, onError, ...rest }: ImageProps) {
  const { versuch, beiFehler, beiLaden, merken } = useNachladen(src, onLoad, onError);
  const adresse = typeof src === 'string' ? mitZusatz(src, versuch) : src;
  // Dieselben Angaben, die next/image gleich an das <img> schreibt: Daraus die eine Fassung für den Hintergrund.
  const { props: fertig } = getImageProps({ ...rest, src: adresse, alt });
  const ersatz = ersatzAdresse(fertig.src, fertig.srcSet, fertig.sizes);

  return (
    <Image
      // Der Schlüssel hängt das <img> neu ein: Ein Element, dessen Abruf gescheitert ist, lädt
      // von selbst nicht noch einmal, und ein anderes Bild soll nie das Merkmal des alten erben.
      key={`${typeof src === 'string' ? src : ''}|${versuch}`}
      {...rest}
      ref={merken}
      src={adresse}
      alt={alt}
      data-shopbild=""
      // Die Bildwache setzt `data-da` schon vor React am Element; React soll das nicht als Abweichung melden.
      suppressHydrationWarning
      style={mitErsatz(style, ersatz)}
      onLoad={beiLaden}
      onError={beiFehler}
    />
  );
}

/**
 * Dasselbe für ein schlichtes <img> ohne next/image: die Bildchen in Warenkorb und Kasse (der Shop
 * hat sie schon klein gerechnet), die Zeichen der Zahlarten (fertige SVG vom Shop) und die
 * Gesichtsmarke (SVG, das next/image ohnehin nur durchreichte). Auch eine Datei von shop.onefam.ch
 * oder aus public/ kann scheitern wie jedes andere Bild.
 */
export function ShopBildSchlicht({
  src,
  alt,
  style,
  onLoad,
  onError,
  ...rest
}: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & { src: string; alt: string }) {
  const { versuch, beiFehler, beiLaden, merken } = useNachladen(src, onLoad, onError);

  const einhaengen = useCallback(
    (el: HTMLImageElement | null) => {
      if (!el) return;
      const ab = merken(el);
      // Wie next/image es für seine Bilder tut: Scheitert ein Bild, bevor React die Seite übernimmt,
      // geht das Fehler-Ereignis verloren. Fertig, aber ohne Breite heisst: gescheitert (oder ein SVG
      // ohne eigene Masse). Die Adresse noch einmal zu setzen löst „geladen“ oder „gescheitert“ neu aus.
      if (el.complete && el.naturalWidth === 0 && el.getAttribute('src')) el.src = el.src;
      return ab;
    },
    [merken],
  );

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={`${src}|${versuch}`}
      {...rest}
      ref={einhaengen}
      src={mitZusatz(src, versuch)}
      alt={alt}
      data-shopbild=""
      suppressHydrationWarning
      style={mitErsatz(style, mitZusatz(src, versuch))}
      onLoad={beiLaden}
      onError={beiFehler}
    />
  );
}
