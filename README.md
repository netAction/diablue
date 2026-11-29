# Diablue

Statische Diablue-Website mit Astro, Alpine.js und Tailwind CSS. Die deutschen Inhalte werden in YAML mit Markdown bearbeitet.

## Vorschau mit Docker Desktop

Docker Desktop starten und im Projektordner ausführen:

```powershell
docker compose up --build --watch
```

Die Vorschau ist unter [localhost:4321](http://localhost:4321) erreichbar. Änderungen in `content/`, `src/` und `public/` werden in den Container synchronisiert. Alternativ mit Node.js 24 lokal `npm install` und `npm run dev` ausführen.

## Inhalte und Templates

| Ordner | Inhalt |
| --- | --- |
| `content/pages/de/` | Deutsche YAML-Dateien mit Titel, Pfad, Template und geordneten Blöcken als Vorlage für alle Sprachfassungen. |
| `content/navigation/` | Startseite, Hauptmenü, Kapitelbaum und Startseitenkacheln als Seiten-IDs. |
| `content/locales/` | Deutsche Oberflächentexte. |
| `content/routes/` und `content/translations/` | URL- und Texttabellen je Fremdsprache. |
| `src/components/` | Redaktionelle Blöcke, gemeinsame Navigation und Speziallayouts. |
| `src/site/` | Aufbereitung der Seiten, Routen und Navigation sowie strukturelle Inhaltsprüfungen. |
| `src/pages/` und `src/layouts/` | Statische Astro-Routen und gemeinsames Website-Layout. |
| `src/templates/` | Seitentemplates, die in der jeweiligen deutschen YAML ausgewählt werden. |
| `src/styles/site.css` | Tailwind-Theme, Grundtypografie und gemeinsame Styles für Markdown, Links, Formfelder und Buttons. |
| `public/media/` | Lokal gepflegte Bilder und Dateien. |

Für reguläre Inhalte gelten die Typen `text`, `image`, `callout`, `table` und `exercise`. Die Dateien im Repository sind redaktionell vertrauenswürdig. Der Markdown-Renderer verarbeitet darin enthaltenes HTML. Der Build prüft auch die Sprach-Links, Footer und lokalen Ziele im erzeugten HTML.

Die Pflege der Sprachfassungen ist in [content/README.md](content/README.md) beschrieben. `npm run translations:missing` erzeugt den Bericht über fehlende Übersetzungen.

## Passwortdialog

Mit `PUBLIC_DIABLUE_DIALOG_CODE` in einer lokalen `.env`-Datei lässt sich der Dialog optional einschalten. Er vergleicht die Eingabe im Browser und merkt die Bestätigung in `localStorage`. Code und HTML werden öffentlich an den Browser ausgeliefert. Der Dialog eignet sich für den Hinweis vor dem Lesen. Daten mit Zugriffsbeschränkung benötigen Schutz am Webserver.

## GitHub Actions und Netcup

Der Build-Workflow prüft Pull Requests und Pushes auf `main`. Der Deploy-Workflow wird für `main` manuell gestartet. Er prüft und baut das Projekt und überträgt den Inhalt von `dist/` in ein bereits angelegtes, separates Zielverzeichnis. Alte Dateien werden beim Upload belassen.

Für ein GitHub-Environment namens `netcup` sind die Variablen `NETCUP_HOST`, `NETCUP_USER`, `NETCUP_WEBROOT` und bei abweichendem Port `NETCUP_PORT` vorgesehen. Den SSH-Schlüssel als `NETCUP_SSH_PRIVATE_KEY` und den vorab geprüften Hostschlüsseleintrag als `NETCUP_KNOWN_HOSTS` hinterlegen. Voraussetzung ist ein Netcup-Tarif mit SFTP und eingerichtetem SSH-Schlüssel. Mit einem getrennten Test-Webroot beginnen. Die optionale Variable `DIABLUE_DIALOG_CODE` wird beim Build öffentlich eingebettet.
