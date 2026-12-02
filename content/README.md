# Diablue-Inhalte

Die deutschen YAML-Dateien in `pages/de/` enthalten den vollständigen redaktionellen Aufbau der jeweiligen Seite. Der Dateiname ohne Endung ist der Seitenschlüssel. In Markdown erzeugt ein einzelner Zeilenumbruch einen sichtbaren Umbruch, eine Leerzeile beginnt einen neuen Absatz. Bildreferenzen mit `/media/` zeigen auf `public/media/`.

- `navigation/site.yaml` enthält den Startseitenschlüssel, das Hauptmenü, den Kapitelbaum und die Kacheln der Startseite.
- `meta/` enthält die verfügbaren Sprachen, deren Schreibrichtung und die Website-Daten. Der Spracheinstieg ergibt sich aus dem Sprachcode.
- `locales/de.yaml` enthält die deutschen Oberflächentexte, etwa für Navigation und PDF-Schaltflächen.
- `routes/` enthält je Fremdsprache eine YAML-Datei mit den Zielpfaden nach Seitenschlüssel. Für neue Seiten ohne Eintrag verwendet Astro den deutschen Pfad mit dem Sprachpräfix.
- `translations/` enthält je Fremdsprache eine Texttabelle als JSON. Der Schlüssel ist der exakte deutsche Feldwert einschließlich seiner Markdown-Formatierung. Fehlende Einträge erscheinen auf der Seite auf Deutsch.
- `special/diabetesplan.yaml` enthält die Formularfelder, Beispielwerte und Einheiten. Beschriftungen laufen über die Texttabellen. Die PDF-Vorlage liegt beim Generator.

„Weiter“ folgt dem Kapitelbaum in der eingetragenen Reihenfolge. Nach der letzten Kursseite und von Seiten außerhalb des Kurses geht es zum ersten Kapitel. Auf den Startseiten steht der Lizenzhinweis aus `meta/site.yaml` anstelle der beiden Footer-Links.

Die Vorsorgeseite beschreibt ihren Vergleich unter `comparison`. Die Infoseite zum Diabetesplan beschreibt den Generator-Link unter `planLink`. Das jeweilige Template legt die Ausgabe dieser beiden Seitenelemente fest.

Im deutschen Export sind 68 Elternseiten und fünf Standardseiten vorhanden. Die sechs Übersetzungsdateien beziehen sich auf diese Seiten. Die zusätzlichen Sprachseiten „Schulungsmaterial“ und „Farben“ haben im deutschen Export keine Gegenstücke und stehen deshalb außerhalb dieser Zuordnung. Das gleiche Bild wird sprachübergreifend über dieselbe lokale Datei referenziert.

## Übersetzungen pflegen

Der normale Eintrag ist beispielsweise `"Weiter": "Next"`. Braucht eine Seite eine abweichende Fassung, kann derselbe Eintrag einen Standardwert und Ausnahmen nach Seitenschlüssel enthalten.

```json
{
  "Weiter": {
    "default": "Next",
    "pages": {
      "abschlussuebungen": "Continue"
    }
  }
}
```

Bei Menüeinträgen und Kapitelkacheln ist der Seitenschlüssel der des verlinkten Ziels. Technische Feldwerte wie Quiz-IDs und Blocktypen bleiben in der deutschen Struktur. Interne Seitenlinks in Blöcken und Markdown werden anhand der URL-Tabelle aufgelöst. Ein abweichendes Bild lässt sich in der Texttabelle mit dem deutschen `/media/`-Pfad als Schlüssel und dem gewünschten lokalen Bildpfad als Wert eintragen.

`npm run translations:missing` liest die Inhaltsdateien und schreibt einen Bericht mit den fehlenden Texten und betroffenen Seitenschlüsseln nach `.astro/missing-translations.json`. Bei einer eindeutigen Entsprechung mit anderer Leerraum- oder Satzendzeichensetzung enthält der Bericht den bisherigen Text und seine Übersetzung als Vorschlag. Die Texttabellen bearbeitest du direkt. Alte Einträge bleiben für eine spätere Rückkehr zum selben deutschen Wortlaut verfügbar.

Die Sprachauswahl verlinkt jede Sprachfassung derselben Seite. Beim direkten Aufruf der deutschen Startseite gilt eine zuvor gewählte Sprache vor den Spracheinstellungen des Browsers.

Die Bilder sind unter `public/media/` nach Kapiteln und Standardseiten geordnet. Kapitelkacheln liegen in `kapitelkacheln/`, Logo und Icons in `marke/`. Bilder, die mehrere Bereiche verwenden, liegen in `gemeinsam/`.

Bildblöcke haben ein optionales Feld `size`. Die Breitenstufen sind `icon` (72 px), `compact` (200 px), `narrow` (400 px), `medium` (600 px), `content` (800 px, Standard), `wide` (1024 px) und `full` (Inhaltsbreite). Auf schmalen Bildschirmen schrumpfen sie mit ihrem Container.
