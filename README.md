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

## GitHub Actions und Netcup

Der Build-Workflow prüft Pull Requests und Pushes auf `main`. Der Deploy-Workflow wird für `main` manuell gestartet. Er prüft und baut das Projekt und spiegelt `dist/` mit rclone per SFTP. Bei verfügbaren Server-Prüfsummen überspringt rclone inhaltlich identische Dateien. Andernfalls überträgt es den gesamten Build. Nach dem Upload entfernt rclone alles im Ziel, was im Build fehlt. Verwende dafür ein bereits angelegtes Verzeichnis, das ausschließlich diesem Deploy gehört. Benötigte Dateien wie eine eigene `.htaccess` müssen Teil des Builds sein.

Für ein GitHub-Environment namens `netcup` sind die Variablen `NETCUP_HOST`, `NETCUP_USER`, `NETCUP_WEBROOT` und bei abweichendem Port `NETCUP_PORT` vorgesehen. Den SSH-Schlüssel als `NETCUP_SSH_PRIVATE_KEY` und den vorab geprüften Hostschlüsseleintrag als `NETCUP_KNOWN_HOSTS` hinterlegen. Voraussetzung ist ein Netcup-Tarif mit SFTP und eingerichtetem SSH-Schlüssel. Mit einem getrennten Test-Webroot beginnen.
