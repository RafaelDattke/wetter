# Wetter

Schlanke Wetter-App mit Fokus auf Niederschlag. Eine einzige Datei, keine Bibliotheken.

- **Starten:** `index.html` im Browser öffnen.
- **Design anpassen:** Farben, Zeilenhöhe und Schrift stehen ganz oben in `index.html` im Block `:root`. Der erste Wert in `light-dark(...)` gilt im hellen, der zweite im dunklen Modus.

**Risiko und Menge:** Beide kommen aus denselben 40 Rechnungen des DWD-Modells ICON. Das Risiko ist der Anteil der Rechnungen mit Regen, die Menge der Mittelwert genau dieser Rechnungen.

**Regenradar:** Für die nächsten 2 Stunden zählt das DWD-Radar (alle 5 Minuten, 1 km), abgerufen über [Bright Sky](https://brightsky.dev/). Ab einer Stunde wird es zunehmend mit dem Modell gemischt. Vergangene Stunden zeigen die Messung, soweit vorhanden. Außerhalb des Radargebiets bleibt es beim Modell.

Wetterdaten: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0). Schrift: Archivo (SIL Open Font License 1.1).
