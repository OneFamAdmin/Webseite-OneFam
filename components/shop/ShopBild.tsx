'use client';

import Image, { type ImageProps } from 'next/image';
import { type SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react';

/**
 * Ein Bild des Shops, das einen gescheiterten Abruf von selbst wiederholt.
 *
 * Warum es das gibt (25.12.2026): Bei der Prüfung in der iPhone-Umgebung stand auf der
 * Produktseite von Logo White einmal statt des Bildes ein leerer Rahmen mit dem Alt-Text
 * und einem Fragezeichen. Die Datei war in Ordnung (200, Prüfsumme gleich dem Repo), der
 * eine Abruf war gescheitert; in 32 weiteren Durchläufen mit 768 Bildern kam es nicht wieder.
 * Ein einzelner Abruf kann auf jedem Handy scheitern (Funkloch, Netzwechsel). Ohne diesen
 * Baustein bleibt der Rahmen dann stehen, bis die Seite neu geladen wird.
 *
 * Was er tut:
 * - Scheitert ein Abruf, wird das Bild sofort unsichtbar. So zeigt der Browser weder den
 *   Rahmen noch den Alt-Text noch das Fragezeichen, sondern die dunkle Fläche der Seite.
 * - Nach einer kurzen Pause wird das Bild neu eingehängt und damit neu abgerufen, bis zu
 *   dreimal. Der zweite Abruf geht an dieselbe Adresse; ab dem dritten hängt "?neu=<n>"
 *   daran, damit auch eine verdorbene Antwort im Zwischenspeicher des Browsers umgangen
 *   wird. Der Shop und Vercel liefern die Datei mit und ohne diesen Zusatz gleich aus.
 * - Scheitern alle Abrufe, bleibt die Fläche leer. Das ist kein schönes Bild, aber kein
 *   Fehlerbild.
 *
 * Zwei Dinge, die beim Bauen aufgefallen sind (beide gemessen, 25.12.2026):
 * - Die beiden Ereignis-Funktionen müssen über alle Zeichnungen DIESELBEN bleiben (useCallback
 *   ohne Abhängigkeiten). next/image hängt seine ref-Funktion an `onError`; ändert sich die, setzt
 *   es `img.src = img.src` neu — in Chrome startet das den Abruf noch einmal, und das Bild war
 *   geladen, aber unsichtbar.
 * - Unsichtbar wird das Bild im Ereignis selbst, direkt am Element, nicht erst über den Zustand:
 *   Bis React neu gezeichnet hat, stünde der Rahmen sonst ein, zwei Bilder lang da.
 *
 * Wer hier etwas ändert, prüft es mit rahmen-probe-lokal.mjs nach (nur lokal, in
 * docs/privat/shop-snippets/logo-bilder-24122026/): Das Skript lässt Abrufe absichtlich scheitern
 * und sieht nach, ob das Bild danach steht und ob je ein Fehlbild gezeichnet wurde.
 */

// Pausen vor dem zweiten, dritten und vierten Abruf, in Millisekunden.
const PAUSEN = [250, 1000, 3000];

export default function ShopBild({ src, alt, style, onLoad, onError, ...rest }: ImageProps) {
  // `versuch` zählt die Abrufe für die Zeichnung, `zaehler` hält denselben Wert für die
  // Ereignis-Funktion bereit, die sich nie ändern darf (siehe oben).
  const [versuch, setVersuch] = useState(0);
  const [fehlt, setFehlt] = useState(false);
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
    setFehlt(false);
  }
  useEffect(() => {
    zaehler.current = 0;
    if (uhr.current) {
      clearTimeout(uhr.current);
      uhr.current = null;
    }
    // Beim Aushängen läuft dieselbe Aufräumarbeit: keine Uhr darf den Baustein überleben.
    return () => {
      if (uhr.current) clearTimeout(uhr.current);
      uhr.current = null;
    };
  }, [src]);

  const beiFehler = useCallback((e: SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.style.visibility = 'hidden';
    setFehlt(true);
    eigene.current.onError?.(e);
    if (uhr.current || zaehler.current >= PAUSEN.length) return;
    uhr.current = setTimeout(() => {
      uhr.current = null;
      zaehler.current += 1;
      setVersuch(zaehler.current);
      setFehlt(false);
    }, PAUSEN[zaehler.current]);
  }, []);

  const beiLaden = useCallback((e: SyntheticEvent<HTMLImageElement>) => {
    // Das Bild steht: keine Wiederholung mehr nötig, und sichtbar muss es sein.
    if (uhr.current) {
      clearTimeout(uhr.current);
      uhr.current = null;
    }
    e.currentTarget.style.visibility = '';
    setFehlt(false);
    eigene.current.onLoad?.(e);
  }, []);

  // Ab dem dritten Abruf eine Adresse, die der Browser noch nicht kennt.
  const adresse =
    versuch >= 2 && typeof src === 'string' ? `${src}${src.includes('?') ? '&' : '?'}neu=${versuch}` : src;

  return (
    <Image
      key={versuch}
      {...rest}
      src={adresse}
      alt={alt}
      style={fehlt ? { ...style, visibility: 'hidden' } : style}
      onLoad={beiLaden}
      onError={beiFehler}
    />
  );
}
