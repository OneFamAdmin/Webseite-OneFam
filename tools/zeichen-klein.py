#!/usr/bin/env python3
"""Macht aus den grossen Stick-Kacheln die kleinen Fassungen für die Wunschwand.

Warum (05.12.2026): Die Wunschwand auf "Nach Land shoppen" zeigt seit 05.12.2026 ein Raster
aus Stick-Kacheln, bis zu 246 Länder. Die grossen Kacheln in public/shop/zeichen/ wiegen
144–247 KB, zusammen 48 MB; das Raster zeigt sie höchstens 250 px breit. Die kleine Fassung
ist 400 x 500, WebP Qualität 72, im Mittel 44 KB (alle 250 zusammen 11 MB).

Die grosse Kachel wird NIE verändert. Sie ist die geprüfte Quelle
(~/Projekte/onefam-material/mockups/zeichen-stick/erhaben-04122026/); die kleine ist nur
eine Verkleinerung davon (Lanczos), nichts wird neu erzeugt.

Aufruf:
    python3 tools/zeichen-klein.py <slug> [<slug> …]   nur diese Länder neu machen
    python3 tools/zeichen-klein.py --alle              alle neu machen
    python3 tools/zeichen-klein.py --pruefen           nichts schreiben, nur vergleichen

--pruefen meldet, wenn eine kleine Fassung fehlt, übrig ist, das falsche Format hat oder
nicht mehr zur grossen passt (die grosse wurde ersetzt, die kleine nicht), und endet dann
mit Rückgabe 1.
"""
import io
import os
import sys

from PIL import Image

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GROSS = os.path.join(WURZEL, "public", "shop", "zeichen")
KLEIN = os.path.join(GROSS, "klein")
GROESSE = (400, 500)  # Kachel im Raster höchstens 250 px breit (sechs Spalten bei 1680 px), mal 1,6


def klein(slug):
    """Die kleine Fassung als Bytes. Immer derselbe Weg, damit --pruefen Byte für Byte vergleichen kann."""
    bild = Image.open(os.path.join(GROSS, f"{slug}.webp")).convert("RGBA")
    if bild.size != (800, 1000):
        sys.exit(f"{slug}.webp ist {bild.size}, erwartet wird 800 x 1000. Nichts geschrieben.")
    puffer = io.BytesIO()
    bild.resize(GROESSE, Image.LANCZOS).save(puffer, "WEBP", quality=72, alpha_quality=90, method=6)
    return puffer.getvalue()


def slugs(ordner):
    return {f[:-5] for f in os.listdir(ordner) if f.endswith(".webp")} if os.path.isdir(ordner) else set()


def main():
    wahl = sys.argv[1:]
    if not wahl:
        sys.exit(__doc__)
    gross = slugs(GROSS)
    if wahl == ["--pruefen"]:
        vorhanden = slugs(KLEIN)
        fehler = [f"fehlt: {s}" for s in sorted(gross - vorhanden)] + [f"übrig: {s}" for s in sorted(vorhanden - gross)]
        for s in sorted(gross & vorhanden):
            with open(os.path.join(KLEIN, f"{s}.webp"), "rb") as f:
                if f.read() != klein(s):
                    fehler.append(f"passt nicht mehr zur grossen Kachel: {s}")
        print("\n".join(fehler) if fehler else f"{len(gross)} grosse = {len(vorhanden)} kleine Kacheln, alle passen.")
        sys.exit(1 if fehler else 0)
    liste = sorted(gross) if wahl == ["--alle"] else wahl
    unbekannt = [s for s in liste if s not in gross]
    if unbekannt:
        sys.exit(f"Keine grosse Kachel für: {', '.join(unbekannt)}. Nichts geschrieben.")
    os.makedirs(KLEIN, exist_ok=True)
    summe = 0
    for s in liste:
        daten = klein(s)
        with open(os.path.join(KLEIN, f"{s}.webp"), "wb") as f:
            f.write(daten)
        summe += len(daten)
    print(f"{len(liste)} kleine Kacheln geschrieben, zusammen {summe / 1e6:.2f} MB, im Mittel {summe / len(liste) / 1000:.1f} KB.")


if __name__ == "__main__":
    main()
