---
title: Super Commit: Nutzungsanleitung
description: Erfahren Sie, wann sich Super Commit eignet, wie es ausgelöst wird, welcher Bestätigungsablauf gilt und welche Einschränkungen bestehen, damit Git-Commit-Nachrichten einheitlicher und besser werden.
---

## Überblick

### Was ist Super Commit

Super Commit liest die aktuellen Codeänderungen und erstellt daraus Commit-Nachrichten nach Conventional Commits. Das Ziel ist einfach: weniger Zeit für das Schreiben von Commits, dafür ein übersichtlicherer Verlauf.

Diese Szenarien eignen sich besonders dafür:
- Viele Codeänderungen müssen schnell committet werden
- Das einheitliche Format der Commit-Nachrichten soll erhalten bleiben
- Mehrere zusammenhängende Dateien sollen in kombinierten Commits verarbeitet werden
- Multi-Repository-Projekte, die mit MonoSpecs verwaltet werden

### Vergleich mit dem manuellen Commit

| Merkmal | Manueller Commit | Super Commit |
|------|-------------|-------------------|
| **Commit-Qualität** | Hängt von persönlicher Erfahrung und Gewohnheit ab, die Qualität schwankt | Auf Basis bewährter Praktiken automatisch erzeugt, gleichbleibende Qualität |
| **Geschwindigkeit** | Erfordert sorgfältiges Nachdenken und Formulieren | Ein Klick startet den Vorgang, die KI analysiert und erstellt die Nachricht |
| **Konsistenz** | Stilistische Abweichungen treten leicht auf | Folgt einem einheitlichen Format und hält den Stil konsistent |
| **Verarbeitung mehrerer Repositories** | Jedes Repository muss einzeln committet werden | Erkennt das richtige Repository automatisch und committet dort |
| **Gruppierung von Commits** | Sie entscheiden manuell, welche Änderungen zusammengehören | Die KI analysiert die Änderungen und gruppiert sie sinnvoll |

### Hauptvorteile

- **Zeitersparnis**: Keine manuell geschriebenen Commit-Nachrichten, ein Klick genügt
- **Bessere Qualität**: Wird aus dem Kontext der Codeänderungen erzeugt und bildet die Änderungen genauer ab
- **Einheitlicher Stil**: Folgt automatisch der Conventional-Commits-Spezifikation und hält den Commit-Verlauf übersichtlich
- **Intelligente Gruppierung**: Die KI erkennt zusammengehörige Änderungen und ordnet sie in sinnvolle Commits
- **Unterstützung mehrerer Repositories**: In Projekten mit MonoSpecs werden Änderungen automatisch im richtigen Unterrepository committet
- **Nachvollziehbarkeit**: Hängt automatisch den derzeit gültigen Co-Authored-By-Eintrag an und lässt Name und E-Mail auf Projekt- und globaler Ebene anpassen

## Schnellstart

### Funktion auslösen

Finden Sie im Git-Tab von HagiCode die Schaltfläche „Super Commit“ und klicken Sie darauf.

![Schaltfläche Super Commit](../../img/screenshots/product/git-super-commit/original.avif)

Diese Schaltfläche befindet sich im Git-Aktionsbereich an gut sichtbarer Stelle, meist neben der üblichen Commit-Aktion.

**Wichtiger Hinweis**: Super Commit betrifft die nicht committeten Änderungen im ausgewählten Repository (sowohl gestagte als auch ungestagte Dateien) und erstellt tatsächlich einen Commit. Zum Rückgängigmachen verwenden Sie bitte Git selbst.

Super Commit wirkt auf das Repository, das im Git-Tab gerade fokussiert ist.

### Bestätigung vor dem Start

Nach dem Klick startet der Vorgang nicht sofort. Zuerst öffnet sich die Bestätigungsschublade „Super Commit-Bestätigung“. Sie fasst die Anzahl der Repositories mit Änderungen zusammen und zeigt die Optionen für diesen Lauf zur Bestätigung. Hat das ausgewählte Repository keine nicht committeten Änderungen, ist die Schaltfläche **Super Commit** deaktiviert und zeigt den Hinweis „Super Commit benötigt nicht committete Änderungen in diesem Repository.“ an.

![Bestätigungsschublade von Super Commit](../../img/screenshots/guides/super-commit-confirmation/original.avif)

Die Schublade enthält folgende Optionen:
- **Git Profile** (Git-Autorenprofil): Pflichtfeld. Wählen Sie ein gültiges, gespeichertes Git-Profil. Es wird in den Prompt der KI geschrieben und dient als Autor dieses Commits. Ohne gültiges Profil müssen Sie es zuerst unter [Git-Einstellungen](/de-DE/user-guide/settings#git) anlegen.
- **Target branch strategy** (Strategie für den Zielbranch): Entweder bleiben Sie beim aktuellen Branch oder Sie erstellen auf Basis des aktuellen Branches einen neuen. Der neue Branch kann den von Ihnen eingegebenen Namen erhalten (ist der Name bereits vergeben, bleibt die Bestätigungsschaltfläche deaktiviert, und es erscheint der Hinweis „Der Branch-Name ist bereits vorhanden, bitte wählen Sie einen anderen Namen.“) oder die KI erzeugt anhand der Änderungen einen Namen im kebab-case.
- **Push to remote after commit** (nach dem Commit an das Remote pushen): Optional. Beim aktuellen Branch wird eine Fast-Forward-Sicherheitsprüfung durchgeführt. Ein neuer Branch wird beim ersten Veröffentlichen gepusht und mit einem Upstream-Branch verknüpft.
- **Git Pull --rebase Before Push** (vor dem Push pull --rebase ausführen): Setzt voraus, dass Push aktiviert ist. Die Option gilt nur für das Beibehalten des aktuellen Branches; bei einem neuen Branch wird sie nicht ausgeführt.
- **Signed-off-by** (nur für diesen Lauf): Ist die Option aktiviert, erzeugt dieser Lauf gemäß dem gewählten Git-Profil den Git-Standard-Trailer Signed-off-by. Der Standardwert wird in den Git-Einstellungen konfiguriert, der Schalter hier wirkt nur auf diesen Lauf.
- **Co-Authored-By**: Die Signaturart für diesen Lauf, siehe unten [Signatur bei einzelnen Läufen](#signatur-bei-einzelnen-läufen).
- **Execution Assignee** (ausführender Agent): Sie können für diesen Lauf einen Agent festlegen. Ohne Angabe wird der aktuelle Ersatz-Executor von Super Commit verwendet.
- **Confirm and Start Processing** (Bestätigen und Verarbeitung starten): Nach der Bestätigung läuft die Aufgabe im Hintergrund weiter. Sie können die Schublade schließen und weiterarbeiten.

Prüfen Sie bei der ersten Verwendung zuerst den Repository-Umfang, den Zielbranch und die Push-Optionen, bevor Sie die Verarbeitung starten.

### Ergebnis ansehen

Nach der Bestätigung läuft die Aufgabe im Hintergrund. Die Laufleiste oben im Git-Tab zeigt den Fortschritt beim Prüfen der Repositories und beim Starten der Aufgabe. Ist die Aufgabe beendet, ist der Commit angelegt. Wie Sie das Ergebnis ansehen, steht im folgenden Abschnitt.

**Hinweis**: Super Commit führt den Git-Commit automatisch aus, Sie müssen keinen `git commit` mehr manuell ausführen. Um das Ergebnis anzusehen, können Sie:

1. Im Git-Tab den erzeugten Commit-Verlauf ansehen
2. Im Terminal mit `git log` die Details der Commits anzeigen
3. Mit `git show <commit-hash>` den vollständigen Inhalt eines einzelnen Commits anzeigen

## Funktionsweise im Detail

### Ablauf der KI-Analyse

Super Commit analysiert Ihre Codeänderungen in folgenden Schritten:

1. **Arbeitsbereich auslesen**: Das System sammelt alle geänderten, neu hinzugefügten und gelöschten Dateien
2. **Dateiinhalte analysieren**: Die KI erfasst die Änderungen in jeder Datei genau
3. **Zusammenhänge erkennen**: Anhand von Inhalt und Dateipfaden wird ermittelt, welche Änderungen zusammengehören
4. **Commit-Struktur erzeugen**: Die Änderungen werden in mehrere logische Commits gruppiert, wobei jeder Commit eine eigenständige Funktion oder Korrektur darstellt
5. **Commit-Nachrichten schreiben**: Für jeden Commit wird eine beschreibende Nachricht nach Conventional Commits erstellt

### Format der Commit-Nachrichten

Die KI erzeugt Commit-Nachrichten nach Conventional Commits im folgenden Format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

- **type**: Commit-Typ (z. B. feat, fix, docs, style, refactor, test, chore)
- **scope**: Geltungsbereich (optional)
- **subject**: kurze Beschreibung der Änderung
- **body**: ausführliche Erläuterung der Änderung (optional)
- **footer**: Hinweise zu Breaking Changes oder verknüpften Issues (optional)

Beispiel:
```
feat(auth): add user login functionality

Implemented OAuth2 authentication with Google and GitHub providers.
The login component now supports:
- Google OAuth integration
- GitHub OAuth integration
- Session management with JWT tokens

Co-Authored-By: Hagicode <noreply@hagicode.com>
```

### Unterstützung für Unterrepositories

In Projekten, die mit MonoSpecs verwaltet werden, kann Super Commit:

1. **.hagicode/monospecs.yaml lesen**: Alle Unterrepository-Konfigurationen des Projekts werden automatisch erkannt
2. **Dateipfade zuordnen**: Jede geänderte Datei wird dem passenden Unterrepository zugeordnet
3. **Intelligent gruppieren**: Änderungen werden nach Unterrepository gruppiert, sodass jeder Commit nur Änderungen eines einzigen Repositories enthält
4. **Getrennt committen**: In jedem Unterrepository wird ein eigener Commit erstellt, damit die Historien unabhängig bleiben

Jedes Unterrepository wird von einer eigenen Sitzung bearbeitet, deren Titel mit `ACC ·` beginnt. Innerhalb eines Repositorys kann die KI weiterhin mehrere Commits erstellen.

Betreffen Ihre Änderungen zum Beispiel die Unterrepositories `repos/frontend` und `repos/backend`, geht die KI so vor:

- Sie analysiert die Frontend-Änderungen und erstellt einen Commit in `repos/frontend`
- Sie analysiert die Backend-Änderungen und erstellt einen Commit in `repos/backend`
- Sie stellt sicher, dass die Commit-Nachrichten beider Repositories die jeweiligen Änderungen genau wiedergeben

### Push und Pull --rebase

Die Option **Push to remote after commit** in der Bestätigungsschublade entscheidet, ob nach dem Commit gepusht wird:

- **Aktueller Branch**: Vor dem Push erfolgt eine Fast-Forward-Sicherheitsprüfung. Ist der Remote-Branch bereits weiter, schlägt die Prüfung fehl und es wird nicht gepusht.
- **Neu erstellter Branch**: Es wird versucht, ihn erstmals zu veröffentlichen und einen Upstream-Branch festzulegen.
- **Git Pull --rebase Before Push**: Vor dem Push wird der aktuelle Branch auf den Upstream-Branch rebased. Diese Option setzt voraus, dass Push aktiviert ist, und gilt nur für das Beibehalten des aktuellen Branches.

Die Anfangswerte dieser Schalter in den Git-Einstellungen sind: Push nach dem Commit ist standardmäßig ausgeschaltet, `pull --rebase` vor dem Push ist standardmäßig eingeschaltet, wirkt aber nur, wenn der Push eingeschaltet ist. Standardmäßig erstellt Super Commit daher nur einen lokalen Commit und pusht nicht.

Die Schaltflächen **Push**, **Pull** und **Rebase Upstream** im Git-Tab führen diese Aktionen auch einzeln aus. Vor einem Rebase muss das Arbeitsverzeichnis sauber sein. Kommt es bei **Rebase Upstream** zu Konflikten, bricht HagiCode den Rebase ab und stellt das Repository wieder her. Das **Pull --rebase** von Super Commit arbeitet anders: Schlägt der Rebase fehl, wird in diesem Lauf nicht gepusht. Das Ergebnis vermerkt, dass der Push übersprungen wurde, und nennt die Fehlermeldung von Git. Super Commit bricht den Rebase jedoch nicht ab, sodass das Repository mitten im Rebase stehen bleiben kann. Lösen Sie den Konflikt dann im Terminal oder führen Sie `git rebase --abort` aus. Die vollständige Bedienung des Git-Tabs finden Sie im [Git-Panel](/de-DE/user-guide/git).

### Signatur bei einzelnen Läufen

Super Commit hängt an jeden erzeugten Commit einen `Co-Authored-By`-Trailer an. Über die Option **Co-Authored-By** in der Bestätigungsschublade können Sie die Art für diesen Lauf vorübergehend wählen:

| Art | Wirkung |
| --- | --- |
| **Default** (Standard) | Verwendet die Standardsignatur aus den Einstellungen, siehe die Auflösungsregeln unten. |
| **Custom** (benutzerdefiniert) | Dieser Lauf verwendet den von Ihnen eingetragenen Namen und die E-Mail-Adresse, ohne Konfigurationen zu ändern. |
| **None** (keine) | Die Commits dieses Laufs erhalten keinen `Co-Authored-By`-Trailer. |

Das Bearbeiten von Co-Authored-By erfordert die Aktivierung des Turbo Engine DLC. Ist sie nicht aktiviert, ist die Option im einzelnen Lauf nicht bearbeitbar, und auch die Standardoptionen in den Git-Einstellungen lassen sich nicht ändern.

### Co-Authored-By-Trailer

Super Commit hängt an jeden erzeugten Commit den aktuell gültigen `Co-Authored-By`-Trailer an. Interaktive Git-Commits und die OpenSpec-v1-Archivierungs-Prompts verwenden dieselben Auflösungsregeln, sodass ein Team nur eine Konfigurationskonvention pflegen muss.

Die Prioritätsreihenfolge ist fest:

1. **Projektebene**: Die lokale Git-Konfiguration des aktuellen Repositorys (`git config --local`)
2. **Globale Ebene**: Die globale Git-Konfiguration des aktuellen Benutzers (`git config --global`)
3. **Eingebauter Standardwert**: `Hagicode <noreply@hagicode.com>`

Fehlt auf einer Ebene `name` oder `email`, oder ist die E-Mail-Adresse ungültig, greift das System direkt auf die nächste Ebene zurück und erzeugt keinen fehlerhaften Trailer.

Das Standardausgabeformat lautet:

```
Co-Authored-By: Hagicode <noreply@hagicode.com>
```

Um die Standardsignatur für das aktuelle Repository zu überschreiben, führen Sie im Wurzelverzeichnis des Repositorys aus:

```bash
git config --local coAuthoredBy.name "Platform Bot"
git config --local coAuthoredBy.email "platform-bot@example.com"
```

Um für alle Repositories einen einheitlichen Standardwert festzulegen, führen Sie aus:

```bash
git config --global coAuthoredBy.name "Hagicode"
git config --global coAuthoredBy.email "noreply@hagicode.com"
```

Nach der Konfiguration sieht der erzeugte Trailer so aus:

```text
Co-Authored-By: Platform Bot <platform-bot@example.com>
```

Die Funktion dieses Trailers umfasst:
- **Beitragende kenntlich machen**: Klar kennzeichnen, dass die KI an diesem Commit mitgewirkt hat
- **Konventionen einhalten**: Entspricht dem Git-Standard zur Kennzeichnung von Beiträgen bei Zusammenarbeit mehrerer Personen
- **Versionsnachverfolgung**: Erleichtert das Nachverfolgen der Versionen KI-erzeugter Inhalte
- **Urheberrechtshinweis**: In manchen Open-Source-Projekten hilft dieser Trailer, Anforderungen an Beitragserklärungen zu erfüllen

Ergänzende Hinweise:
- Ist der aufgelöste `Co-Authored-By`-Eintrag bereits in der Commit-Nachricht enthalten, wird er nicht erneut angehängt
- Enthält die Nachricht bereits `Co-Authored-By`-Einträge anderer Mitwirkender, wird die KI-Signatur trotzdem angehängt
- Es empfiehlt sich, im Team zuerst eine Signatur auf Repository-Ebene zu vereinbaren und die persönliche globale Konfiguration nur als Fallback zu nutzen, damit im selben Repository keine widersprüchlichen Regeln gepflegt werden

### Signed-off-by-Fußzeile

Der Schalter **Signed-off-by** in der Bestätigungsschublade fügt für diesen Lauf den Git-Standard-Trailer `Signed-off-by` mit den Angaben aus dem gewählten Git-Profil hinzu. Er ist unabhängig von `Co-Authored-By`, beide können in derselben Commit-Nachricht stehen.

### Ausführung im Vault

In der Detailansicht einer [Vault](/de-DE/user-guide/vault) gibt es eine Schaltfläche **Super Commit**. Sie öffnet zuerst die Bestätigungsschublade. Nach der Bestätigung wird für diese Vault eine Sitzung angelegt, deren Titel mit `ACC ·` beginnt, und der Commit wird darin ausgeführt.

### Kommandozeile: hagi commit

Wenn Sie die HagiCode-Oberfläche nicht öffnen möchten oder Skripte bzw. Agents das Committen übernehmen, verwenden Sie den Befehl `hagi commit`. Er führt dieselbe Git-Arbeit wie Super Commit aus, legt aber keine Super-Commit-Sitzung an:

| Befehl | Wirkung |
| --- | --- |
| `hagi commit plan` | Nur lesend. Listet die nicht committeten Änderungen, vorgeschlagene Gruppierungen, den jüngsten Commit-Stil und Branch-Informationen auf. Ruft kein Backend auf und verändert das Repository nicht. |
| `hagi commit apply --commits <file\|->` | Erstellt Commits aus einem vom Aufrufer gelieferten JSON-Commit-Plan: prüft den Plan, legt bei Bedarf Branches an, committet gruppenweise gemäß Plan und pusht bei Bedarf. Mit `--dry-run` wird nur geprüft. |
| `hagi commit auto` | Gruppierung und Verfassen der Commit-Nachrichten übernimmt ein einzelner KI-Aufruf im Backend. Danach laufen dieselben Prüfungen und Git-Operationen wie bei `apply`. Erfordert Backend-Unterstützung für die Commit-Plan-Schnittstelle. |

Das Ergebnis von `apply` und `auto` wird als Ergebnisblock von Super Commit ausgegeben. Lautet das Ergebnis `## Commits Incomplete` (Commits unvollständig), ist der Exit-Code 30. Bei `apply` entsprechen `--need-push` und `--pull-rebase` sowie `--target-branch-mode` und `--target-branch-name` den oben beschriebenen Optionen für Push, Pull --rebase und Zielbranch.

## Hinweise

### Einschränkungen

Super Commit hat folgende Einschränkungen:

1. **Netzwerkabhängigkeit**: Für die Nutzung ist eine Verbindung zu einem KI-Dienst nötig, sorgen Sie also für eine stabile Netzwerkverbindung
2. **Dateigröße**: Bei sehr großen Dateien oder umfangreichen Änderungen kann die Verarbeitung länger dauern
3. **Komplexe Logik**: Bei äußerst komplexen fachlichen Änderungen erfasst die KI den Kontext möglicherweise nicht vollständig
4. **Git Profile**: Vor dem Start ist mindestens ein gültiges Git-Profil nötig, sonst ist die Bestätigungsschaltfläche nicht verfügbar
5. **Repository-Status**: Super Commit verarbeitet die nicht committeten Änderungen im ausgewählten Repository, einschließlich gestagter und ungestagter Dateien. Die Gruppierung legt die KI fest. Dateien, die die KI keiner Gruppe zuordnet, werden nicht committet und bleiben im Arbeitsverzeichnis. Committet der Agent mit `hagi commit apply`, endet das Ergebnis mit `## Commits Incomplete` (Commits unvollständig) und dem Exit-Code 30. Nur wenn Sie sicher sind, dass diese Dateien nicht committet werden sollen, fügen Sie `--allow-partial` hinzu. Danach werden sie nur im Ergebnis aufgeführt und nicht mehr als unvollständig gezählt.
6. **Prüfung auf sensible Inhalte**: Super Commit weist den Agenten an, mit `hagi commit` zu committen, und dieser Weg prüft die zu committenden Inhalte. Standardmäßig blockiert ein privater Schlüssel, ein Token in einem bekannten Format oder eine `.env`-Datei mit Werten den Commit. Eine Zuweisung, die wie ein Geheimnis aussieht, erzeugt nur eine Warnung. Wenn Sie einen Fund nach Prüfung durchlassen wollen, verwenden Sie `hagi commit apply --allow <id>`. Die id hat die Form `<Regel>:<Pfad>` und steht in den `findings` von `hagi commit plan --json`; kopieren Sie sie von dort. `--allow` gibt nur diesen einen Fund frei. Passt die id zu keinem Fund im Plan, bricht der Befehl mit einem Fehler ab. Ein Repository kann die Regeln in `.hagicode/git.yaml` auch ändern oder abschalten. Die Prüfungen erkennen nicht jede Zugangsdaten, und sie greifen nicht, wenn der Agent die Anweisung ignoriert und Git-Befehle selbst ausführt. Prüfen Sie die Änderungen vor dem Push selbst.

### Nicht geeignete Szenarien

In folgenden Fällen empfiehlt sich ein manueller Commit statt der KI-Funktion:

1. **Sensible Änderungen**: Kritische Änderungen mit Bezug zu Sicherheit, Datenschutz oder Compliance
2. **Ausführliche Erläuterung nötig**: Wenn besonders detaillierte Commit-Beschreibungen erforderlich sind oder mehrere Issues verknüpft werden müssen
3. **Dringende Korrekturen**: Wenn ein Bug schnell behoben werden muss und man nicht auf die KI warten möchte
4. **Code-Review**: Im Team-Review-Prozess kann ein bestimmtes Commit-Nachrichtenformat vorgeschrieben sein
5. **Rollback-Risiko**: Wenn die KI nicht automatisch committen soll, müssen nicht committete Änderungen für ein Rollback erhalten bleiben

### Bewährte Vorgehensweisen

Für ein optimales Ergebnis mit Super Commit empfiehlt sich Folgendes:

1. **Änderungen fokussiert halten**: Beschränken Sie jeden Commit möglichst auf zusammenhängende Änderungen und vermeiden Sie unzusammenhängende Modifikationen
2. **Klare Code-Kommentare**: Ergänzen Sie wichtige Codestellen um Kommentare, damit die KI Ihre Absicht versteht
3. **Sinnvolle Dateinamen**: Verwenden Sie klare Namenskonventionen, damit die KI den Zweck einer Datei erkennt
4. **Regelmäßig prüfen**: Kontrollieren Sie die von der KI erzeugten Commit-Nachrichten und passen Sie sie bei Bedarf an
5. **Manuell ergänzen**: Bei wichtigen Meilenstein-Commits können Sie die Commit-Nachricht auch selbst schreiben

### Empfehlungen für bessere Ergebnisse

- **Kleine Stapel committen**: Setzen Sie die KI-Funktion bei moderatem Änderungsumfang ein. Große Änderungsmengen lassen sich auf mehrere Durchgänge verteilen.
- **Zeitnah committen**: Committen Sie nach Abschluss einer Funktionseinheit, damit sich keine Änderungen ansammeln
- **Beschreibende Variablennamen verwenden**: Klare Variablen- und Funktionsnamen helfen der KI, die Absicht des Codes zu verstehen
- **Notwendige Kommentare hinzufügen**: Bei komplexer Geschäftslogik helfen Kommentare der KI, den Code besser zu verstehen

## Häufige Fragen

### FAQ

**F: Ändert Super Commit meinen Code?**

A: Nein, der Inhalt der Dateien wird nicht verändert. Es liest die Änderungen, erzeugt die Commit-Nachricht und legt den Commit an. Ist das Pushen aktiviert, wird außerdem an das Remote gepusht.

**F: Kann ich die erzeugte Commit-Nachricht ändern?**

A: Ja. Nachdem die KI den Commit erzeugt hat, können Sie die Nachricht mit `git commit --amend` oder `git rebase` ändern.

**F: Kostet die Nutzung von Super Commit etwas?**

A: Das Ändern von Co-Authored-By, sowohl in einem einzelnen Lauf als auch bei den Standardoptionen in den Git-Einstellungen, erfordert die Aktivierung des Turbo Engine DLC. Für alle anderen Optionen gelten die Hinweise in der Oberfläche.

**F: Was brauche ich für die erste Verwendung?**

A: Stellen Sie sicher, dass das Projekt zu HagiCode hinzugefügt wurde, dass Sie unter [Git-Einstellungen](/de-DE/user-guide/settings#git) mindestens ein Git-Profil angelegt haben und dass im Repository nicht committete Änderungen vorliegen.

**F: Wie lange dauert die Verarbeitung vieler Änderungen?**

A: Die Dauer hängt von der Menge der Änderungen und der Netzwerkverbindung ab. Üblicherweise sind die Änderungen in wenigen Sekunden bis einigen Dutzend Sekunden verarbeitet.

**F: Was tun, wenn die KI-Commit-Nachricht ungenau ist?**

A: Sie können die Commit-Nachricht manuell anpassen oder vor der nächsten Verwendung Namen und Kommentare im Code optimieren, damit die KI sie besser versteht.

**F: Kann ich mit Super Commit gestagte Dateien committen?**

A: Ja. Die KI analysiert gestagte und ungestagte Änderungen gleichermaßen. Empfehlenswert ist, vor dem Commit die zusammengehörenden Dateien zu stagen, damit die Gruppierung genauer wird.

### Fehlerbehebung

**Problem: Nach dem Klick auf die Schaltfläche passiert nichts**

- Die Schaltfläche **Super Commit** ist deaktiviert, und es erscheint „Super Commit benötigt nicht committete Änderungen in diesem Repository.“: Im ausgewählten Repository gibt es keine nicht committeten Änderungen, Super Commit startet nicht.
- Die Meldung *the repository status could not be read* (Repository-Status konnte nicht gelesen werden) erscheint: Prüfen Sie, ob der Repository-Pfad existiert und ob es sich um ein gültiges Git-Repository handelt.
- Die Bestätigungsschaltfläche der Schublade ist nicht verfügbar: Legen Sie unter [Git-Einstellungen](/de-DE/user-guide/settings#git) ein Git-Profil an oder reparieren Sie es.

**Problem: Die Verarbeitung dauert zu lange**

- Prüfen Sie Anzahl und Größe der geänderten Dateien
- Stellen Sie sicher, dass die Netzwerkverbindung stabil ist
- Die Aufgabe läuft im Hintergrund. Sie können die Schublade schließen und weiterarbeiten. Bei sehr vielen Änderungen empfiehlt es sich, in mehreren Schritten zu committen.

**Problem: Es wird aufgefordert, ein Git-Profil anzulegen**

- Legen Sie unter [Git-Einstellungen](/de-DE/user-guide/settings#git) mindestens ein Git-Profil an und vergewissern Sie sich, dass es sich nicht im Status *Needs attention* (Aufmerksamkeit erforderlich) befindet.

**Problem: Nach dem Commit ist kein Co-Authored-By-Trailer sichtbar**

- Mit `git log --format=full` die vollständige Commit-Nachricht anzeigen
- Prüfen, ob der Commit von der KI-Funktion erzeugt wurde
- Manuell geänderte Commits enthalten diesen Trailer nicht
- Ist die Projektebene ungültig, greift das System automatisch auf die globale Konfiguration oder die Standardsignatur zurück
