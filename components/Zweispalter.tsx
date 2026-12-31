import type { ReactNode } from 'react';

/**
 * Kopf links, Inhalt rechts: die Anordnung der Text-Abschnitte der Startseite ab 1024 px.
 *
 * WARUM ES IHN GIBT (31.12.2026, Gesamtprüfung vor der Werbung): Bei „Was ist OneFam?“,
 * „Die Stücke“, „The Family Code“ und „Häufige Fragen“ stand am Computer alles am linken
 * Rand, höchstens 31rem breit. Bei 1440 px blieb die rechte Hälfte des Bildschirms leer,
 * beim Family Code über 1800 px Höhe. Das las sich wie eine Handyseite, die auf dem grossen
 * Bildschirm nur breiter gezogen ist. Labi hat die Fassung an Bildern (heute gegen Vorschlag)
 * freigegeben.
 *
 * DIE MITTE IST DIESELBE LINIE WIE BEI DEN ZWEI FOTOS DER STÜCKE (ProductBridge:
 * md:grid-cols-2 md:gap-10). Zwei gleiche Spalten, 40 px Abstand: So beginnt der Text rechts
 * genau dort, wo darunter das zweite Foto und „Die Länder-Linien“ beginnen, und durch die
 * ganze Seite läuft eine Achse. Wer hier die Spalten ändert, ändert sie dort mit.
 *
 * ERST AB 1024 PX: Darunter ist eine Spalte nur rund 350 px breit, die Überschriften
 * (bis 50 px gross) brächen in vier Zeilen. Handy und Tablet bleiben einspaltig wie vorher.
 *
 * `haftet`: Der Kopf bleibt beim Scrollen stehen, bis der Abschnitt zu Ende ist. Für lange
 * rechte Spalten (Family Code, Fragen): Sonst stünde links nach dem ersten Bildschirm
 * wieder nur Schwarz. top-28 = 112 px, unter der festen Kopfzeile (64 px) mit Luft.
 */
export default function Zweispalter({
  kopf,
  children,
  haftet = false,
}: {
  kopf: ReactNode;
  children: ReactNode;
  haftet?: boolean;
}) {
  return (
    <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10">
      <div className={haftet ? 'lg:sticky lg:top-28' : undefined}>{kopf}</div>
      <div>{children}</div>
    </div>
  );
}
