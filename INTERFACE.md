# Diablue verständlicher und leichter bedienbar machen

Diablue wird in drei unterschiedlichen Situationen gebraucht. Eine Familie arbeitet den Kurs Schritt für Schritt durch. Jemand sucht unterwegs eine bestimmte Information. Eine Betreuungsperson braucht einen individuellen Plan für Schule oder Kita. Die nummerierten Kapitel unterstützen vor allem die erste Situation. Die beiden anderen sollten schon auf der Startseite einen erkennbaren Einstieg haben.

**Meine Empfehlung ist, zuerst die Verwechslung von Beispielen und persönlichen Angaben zu verhindern, dann die Rückmeldung in den Übungen zu verbessern.** Für die Optik reichen zunächst wenige gemeinsame Änderungen an Farben, Lesebreite und Abständen. Die eigenen Illustrationen, das ruhige Seitenbild und die schlichte Navigation mit Home und Weiter sind erhaltenswert.

## Reihenfolge

| Wann | Änderung | Woran sich der Erfolg erkennen lässt |
|---|---|---|
| Zuerst | Beispielwerte, Einheiten und Sprache beim Diabetesplan kenntlich machen | Vor dem Export erkennt man, welche Angaben noch aus dem Muster stammen. |
| Zuerst | Fragen und Lösungen mit persönlichen Zielwerten fachlich prüfen | Jede bewertete Antwort lässt sich aus dem beschriebenen Fall ableiten. |
| Zuerst | Quizrückmeldung erklären und Wiederholen ermöglichen | Auch nach einer falschen Antwort ist die Lösung ohne Farberkennung verständlich. |
| Kurzfristig | Kontrast, Lesebreite und Kapitelübersichten verbessern | Texte sind auch auf schmalen und sehr breiten Bildschirmen gut lesbar. |
| Kurzfristig | Direkte Einstiege zum Nachschlagen und zum Plan ergänzen | Wer den Kurs nicht kennt, findet die gesuchte Seite ohne Umweg über den Anhang. |
| Danach | Ein Kapitel didaktisch überarbeiten und mit Familien testen | Die Teilnehmenden können das Gelernte an einem neuen Beispiel erklären. |

## 1. Diabetesplan – Beispiele sicher bearbeiten

[Formular](src/features/diabetesplan/Generator.astro) · [Beispielangaben](content/special/diabetesplan.yaml) · [Einleitung](content/pages/de/diabetesplan.yaml) · [PDF-Ausgabe](src/features/diabetesplan/pdf.ts)

Das Formular ist wie gewünscht vorausgefüllt. Der einleitende Hinweis sagt, die Beispiele „können“ ersetzt werden. Beim Download ist dieser Hinweis längst aus dem Blick. Wer nur den Namen ändert, kann ein persönlich aussehendes Dokument mit fremden Grenzwerten und Maßnahmen erhalten.

- **Den Mustercharakter sichtbar halten.** Über dem Formular „Beispielplan – bitte alle Angaben mit dem individuell vereinbarten Plan abgleichen“ anzeigen. Vor dem Download eine kurze Übersicht der noch ungeprüften Abschnitte mit Sprunglinks anbieten. Auch unveränderte Werte können bewusst richtig sein. Deshalb eine ausdrückliche Bestätigung je Abschnitt erlauben und sie nach einer Änderung dieses Abschnitts zurücknehmen.
- **Einheit direkt am Wert zeigen.** Bei Zielbereichen und Grenzwerten die ausgewählte Einheit am Feld wiederholen. Beim Wechsel alle betroffenen Abschnitte erneut zur Durchsicht markieren. Kein anderes Feld umrechnen, überschreiben oder leeren. Eine fehlende Einheit direkt an der Auswahl melden, wenn Zahlen eingetragen sind.
- **Zwei Wege gleich zu Beginn anbieten.** „Leeren Vordruck herunterladen“ und „Beispiel individuell ausfüllen“. Das Foto verkleinern oder als aufklappbare Vorschau zeigen. Die erste Abschnittsüberschrift „Angaben zum Kind“ auch sichtbar setzen. Auf dem Handy Grenzwert und zugehörige Maßnahme als Paar gruppieren.
- **Das fertige Blatt kontrollierbar machen.** Vor dem Speichern eine Vorschau aus derselben PDF-Definition anbieten. Besonders lange Maßnahmen und Namen auf abgeschnittene Zeilen prüfen. Zeichenlimits allein sagen wenig darüber aus, was in ein Druckfeld passt. Das bestehende PDF-Layout beibehalten.
- **Privatsphäre erklären.** Am Download erläutern, dass das PDF im Browser erzeugt wird. Als Dateinamen standardmäßig „Diabetesplan.pdf“ anbieten. Der aktuelle Code übernimmt den Namen des Kindes in den Dateinamen. Auf gemeinsam genutzten Geräten keine Formulardaten automatisch speichern.
- **Verlust von Eingaben vermeiden.** Beim Sprachwechsel oder Verlassen eines bearbeiteten Formulars vor einem möglichen Verlust warnen. Nach weiteren Änderungen die Meldung über den vorherigen Download zurücksetzen.

**Abnahmetest** – Nur den Namen ändern, dann die Einheit wechseln. Alle anderen Eingaben bleiben Zeichen für Zeichen erhalten. Vor dem Export sind ungeprüfte Angaben erkennbar. Der leere Vordruck bleibt unabhängig davon direkt verfügbar.

## 2. Übungen – aus einer falschen Antwort lernen

[Darstellung](src/components/Exercise.astro) · [Auswertung](src/scripts/exercise.ts) · [Übung zur Messung](content/pages/de/uebung-blutzucker-gewebezucker.yaml)

Von 70 Aufgaben haben 36 eine richtige Auswahl, 23 mehrere richtige Antworten und 11 eine aufklappbare Lösung. Bei den 59 Auswahlaufgaben sperrt die Auswertung alle Antworten. Die ausführliche Lösung erscheint nur bei Erfolg. Nach einer falschen Antwort sieht man zwar grüne Häkchen, erhält aber einen anderen Text. In Kapitel 2 steht dort „Probiere es später noch einmal!“. Auf der Seite fehlt die passende Aktion.

### Ein einheitlicher Ablauf

1. Vor der Auswahl sagen, was zu tun ist. Bei Mehrfachauswahl etwa „Wähle drei Antworten. Nach der dritten erscheint die Lösung.“ Den Zähler direkt bei der Frage platzieren.
2. Die direkte Auswertung und die Zeichen ✓ und ✕ beibehalten. Im Rückmeldungsbereich die richtige Antwort ausschreiben und kurz begründen. Bei Mehrfachauswahl zwischen richtig gewählt, übersehen und irrtümlich gewählt unterscheiden.
3. Die Erklärung unabhängig vom Ergebnis zeigen. Hinweise zu einer typischen Verwechslung ergänzen. Einleitendes „Richtig!“ aus dem Lösungstext herauslösen, damit es nach einem Fehler nicht erscheint.
4. „Aufgabe wiederholen“ anbieten. Nur diese Aufgabe zurücksetzen und den Fokus zur Frage zurückführen. Andere Antworten und die Leseposition erhalten. Einen zusätzlichen Prüfen-Button braucht es dafür nicht.

Die Symbole an den Antworten sind für assistive Technik ausgeblendet. Der Auswahlzustand sagt nur, was angeklickt wurde. Die Rückmeldung sollte deshalb auch vorgelesen vollständig sein. Den bestehenden Fokuswechsel mit einem Screenreader testen und doppelte Ansagen vermeiden.

### Drei Stellen für die Redaktion

| Fundstelle | Problem | Vorschlag |
|---|---|---|
| [Messung, Aufgabe 1](content/pages/de/uebung-blutzucker-gewebezucker.yaml) | Die Frage betrifft Werte **vor** dem Essen. Die Erklärung wechselt zu Werten **nach** dem Essen. Erst die Fehlermeldung erwähnt individuelle Zielwerte. | Einen fiktiven Plan als Grundlage zeigen. Fragen, welche Zeile die Lehrerin für die genannte Situation braucht. Die Lösung an genau dieser Zeile erklären. |
| [Krankheitsbild, Aufgabe 4](content/pages/de/uebung-diabetes-insulin.yaml), [Insulin, Aufgabe 6](content/pages/de/uebung-insulin.yaml), [Vorsorge, Aufgabe 3](content/pages/de/uebung-gesunderhaltung-vorsorge.yaml) | Alle Optionen sind richtig. Der Zähler verrät, dass man alles anklicken muss. | Als Merkliste gestalten oder eine echte Unterscheidung abfragen. Beim Build vor dieser Konstellation warnen. |
| [Lebensmittel](content/pages/de/uebung-lebensmittel.yaml) | Zehn Bildaufgaben verwenden „ja“ und „nein“. Weiter unten ist die gemeinsame Frage kaum noch präsent. | Die gemeinsame Frage kurz an jeder Aufgabe wiederholen oder die Antworten selbsterklärend beschriften. Nach einigen Beispielen nach dem erkannten Muster fragen. |

Bei den [Abschlussübungen](content/pages/de/abschlussuebungen.yaml) vor „Lösung aufdecken“ zum eigenen Erklären einladen. Danach eine mögliche Begründung und einen Link zum passenden Lernabschnitt zeigen. Eine aufgedeckte Lösung zählt nicht als beherrschtes Wissen. Auf Punkte, Zeitdruck und gesperrte Kapitel würde ich verzichten.

## 3. Kurs und Nachschlagewerk – unterschiedliche Wege zur selben Seite

[Kapitelbaum und Menü](content/navigation/site.yaml) · [Kapitelübersicht](src/components/site/ChapterIndex.astro) · [Reihenfolge](src/site/navigation.ts)

- **Startseite** – Unter dem kurzen Einführungstext „Mit Kapitel 1 beginnen“ und „Diabetesplan für Schule und Kita“ anbieten. Darunter die vertrauten Kacheln. Für häufig gesuchte Themen wie Unterzuckerung, Überzuckerung und die Kohlenhydrattabelle eine kompakte Liste „Schnell nachschlagen“ erproben. Auf vorhandene Seiten verlinken, damit die Redaktion jeden Inhalt nur einmal pflegt.
- **Aussagekräftige Namen** – „Zucker-Einfluss“ durch „Was beeinflusst die Zuckerwerte?“ ersetzen. „Sonstiges“ könnte „Alltag, Schule und Reisen“ heißen. „Anhang“ als „Tabellen, Diabetesplan und Hilfsmittel“ beschriften. Auch für Screenreader sollte die Kachelnavigation auf der Startseite „Kapitelübersicht“ heißen. Aktuell heißt sie dort „In diesem Kapitel“.
- **Kapitelübersicht** – Im Insulinkapitel stehen zehn eng gesetzte Textlinks. Die ganze Zeile antippbar machen und die Übung durch eine eigene Zwischenüberschrift absetzen. Längere Listen nach Fragen gruppieren, etwa „Welche Insuline gibt es?“ und „Wie werden sie angewendet?“. Kurze Kapitel brauchen keine zusätzlichen Gruppen.
- **Orientierung unterwegs** – Neben dem Kapitelnamen dezent „Seite 4 von 10“ anzeigen. Die Zahl beschreibt den Ort, keinen Lernerfolg. Den Rücklink im Kopf als „Zur Übersicht von Kapitel 3“ benennen. Er führt zur Übersicht, auch wenn der Pfeil eine vorherige Seite vermuten lässt.
- **Ein sichtbares Ende** – Der letzte Eintrag und Seiten außerhalb des Kurses führen über Weiter zum Kursanfang. Den Footer mit seinen zwei Aktionen behalten. Direkt darüber das nächste Ziel nennen, etwa „Als Nächstes beginnt Kapitel 1“. Nach den Abschlussübungen den Übergang zu den Materialien ausdrücklich markieren. Den Lizenzhinweis auf der Startseite belassen.

**Abnahmetest** – Eine Person, die Diablue noch nie benutzt hat, findet von der Startseite aus den Plan in einem Schritt. Auf einer per Direktlink geöffneten Lektion kann sie Kapitel, Rückweg und nächstes Ziel benennen.

## 4. Gestaltung – wenige Regeln für das ganze Projekt

[Farben und Typografie](src/styles/site.css) · [Seitenrahmen](src/templates/PageFrame.astro) · [Bilder und Tabellen](src/components/Block.astro)

### Farben nach ihrer Aufgabe einsetzen

Die folgenden Kontrastverhältnisse sind für deckende Farben aus dem Theme berechnet. Als Gestaltungsziel empfehle ich mindestens 4,5 zu 1 für normale Schrift und 3 zu 1 für große Schrift und notwendige Konturen von Bedienelementen.

| Kombination | Kontrast | Empfehlung |
|---|---:|---|
| Orange `#f48c42` auf Weiß | 2,42 zu 1 | Das helle Orange für Illustrationen behalten. Für die Einleitung ein dunkleres Orange als Textfarbe festlegen. |
| Weiß auf Headerblau `#5b94be` | 3,27 zu 1 | Für kleine Sprach- und Kapitellabels den Hintergrund abdunkeln oder dunkle Schrift verwenden. |
| Weiß auf Menü- und Footerblau `#44738f` | 5,13 zu 1 | Den vorhandenen Ton auch im Header ausprobieren. |
| Feldrand `#ccc` auf Weiß | 1,61 zu 1 | Die Feldkontur verstärken, damit Eingaben vom Hintergrund unterscheidbar sind. |

### Lesebreite und visuelle Hierarchie

- Bei 1.440 Pixeln Fensterbreite war die erste Quizfrage in Kapitel 2 rund 1.140 Pixel breit. Fließtext, Fragen und Rückmeldungen gemeinsam auf etwa 65 Zeichen pro Zeile begrenzen. Tabellen, Kachelraster und komplexe Grafiken dürfen breiter bleiben.
- Mehrzeilige Quizantworten innerhalb einer Aufgabe gleich breit setzen und links ausrichten. Am Ende Platz für das Symbol reservieren, damit der Text nach der Auswahl nicht umbricht. Kurze Ja/Nein-Paare dürfen kompakt bleiben. Die gemeinsame Button-Gestaltung für Formular und Quiz beibehalten.
- Bild und zugehörige Frage enger zusammenstellen als zwei aufeinanderfolgende Aufgaben. Bei Diagrammen eine kurze Bildunterschrift mit der Kernaussage ergänzen. Große Schaubilder bei Bedarf vergrößerbar machen. Für Bildblöcke das Seitenverhältnis reservieren, damit beim Nachladen keine Antwort unter dem Finger verrutscht.
- Diese Regeln zentral im Theme und in den vorhandenen Komponenten umsetzen. Abstände und Schriftgrößen gehören nicht als neue Optionen in jede Seiten-YAML.

## 5. Wissen erklären und wiederfinden

**Ein Kapitel als Pilot überarbeiten.** Kapitel 2 eignet sich, weil es eine Alltagsfrage, Messgeräte, Fachbegriffe und eine Übung verbindet. Für den Pilot schlage ich fünf Schritte vor.

1. **Eine Leitfrage stellen.** „Was misst das Gerät, und in welcher Einheit zeigt es den Wert an?“
2. **Den Unterschied sichtbar machen.** Zwei beschriftete Abbildungen nebeneinander zeigen, auf dem Handy untereinander. Je ein Satz erklärt, worauf man achten soll.
3. **Ein Beispiel gemeinsam lesen.** Auf einer fiktiven Anzeige Messwert und Einheit markieren. Im Begleittext dieselben Begriffe verwenden.
4. **Das Wissen übertragen.** Eine andere Anzeige zeigen und die Einheit selbst erkennen lassen. Die Rückmeldung erklärt, welches Detail ausschlaggebend war.
5. **Kurz zusammenfassen.** Zwei Merksätze und ein Link zur passenden Übung reichen. Wer etwas nachschlagen will, kann direkt zum betreffenden Abschnitt springen.

**Eine Ansprache wählen.** Formulierungen wie „Die Lehrerin Ihres Kindes fragt Sie bzw. deine Lehrerin fragt dich“ erschweren schon das Verstehen der Aufgabe. Eine neutrale Fallgeschichte funktioniert für mehrere Altersgruppen. Etwa so lässt sich die Frage stellen. „Mias Lehrerin schaut in den Diabetesplan. Welche Angabe gilt vor dem Mittagessen?“ Erst danach folgt die kurze Handlungsanweisung. Abkürzungen wie KE, BE und AID beim ersten Auftreten erklären, auch auf Seiten, die häufig direkt aufgerufen werden.

**Tabellen am Suchverhalten ausrichten.** In der [Kohlenhydrattabelle](content/pages/de/ke-tabelle.yaml) steht das gesuchte Lebensmittel in der dritten Spalte. Es sollte zuerst stehen und als Zeilenüberschrift ausgezeichnet sein. Die Lebensmittelgruppe als Tabellenüberschrift setzen und die Bezugsmenge pro Tabelle wiederholen. Bei [Pedros Beispieltabelle](content/pages/de/insulindosierungstabelle.yaml) den Namen und den Beispielcharakter unmittelbar an der Tabelle nennen, damit der Kontext auch beim Drucken oder Teilen erhalten bleibt.

**Bilder als Teil der Erklärung behandeln.** Die [Brotbox-Aufgabe](content/pages/de/uebung-ke-abgebildet.yaml) beschreibt die sichtbaren Lebensmittel bereits im Alternativtext. Das ist ein gutes Vorbild. Bei jeder Bildaufgabe prüfen, ob ohne Bild dieselben Informationen zur Verfügung stehen, ohne die Lösung zu verraten. Bei komplexen Diagrammen eine sichtbare Beschreibung oder Datentabelle ergänzen.

**Fachliche Freigabe sichtbar machen.** Bei Inhalten zu Grenzwerten, Dosierungen und akuten Situationen Beispiele und individuell vereinbarte Maßnahmen klar auseinanderhalten. Fachlich geprüfte Kurzfassungen vor längeren Erklärungen platzieren. Verantwortliche Stelle und Datum der letzten inhaltlichen Prüfung nur anzeigen, wenn beides tatsächlich dokumentiert ist.

## 6. Sprachen und Barrieren

Im englischen Diabetesplan stehen englische Feldnamen neben deutschen Maßnahmen. Wer die Oberfläche versteht, kann deshalb noch nicht unbedingt den ausgefüllten Plan lesen.

- Formularsprache, Sprache der Beispieltexte und Sprache der gedruckten Vorlage vor dem Ausfüllen nennen. Fehlende Übersetzungen offen anzeigen. Persönliche Eingaben unverändert lassen. Deutsche Textpassagen auf fremdsprachigen Seiten mit `lang="de"` kennzeichnen.
- Flaggen und Kürzel beibehalten und die Sprachen in der Auswahlliste mit ihren Eigennamen anzeigen. Bei einer Textänderung im Deutschen die betroffenen Übersetzungen gezielt zur Prüfung vorlegen. Besonders wichtig sind Fragen, Antworten und Erklärungen als zusammengehörige Gruppe.
- Auf arabischen Seiten Wertebereiche, Uhrzeiten und Einheiten auf korrekte Leserichtung prüfen. Zahlen und Einheit zusammenhalten. An langen deutschen und türkischen Beschriftungen testen, ob die Sprachwahl sichtbar bleibt.
- Überschriften nach Bedeutung auszeichnen. Beispielsweise ist Pedros einleitende Fallbeschreibung derzeit eine Überschrift der dritten Ebene. Sie wäre als Absatz leichter zu lesen und würde die Überschriftennavigation nicht belasten. Auf langen Übungsseiten echte Aufgabenüberschriften und im HTML lesbare Nummern anbieten.
- Den vorhandenen Sprunglink, sichtbare Fokusmarkierungen, native Dialoge und aufklappbare Lösungen erhalten. Bei Tabellen mit seitlichem Überlauf einen sichtbaren Scrollhinweis und einen per Tastatur bedienbaren Bereich vorsehen. Ohne JavaScript sollte eine Auswahlaufgabe zumindest ihre Lösung zum Aufklappen anbieten.

## 7. So würde ich die Änderungen überprüfen

| Test | Beobachtung, auf die es ankommt |
|---|---|
| Handy mit 320–390 Pixeln Breite und Desktop mit vergrößerter Schrift | Keine abgeschnittenen Einheiten oder Beschriftungen. Nur breite Tabellen scrollen seitlich. |
| Tastatur und Screenreader | Menü öffnen und schließen, Sprache wechseln, Aufgabe falsch beantworten und wiederholen. Fokus, richtige Antwort und Begründung sind eindeutig. |
| Hoher Kontrast und ausgeschaltete Farben | Auswahl, Fehler, Erfolg und Fokus bleiben unterscheidbar. |
| Plan mit fiktiven Angaben | Leervordruck, Einheitenwechsel, lange mehrzeilige Maßnahmen, Sprachwechsel und Ausdruck prüfen. Keine stillen Änderungen oder abgeschnittenen Angaben. |
| Kurzer Test mit Eltern, Jugendlichen und einer Betreuungsperson | Ohne Anleitung den Plan finden, eine unbekannte Fallfrage lösen und die Begründung in eigenen Worten erklären. Festhalten, wo Hilfe nötig war. |

## Grundlage und Grenzen

Stand 4. Dezember 2026, Repository-Stand `59305c3`. Ausgewertet wurden die Struktur der 73 deutschen Seiten, die 70 Aufgaben, die Navigationsdaten und die zuständigen Komponenten. Sichtproben im vorhandenen lokalen Build umfassten Startseite, Insulinübersicht, Diabetesplan und eine falsch beantwortete Messungsaufgabe bei 360 Pixeln Breite. Die Breite der Quizfrage wurde zusätzlich bei 1.440 Pixeln geprüft. Die englischen Formulartexte wurden im erzeugten HTML kontrolliert.

Die vorgeschlagenen Abnahmetests stehen noch aus. Insbesondere wurden kein PDF-Ausdruck, kein Screenreader und keine vollständige Sprachfassung getestet. Die medizinische Richtigkeit der Inhalte und Beispielwerte wurde nicht bewertet.
