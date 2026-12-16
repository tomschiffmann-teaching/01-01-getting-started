# Testing: Beweisen, dass dein Code funktioniert

In Kapitel 09 hast du eine Pipeline gebaut, die bei jedem `git push` ein kleines `test.sh` ausführt und rot wird, wenn etwas nicht stimmt. In diesem Kapitel lernst du, wie Entwickler:innen ihren Code **automatisch testen** und warum das auch für dich im Betrieb wichtig ist.

> **Woher weißt du, dass ein Programm richtig rechnet, und zwar auch noch nach der nächsten Änderung?**

Die Antwort sind **automatisierte Tests**: kleine Programme, die ein anderes Programm prüfen. Sie laufen in Sekunden, so oft du willst, auf jedem Rechner und in jeder Pipeline.

Du arbeitest mit einem winzigen **Online-Shop** in **JavaScript** und dem Test-Werkzeug **Jest**.

> **Du musst nicht programmieren können.** Ein Test besteht fast immer aus derselben Zeile:
>
> ```js
> expect(ergebnis).toBe(erwartet);
> ```
>
> Auf Deutsch: *„Ich erwarte, dass das Ergebnis … ist.“* Den Rest kopierst du aus den Beispielen und änderst nur Zahlen und Namen.

## Inhalt

- [Grundbegriffe](#grundbegriffe)
  - [Warum testen?](#warum-testen)
  - [Manuell oder automatisiert?](#manuell-oder-automatisiert)
  - [Die Testpyramide](#die-testpyramide)
  - [Weitere Testarten](#weitere-testarten)
  - [Aufbau eines Tests: Vorbereiten – Ausführen – Prüfen](#aufbau-eines-tests-vorbereiten--ausführen--prüfen)
  - [Test-Driven Development (TDD)](#test-driven-development-tdd)
  - [Tests in der CI/CD-Pipeline](#tests-in-der-cicd-pipeline)
- [Voraussetzungen](#voraussetzungen)
- [Das Beispielprojekt](#das-beispielprojekt)
- [Mini-Crashkurs: So liest du einen Test](#mini-crashkurs-so-liest-du-einen-test)
- [Aufgabe 1: Den ersten Test ausführen](#aufgabe-1-den-ersten-test-ausführen)
- [Aufgabe 2: Eigene Tests schreiben](#aufgabe-2-eigene-tests-schreiben)
- [Aufgabe 3: Einen Fehler mit einem Test finden](#aufgabe-3-einen-fehler-mit-einem-test-finden)
- [Aufgabe 4: Fehlermeldungen testen](#aufgabe-4-fehlermeldungen-testen)
- [Aufgabe 5: Viele Fälle mit einer Tabelle](#aufgabe-5-viele-fälle-mit-einer-tabelle)
- [Aufgabe 6: Erst der Test, dann der Code (TDD)](#aufgabe-6-erst-der-test-dann-der-code-tdd)
- [Aufgabe 7: Testabdeckung anzeigen](#aufgabe-7-testabdeckung-anzeigen)
- [Aufgabe 8: Tests automatisch in GitHub Actions](#aufgabe-8-tests-automatisch-in-github-actions)
- [Bonusaufgabe: Eine Attrappe statt echtem Zahlungsdienst](#bonusaufgabe-eine-attrappe-statt-echtem-zahlungsdienst)
- [Aufgabe 9: Integrationstest – mehrere Module zusammen](#aufgabe-9-integrationstest--mehrere-module-zusammen)
- [Aufgabe 10: Integrationstest – Webserver und Datenbank](#aufgabe-10-integrationstest--webserver-und-datenbank)
- [Aufgabe 11: End-to-End-Tests mit Playwright ansehen](#aufgabe-11-end-to-end-tests-mit-playwright-ansehen)
- [Befehlsübersicht](#befehlsübersicht) · [Fehlerbehebung](#fehlerbehebung) · [Kontrollfragen](#kontrollfragen)

---

## Grundbegriffe

### Warum testen?

Ein Fehler wird umso teurer, je später er gefunden wird:

```
  Kosten eines Fehlers
     ▲
     │                                        ███  in Produktion:
     │                                        ███  falsche Rechnungen, Hotline,
     │                                 ███    ███  Rückbuchungen, Imageschaden
     │                          ███    ███    ███
     │                   ███    ███    ███    ███
     │            ███    ███    ███    ███    ███
     └──────────────────────────────────────────────►  Wann wird der Fehler entdeckt?
             beim       im      in der   bei der    beim Kunden
           Schreiben   Test    Pipeline  Abnahme
```

| Nutzen | Bedeutung |
| --- | --- |
| **Fehler früh finden** | Der Test schlägt Alarm, **bevor** der Code ausgeliefert wird. |
| **Sicher ändern** | Nach jeder Änderung zeigen die Tests sofort, ob etwas anderes kaputt gegangen ist. |
| **Dokumentation** | Ein Test zeigt mit echten Zahlen, wie etwas gemeint ist: „60 € mit Rabatt ergeben 54 €“. |

### Manuell oder automatisiert?

| | Manueller Test | Automatisierter Test |
| --- | --- | --- |
| Wie? | Ein Mensch klickt sich durch und schaut, ob es passt | Ein Programm prüft das Ergebnis selbst |
| Dauer | Minuten bis Stunden | Millisekunden |
| Wiederholbar? | Mühsam, wird gern übersprungen | Beliebig oft, immer gleich |
| Gut für | Aussehen, Bedienbarkeit | Rechenregeln, Grenzwerte, Fehlerfälle |

### Die Testpyramide

```
                    ▲
                   ╱ ╲          End-to-End (E2E)
                  ╱E2E╲         wenige · langsam · teuer
                 ╱─────╲
                ╱ Integ- ╲      Integrationstests
               ╱  ration  ╲     einige · mittel
              ╱────────────╲
             ╱  Unit-Tests  ╲   sehr viele · schnell · billig
            ╱────────────────╲
```

| Ebene | Prüft | Beispiel im Shop |
| --- | --- | --- |
| **Unit-Test** | **eine** einzelne Funktion | Ergibt `rabattAnwenden(60)` genau `54`? |
| **Integrationstest** | ob **mehrere Teile zusammen** funktionieren | Wird eine Bestellung wirklich in der Datenbank gespeichert? |
| **End-to-End-Test** | das **ganze System** wie ein echter Mensch | Ein Browser-Roboter legt Kaffee in den Warenkorb und bezahlt |

**Faustregel:** viele schnelle Unit-Tests als Fundament, nur wenige langsame E2E-Tests. In den Aufgaben 1 bis 8 schreibst du **Unit-Tests**, in den Aufgaben 9 und 10 **Integrationstests** und in Aufgabe 11 siehst du **End-to-End-Tests** mit Playwright in Aktion.

### Weitere Testarten

| Testart | Frage | Beispiel |
| --- | --- | --- |
| **Smoke-Test** | Lebt das System überhaupt? | Nach dem Deployment: Antwortet die Startseite? (Das `test.sh` aus Kapitel 09 ist ein Smoke-Test.) |
| **Regressionstest** | Funktioniert, was früher lief, immer noch? | Der Test aus Aufgabe 3 bleibt für immer im Projekt, damit der Fehler nie zurückkommt. |
| **Abnahmetest** | Erfüllt das System die Anforderungen der Kundschaft? | „Ab 50 € gibt es Rabatt“ wird gemeinsam mit dem Fachbereich geprüft (Bezug zum Lastenheft aus Kapitel 12). |
| **Lasttest** | Hält das System viele Zugriffe aus? | 1.000 Bestellungen pro Minute |

### Aufbau eines Tests: Vorbereiten – Ausführen – Prüfen

Fast jeder Test hat drei Teile (englisch **Arrange – Act – Assert**, kurz **AAA**):

```js
test("2 Kaffee kosten zusammen 14 Euro", () => {
  // 1. Vorbereiten: Ausgangslage herstellen
  const warenkorb = { kaffee: 2 };

  // 2. Ausführen: die Funktion aufrufen
  const ergebnis = warenkorbSumme(warenkorb);

  // 3. Prüfen: Ist das Ergebnis wie erwartet?
  expect(ergebnis).toBe(14);
});
```

Ein guter Test ist **schnell**, prüft **eine Sache**, hat einen **verständlichen Namen** und liefert **immer dasselbe Ergebnis**.

### Test-Driven Development (TDD)

Beim TDD schreibst du den Test **vor** dem Code:

```
   ┌───────────┐       ┌────────────┐       ┌─────────────┐
   │  1. ROT   │ ────► │  2. GRÜN   │ ────► │ 3. AUFRÄUMEN│
   │ Test      │       │ Code       │       │ Code schöner│
   │ schreiben,│       │ schreiben, │       │ machen,     │
   │ er schlägt│       │ bis Test   │       │ Test bleibt │
   │ fehl      │       │ grün ist   │       │ grün        │
   └───────────┘       └────────────┘       └──────┬──────┘
         ▲                                         │
         └──────────── nächste Regel ──────────────┘
```

So denkst du zuerst darüber nach, **was** der Code tun soll, und erst dann darüber, **wie**.

### Tests in der CI/CD-Pipeline

Aus Kapitel 09 weißt du: Ein Befehl, der mit einem **Exit-Code ungleich 0** endet, macht die Pipeline rot. `npm test` endet mit **0**, wenn alle Tests grün sind, und mit **1**, wenn einer fehlschlägt:

```
  git push ──► Pipeline ──► npm test ──► alle grün? ──ja──►  ✅ Merge / Deployment erlaubt
                                             │
                                            nein
                                             ▼
                                     ❌ Pipeline rot, Fehler kommt nicht live
```

Die Tests werden so zum **Quality Gate** (Qualitätsschranke).

---

## Voraussetzungen

Du brauchst **eine** der beiden Varianten:

**Variante A: Node.js lokal (empfohlen)**

```bash
node --version      # v20 oder neuer
npm --version
```

Falls nicht installiert: Anleitung direkt hier drunter aufklappen.

<details>
<summary><b>Optional: Anleitung Node.js installieren (Mac und Windows mit WSL)</b></summary>

#### Mac

**Weg 1: Installationsprogramm (am einfachsten)**

1. Öffne https://nodejs.org
2. Klicke auf den Download der **LTS**-Version („Long Term Support“, die stabile Version) und wähle den **macOS Installer (.pkg)**.
3. Öffne die heruntergeladene Datei und klicke dich durch: **Fortfahren → Fortfahren → Installieren**. Gib dein Mac-Passwort ein, wenn danach gefragt wird.
4. **Schließe das Terminal und öffne es neu.** Erst dann kennt es den neuen Befehl.
5. Prüfen:

   ```bash
   node --version     # z. B. v24.11.0
   npm --version      # z. B. 11.6.1
   ```

**Weg 2: mit Homebrew** (nur wenn du Homebrew schon benutzt)

```bash
brew install node
node --version
```

#### Windows mit WSL (Ubuntu)

WSL („Windows-Subsystem für Linux“) ist ein Linux, das in Windows läuft. Node.js wird **im Ubuntu-Fenster** installiert, nicht in Windows.

**1. WSL einrichten** (überspringen, wenn du schon ein Ubuntu-Fenster hast)

Öffne **PowerShell als Administrator** (Startmenü → „PowerShell“ → Rechtsklick → *Als Administrator ausführen*):

```powershell
wsl --install
```

Starte den Rechner neu. Danach öffnet sich **Ubuntu** und fragt nach einem Benutzernamen und einem Passwort. Merk dir das Passwort, du brauchst es gleich für `sudo`.

**2. Node.js installieren** (im **Ubuntu**-Fenster, Zeile für Zeile):

```bash
sudo apt update
sudo apt install -y curl
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
```

Die dritte Zeile richtet die Paketquelle der Node.js-Macher ein. Ohne sie installiert `apt` eine **sehr alte** Version, mit der die Tests nicht laufen.

**3. Prüfen:**

```bash
node --version     # v20 oder neuer
npm --version
```

**Tipps für WSL:**

| Tipp | Warum? |
| --- | --- |
| Lege das Kurs-Repository **im Linux-Ordner** ab (z. B. `~/kurs`), nicht unter `/mnt/c/...` | Im Windows-Laufwerk ist `npm install` sehr langsam |
| Öffne den Ordner mit `code .` aus dem Ubuntu-Fenster | VS Code verbindet sich dann automatisch mit WSL (Erweiterung „WSL“ wird angeboten) |
| Ein Node.js, das in **Windows** installiert ist, zählt in WSL **nicht** | Windows und Ubuntu haben jeweils ihre eigenen Programme |

</details>

**Variante B: nur Docker** (kein Node.js nötig). Docker Desktop muss laufen.

### Wo muss ich im Terminal sein?

Alle `npm`-Befehle funktionieren **nur** in dem Ordner, in dem die Datei `package.json` liegt. Für die Aufgaben 1 bis 10 ist das der Ordner `14-testing/beispiel`:

```bash
cd 14-testing/beispiel     # vom Hauptordner des Kurs-Repositorys aus
```

So prüfst du, ob du richtig bist:

```bash
pwd     # zeigt den aktuellen Ordner, muss auf  .../14-testing/beispiel  enden
ls      # muss u. a.  package.json  src  tests  anzeigen
```

| Befehl | Bedeutung |
| --- | --- |
| `pwd` | „Wo bin ich gerade?“ |
| `ls` | „Was liegt in diesem Ordner?“ |
| `cd ordnername` | in einen Ordner hineingehen |
| `cd ..` | einen Ordner zurück (nach oben) |

> **Typischer Fehler:** `npm error ... Could not read package.json` heißt fast immer: Du bist im **falschen Ordner**. Mit `pwd` nachschauen und mit `cd` in den richtigen wechseln.

Bei jeder Aufgabe steht unter **📍 Wo?**, in welchem Ordner du sein musst und welche Dateien es gibt oder die du anlegen musst. Vor jedem Code zum Abschreiben steht **📋 Kopieren nach:** mit der Datei und der Stelle, an die er gehört. Nach dem Einfügen immer **speichern** (`Cmd + S` bzw. `Strg + S`). Neue Dateien legst du am einfachsten in VS Code an: im Explorer links den Ordner (z. B. `tests`) mit der rechten Maustaste anklicken → **Neue Datei**.

---

## Das Beispielprojekt

```
14-testing/beispiel/
├── src/                          ← der Code, den du testest
│   ├── warenkorb.js              ← Preise, Summe, Rabatt   (mit verstecktem Fehler!)
│   ├── versand.js                ← noch leer, für Aufgabe 6
│   └── zahlung.js                ← Bezahlen (Bonusaufgabe)
├── tests/
│   └── erste-schritte.test.js    ← dein Startpunkt: zwei fertige Tests
├── server/                       ← für die Integrationstests (Aufgaben 9 und 10)
│   ├── kasse.js                  ← verbindet Warenkorb, Rabatt, Versand und Zahlung
│   ├── datenbank.js              ← speichert Bestellungen (im Arbeitsspeicher)
│   └── server.js                 ← kleine Shop-API (npm start → Port 3014)
├── integration/
│   ├── testserver.js             ← Hilfsdatei: startet die API für die Tests
│   └── erste-schritte.test.js    ← zwei fertige Integrationstests
├── package.json                  ← Projektbeschreibung + Befehle (npm test …)
├── package-lock.json             ← genaue Versionen aller Pakete
├── Dockerfile                    ← Testumgebung ohne lokales Node.js
├── .github-workflow-beispiel/
│   └── tests.yml                 ← Vorlage für GitHub Actions (Aufgabe 8)
└── loesung/                      ← Musterlösung
```

**Die Regeln des Shops:**

| Produkt | Preis |
| --- | --- |
| apfel | 0.50 € |
| brot | 2.00 € |
| milch | 1.20 € |
| kaese | 4.50 € |
| kaffee | 7.00 € |

- **Ab** einem Einkaufswert von **50 €** gibt es **10 % Rabatt**.

> Schau in `loesung/` erst, wenn du eine Aufgabe selbst versucht hast.

---

## Mini-Crashkurs: So liest du einen Test

Öffne `tests/erste-schritte.test.js`. Mehr als diese Bausteine brauchst du für das ganze Kapitel nicht:

| Code | Bedeutung |
| --- | --- |
| `const { preisVon } = require("../src/warenkorb");` | „Hole die Funktion `preisVon` aus der Datei `src/warenkorb.js`.“ |
| `test("Brot kostet 2 Euro", () => { ... });` | Ein Test mit einem Namen. Alles zwischen `{` und `}` gehört zum Test. |
| `preisVon("brot")` | Die Funktion aufrufen, mit `"brot"` als Eingabe |
| `expect(preisVon("brot")).toBe(2);` | „Ich erwarte, dass der Preis von Brot **2** ist.“ |
| `// Text` | Ein Kommentar. Wird nicht ausgeführt, nur für Menschen. |

> **Achtung Schreibweise:**
> - Kommazahlen mit **Punkt**: `4.5`, nicht `4,5`
> - Texte in **Anführungszeichen**: `"brot"`
> - Jede Anweisung endet mit **Semikolon** `;`
> - Ein Warenkorb sieht so aus: `{ kaffee: 2, brot: 3 }` (Produkt: Menge)

---

## Aufgabe 1: Den ersten Test ausführen

**Ziel:** Jest installieren, die vorhandenen Tests ausführen und die Ausgabe lesen.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
├── package.json                (gibt es schon)
├── src/warenkorb.js            (gibt es schon)
├── tests/erste-schritte.test.js  (gibt es schon, wird ausgeführt)
└── node_modules/               ← entsteht durch npm install
```

### Schritt 1: Pakete installieren

**Variante A (Node.js):**

```bash
npm install
```

Das lädt Jest in den Ordner `node_modules/`. Der Ordner steht in der `.gitignore` und kommt nicht ins Repository.

**Variante B (Docker):**

```bash
docker build -t shop-tests .
```

### Schritt 2: Tests ausführen

```bash
npm test                                                       # Variante A
docker run --rm -v "$PWD":/app -v /app/node_modules shop-tests  # Variante B
```

> Windows PowerShell: `"${PWD}:/app"` statt `"$PWD":/app` schreiben.

**Das solltest du sehen:**

```
PASS tests/erste-schritte.test.js
  ✓ Brot kostet 2 Euro
  ✓ 2 Kaffee kosten zusammen 14 Euro

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
```

`✓` und **PASS** heißen: Test bestanden.

### Schritt 3: Einen Test absichtlich kaputt machen

Ändere in `tests/erste-schritte.test.js` in der Zeile `expect(preisVon("brot")).toBe(2);` die `2` in eine `3`. Speichern, wieder `npm test`:

```
FAIL tests/erste-schritte.test.js
  ✕ Brot kostet 2 Euro

  ● Brot kostet 2 Euro

    expect(received).toBe(expected)

    Expected: 3
    Received: 2
```

Lies die Ausgabe so:

| Zeile | Bedeutung |
| --- | --- |
| `✕ Brot kostet 2 Euro` | **Dieser** Test ist fehlgeschlagen |
| `Expected: 3` | Das hast **du** erwartet |
| `Received: 2` | Das hat das Programm **wirklich** geliefert |

Mach die Änderung danach wieder rückgängig (`3` → `2`), bis alles wieder grün ist.

---

## Aufgabe 2: Eigene Tests schreiben

**Ziel:** Selbst Tests schreiben, indem du ein Muster kopierst und anpasst.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
├── src/warenkorb.js            (gibt es schon, wird getestet)
└── tests/
    ├── erste-schritte.test.js  (gibt es schon)
    └── warenkorb.test.js       ← NEU anlegen
```

### Schritt 1: Neue Testdatei anlegen

Lege im Ordner `tests/` die Datei **`warenkorb.test.js`** an.

📋 **Kopieren nach:** `tests/warenkorb.test.js` (die Datei ist noch leer, also einfach alles einfügen)

```js
const { preisVon, warenkorbSumme, rabattAnwenden } = require("../src/warenkorb");

test("Käse kostet 4.50 Euro", () => {
  expect(preisVon("kaese")).toBe(4.5);
});
```

`npm test` ausführen. Jetzt sollten **3** Tests grün sein.

### Schritt 2: Lückentext

📋 **Kopieren nach:** `tests/warenkorb.test.js`, **ganz unten** unter den Käse-Test

Ersetze danach jedes `___` durch die richtige Zahl. **Rechne vorher im Kopf oder auf Papier** und nicht durch Ausprobieren. Sonst prüfst du nur, was der Code tut, und nicht, was er tun **soll**.

```js
test("Milch kostet 1.20 Euro", () => {
  expect(preisVon("milch")).toBe(___);
});

test("Warenkorb mit 2 Kaffee, 1 Käse und 3 Brot", () => {
  expect(warenkorbSumme({ kaffee: 2, kaese: 1, brot: 3 })).toBe(___);
});

test("Leerer Warenkorb kostet nichts", () => {
  expect(warenkorbSumme({})).toBe(___);
});

test("Kein Rabatt bei 20 Euro", () => {
  expect(rabattAnwenden(20)).toBe(___);
});

test("10 % Rabatt bei 60 Euro", () => {
  expect(rabattAnwenden(60)).toBe(___);
});
```

### Schritt 3: Ein eigener Test

**Was kosten 4 Äpfel und 1 Milch?** Fülle die Lücken (Preise siehe Tabelle oben).

📋 **Kopieren nach:** `tests/warenkorb.test.js`, ganz unten

```js
test("4 Äpfel und 1 Milch kosten ___ Euro", () => {
  expect(warenkorbSumme({ apfel: ___, milch: ___ })).toBe(___);
});
```

<details>
<summary>Lösung anzeigen</summary>

| Test | Lücke | Rechnung |
| --- | --- | --- |
| Milch | `1.2` | aus der Preistabelle |
| 2 Kaffee, 1 Käse, 3 Brot | `24.5` | 2 × 7 + 1 × 4.50 + 3 × 2 |
| Leerer Warenkorb | `0` | nichts gekauft |
| Kein Rabatt bei 20 € | `20` | unter 50 €, bleibt gleich |
| 10 % Rabatt bei 60 € | `54` | 60 − 6 |
| 4 Äpfel und 1 Milch | `apfel: 4, milch: 1` und `3.2` | 4 × 0.50 + 1.20 |

Komplett: `loesung/tests/warenkorb.test.js`, Abschnitt „Aufgabe 2“

</details>

---

## Aufgabe 3: Einen Fehler mit einem Test finden

**Ziel:** Einen versteckten Fehler finden, **ohne** den Code zu lesen, nur mit einem Test. Danach ihn beheben.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
├── src/warenkorb.js            ← in Schritt 3 ÄNDERN (Fehler beheben)
└── tests/warenkorb.test.js     ← Test ERGÄNZEN (aus Aufgabe 2)
```

In `src/warenkorb.js` ist ein Fehler versteckt. Die Anforderung des Shops lautet:

> **Ab** einem Einkaufswert von **50 €** gibt es 10 % Rabatt.

Deine Tests aus Aufgabe 2 (20 € und 60 €) sind grün. Ist also alles in Ordnung?

### Schritt 1: An der Grenze testen

Fehler verstecken sich am liebsten **genau an der Grenze**. Überlege:

| Einkaufswert | Rabatt? | Erwartetes Ergebnis |
| --- | --- | --- |
| 49.99 € | nein | 49.99 |
| **50.00 €** | ? Was heißt „**ab** 50“? | ? |
| 50.01 € | ja | 45.01 |

### Schritt 2: Test schreiben (ROT)

📋 **Kopieren nach:** `tests/warenkorb.test.js`, ganz unten

```js
test("Rabatt gibt es auch bei GENAU 50 Euro", () => {
  expect(rabattAnwenden(50)).toBe(45);
});
```

`npm test`. **Das solltest du sehen:**

```
  ✕ Rabatt gibt es auch bei GENAU 50 Euro

    Expected: 45
    Received: 50
```

Gefunden! Bei genau 50 € gibt das Programm **keinen** Rabatt.

### Schritt 3: Fehler beheben (GRÜN)

Erst **jetzt** schaust du in `src/warenkorb.js`, in die Funktion `rabattAnwenden`. Vergleiche die Bedingung mit der Anforderung „**ab** 50 €“.

<details>
<summary>Tipp</summary>

| Zeichen | Bedeutung | 50 erfüllt die Bedingung? |
| --- | --- | --- |
| `>` | größer als | `50 > 50` → **nein** |
| `>=` | größer **oder gleich** | `50 >= 50` → **ja** |

</details>

Korrigiere den Code und führe `npm test` aus, bis alles grün ist.

### Schritt 4: Den Test behalten

Lösche den Test **nicht**. Er ist jetzt ein **Regressionstest**: Baut jemand den Fehler später wieder ein, schlägt er sofort Alarm.

> **Merke:** Die Tests mit 20 € und 60 € haben den Fehler **nicht** gefunden. Teste immer **knapp darunter, genau auf und knapp über** jeder Grenze. Das heißt **Grenzwertanalyse**.

**Lösung:** `loesung/src/warenkorb.js` (Kommentar `KORREKTUR`)

---

## Aufgabe 4: Fehlermeldungen testen

**Ziel:** Prüfen, dass falsche Eingaben **abgelehnt** werden.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
└── tests/warenkorb.test.js     ← Tests ERGÄNZEN (aus Aufgabe 2)
```

Was passiert, wenn jemand eine Banane bestellt, die es im Shop gar nicht gibt? Das Programm soll dann einen **Fehler melden** und nicht einfach irgendeinen Preis ausgeben. Auch das kann man testen:

```js
test("Unbekanntes Produkt wirft einen Fehler", () => {
  expect(() => preisVon("banane")).toThrow();
});
```

| Teil | Bedeutung |
| --- | --- |
| `() =>` | Schreib es einfach **immer genau so** ab. Ohne diese drei Zeichen funktioniert `toThrow` nicht. |
| `.toThrow()` | „Ich erwarte, dass hier ein **Fehler** kommt.“ |

**Deine Aufgabe:**

1. 📋 **Kopieren nach:** `tests/warenkorb.test.js`, ganz unten. Dann `npm test` ausführen.
2. Kopiere den Test **in derselben Datei** noch einmal darunter und ändere nur den **Namen** und `"banane"` in ein anderes Produkt, das es nicht gibt (z. B. `"pizza"`).
3. Eine Menge von **0** Stück soll ebenfalls ein Fehler sein. 📋 **Kopieren nach:** `tests/warenkorb.test.js`, ganz unten, dann die Lücke füllen:

   ```js
   test("Menge 0 wirft einen Fehler", () => {
     expect(() => warenkorbSumme({ brot: ___ })).toThrow();
   });
   ```

<details>
<summary>Lösung anzeigen</summary>

```js
test("Pizza gibt es nicht und wirft einen Fehler", () => {
  expect(() => preisVon("pizza")).toThrow();
});

test("Menge 0 wirft einen Fehler", () => {
  expect(() => warenkorbSumme({ brot: 0 })).toThrow();
});
```

</details>

---

## Aufgabe 5: Viele Fälle mit einer Tabelle

**Ziel:** Denselben Test mit vielen Werten ausführen, ohne ihn zu kopieren.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
└── tests/warenkorb.test.js     ← Tabelle ERGÄNZEN (aus Aufgabe 2)
```

Für die Rabattgrenze willst du viele Werte prüfen. Statt fünf fast gleicher Tests schreibst du **eine Tabelle**.

📋 **Kopieren nach:** `tests/warenkorb.test.js`, ganz unten

```js
test.each([
  // [Einkaufswert, erwartetes Ergebnis]
  [20, 20],
  [49.99, 49.99],
  [50, 45],
  [50.01, 45.01],
  [100, 90],
])("Rabatt: aus %p Euro werden %p Euro", (summe, erwartet) => {
  expect(rabattAnwenden(summe)).toBe(erwartet);
});
```

**Du musst nur die Zeilen zwischen `[` und `])` verstehen:** Jede Zeile ist ein eigener Test. Links steht der Einkaufswert, rechts das erwartete Ergebnis. Der Rest bleibt immer gleich.

Mit

```bash
npm test -- --verbose
```

siehst du jeden Test einzeln:

```
  ✓ Rabatt: aus 20 Euro werden 20 Euro
  ✓ Rabatt: aus 49.99 Euro werden 49.99 Euro
  ✓ Rabatt: aus 50 Euro werden 45 Euro
  ...
```

**Deine Aufgabe:** Ergänze in `tests/warenkorb.test.js` **zwei eigene Zeilen** für **0 €** und **200 €**, direkt unter der Zeile `[100, 90],`. Achte auf das Komma am Zeilenende.

<details>
<summary>Lösung anzeigen</summary>

```js
  [100, 90],
  [0, 0],       // neu: nichts gekauft, kein Rabatt
  [200, 180],   // neu: 200 − 20
])("Rabatt: aus %p Euro werden %p Euro", (summe, erwartet) => {
```

</details>

---

## Aufgabe 6: Erst der Test, dann der Code (TDD)

**Ziel:** Einmal erleben, wie TDD funktioniert: **erst rot, dann grün**.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
├── src/versand.js              ← in Schritt 2 ÄNDERN
└── tests/versand.test.js       ← in Schritt 1 NEU anlegen
```

Der Fachbereich wünscht sich eine neue Regel:

> - Ab einem Bestellwert von **50 €** ist der Versand **kostenlos** (0 €).
> - Darunter kostet der Versand **4.95 €**.

In `src/versand.js` gibt es schon die Funktion `versandkosten`. Sie ist aber noch nicht fertig und gibt immer `0` zurück.

### Schritt 1: ROT: Tests zuerst

Lege im Ordner `tests/` die Datei **`versand.test.js`** an.

📋 **Kopieren nach:** `tests/versand.test.js` (neue, leere Datei, alles einfügen)

```js
const { versandkosten } = require("../src/versand");

test("Unter 50 Euro kostet der Versand 4.95 Euro", () => {
  expect(versandkosten(20)).toBe(4.95);
});

test("Knapp unter 50 Euro kostet der Versand noch 4.95 Euro", () => {
  expect(versandkosten(49.99)).toBe(4.95);
});

test("Ab 50 Euro ist der Versand kostenlos", () => {
  expect(versandkosten(50)).toBe(0);
});
```

`npm test`: Zwei Tests sind **rot** (`Expected: 4.95`, `Received: 0`). Das ist richtig so, die Funktion ist ja noch nicht fertig.

### Schritt 2: GRÜN: den Code ergänzen

📋 **Kopieren nach:** `src/versand.js`. Hier wird **ersetzt**, nicht angefügt:

1. Öffne `src/versand.js`.
2. Markiere alles von `function versandkosten(bestellwert) {` bis zur zugehörigen schließenden `}` (die Zeilen mit `// TODO` und `return 0;` gehören dazu).
3. Füge stattdessen diese Vorlage ein. Die Zeile `module.exports = { versandkosten };` darunter bleibt stehen.
4. Fülle die **drei Lücken** mit Zahlen.

```js
function versandkosten(bestellwert) {
  if (bestellwert >= ___) {
    return ___;
  }
  return ___;
}
```

So liest sich das: *„**Wenn** (`if`) der Bestellwert mindestens ___ ist, **gib** ___ **zurück** (`return`). Sonst gib ___ zurück.“*

`npm test` ausführen, bis alles grün ist. Fertig: Du hast ein Feature testgetrieben gebaut.

<details>
<summary>Lösung anzeigen</summary>

```js
function versandkosten(bestellwert) {
  if (bestellwert >= 50) {
    return 0;
  }
  return 4.95;
}
```

Komplett: `loesung/src/versand.js` und `loesung/tests/versand.test.js`

</details>

---

## Aufgabe 7: Testabdeckung anzeigen

**Ziel:** Sehen, welcher Code von deinen Tests noch **gar nicht** ausprobiert wird.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
├── src/                        (diese Dateien werden gemessen)
├── tests/                      (deine Tests aus Aufgabe 1 bis 6)
└── coverage/                   ← entsteht automatisch (Bericht, nicht ändern)
```

```bash
npm run test:abdeckung
# Docker: docker run --rm -v "$PWD":/app -v /app/node_modules shop-tests npm run test:abdeckung
```

Unter den Tests erscheint eine Tabelle:

```
--------------|---------|----------|---------|---------|-------------------
File          | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
--------------|---------|----------|---------|---------|-------------------
 versand.js   |     100 |      100 |     100 |     100 |
 warenkorb.js |     100 |      100 |     100 |     100 |
 zahlung.js   |       0 |        0 |       0 |       0 | 14-21
--------------|---------|----------|---------|---------|-------------------
```

| Spalte | Bedeutung |
| --- | --- |
| **% Lines** | Wie viel Prozent der Zeilen wurden beim Testen mindestens einmal ausgeführt? |
| **Uncovered Line #s** | Diese Zeilennummern hat **kein** Test erreicht |

**Fragen:**

1. Welche Datei ist noch gar nicht getestet? (Das ändert sich in der Bonusaufgabe.)
2. Die Abdeckung von `warenkorb.js` war schon **vor** Aufgabe 3 bei 100 %, und trotzdem war ein Fehler drin. Was sagt das über die Aussagekraft der Testabdeckung?

> **Merke:** Eine hohe Abdeckung bedeutet nur, dass der Code **ausgeführt** wurde, nicht, dass er **richtig** ist. Eine niedrige Abdeckung ist aber ein sicheres Warnsignal.

---

## Aufgabe 8: Tests automatisch in GitHub Actions

**Ziel:** Die Tests laufen bei jedem Push automatisch, und ein fehlschlagender Test macht die Pipeline rot.

**📍 Wo?**

Diese Aufgabe spielt in **deinem eigenen neuen Repository** (z. B. `shop-tests`), nicht im Kurs-Repository. Im Terminal musst du im **Hauptordner** dieses Repositorys sein, also dort, wo `package.json` und `.github/` liegen. Den genauen Aufbau zeigt Schritt 1.

### Schritt 1: Eigenes Repository vorbereiten

1. Lege auf GitHub ein neues, leeres Repository an (z. B. `shop-tests`).
2. Klone es **neben** den Ordner des Kurs-Repositorys (nicht hinein!):

   ```bash
   # im Hauptordner des Kurs-Repositorys ausführen; ../ heißt "eine Ebene höher, daneben"
   git clone https://github.com/DEIN-NAME/shop-tests.git ../shop-tests
   ```

3. Kopiere diese Dateien:

   | Aus dem Kurs-Repository: `14-testing/beispiel/…` | In dein Repository: `shop-tests/…` |
   | --- | --- |
   | `src/` (ganzer Ordner) | `src/` |
   | `tests/` (ganzer Ordner, mit deinen Tests) | `tests/` |
   | `package.json` | `package.json` |
   | `package-lock.json` | `package-lock.json` |
   | `.gitignore` | `.gitignore` |
   | `.github-workflow-beispiel/tests.yml` | `.github/workflows/tests.yml` ← **anderer Ordnername!** |

   **Nicht** kopieren: `node_modules/`, `coverage/`, `loesung/`.

   Im Terminal geht das so (aus dem Hauptordner des **Kurs**-Repositorys, `shop-tests` liegt daneben):

   ```bash
   cp -r 14-testing/beispiel/src 14-testing/beispiel/tests ../shop-tests/
   cp 14-testing/beispiel/package.json 14-testing/beispiel/package-lock.json 14-testing/beispiel/.gitignore ../shop-tests/
   mkdir -p ../shop-tests/.github/workflows
   cp 14-testing/beispiel/.github-workflow-beispiel/tests.yml ../shop-tests/.github/workflows/tests.yml
   cd ../shop-tests                       # ab jetzt hier arbeiten
   ```

   > Im Finder sind Dateien mit Punkt am Anfang (`.gitignore`, `.github`) versteckt. Einblenden mit `Cmd + Shift + .`

So muss es danach aussehen:

```
shop-tests/
├── .github/
│   └── workflows/
│       └── tests.yml          ← Kopie von .github-workflow-beispiel/tests.yml
├── src/
├── tests/
├── package.json
└── package-lock.json
```

> Die Vorlage liegt in diesem Kurs-Repository absichtlich **nicht** unter `.github/workflows/`, sonst würde sie hier bei jedem Push mitlaufen.

### Schritt 2: Den Workflow verstehen

```yaml
name: Tests

on:
  push:                         # bei jedem Push
  pull_request:
    branches:
      - main                    # und bei jedem Pull Request nach main

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Code auschecken
        uses: actions/checkout@v5

      - name: Node.js installieren
        uses: actions/setup-node@v6
        with:
          node-version: 24

      - name: Pakete installieren
        run: npm ci               # wie npm install, aber genau nach package-lock.json

      - name: Tests ausführen
        run: npm test             # Exit-Code 1 bei rotem Test -> Pipeline rot
```

Das kennst du aus Kapitel 09. Neu sind nur die Schritte für Node.js und `npm test`.

### Schritt 3: Grün sehen

```bash
git add .
git commit -m "Shop mit Tests und Pipeline"
git push
```

Im Reiter **Actions** läuft der Workflow **Tests** → ✅. Im Log des letzten Schritts siehst du dieselbe Ausgabe wie lokal.

### Schritt 4: Rot sehen

Baue den Fehler aus Aufgabe 3 wieder ein, auf einem eigenen Branch:

```bash
git switch -c bug/rabatt
# in src/warenkorb.js  >=  wieder zu  >  ändern
git commit -am "Rabattgrenze geändert"
git push -u origin bug/rabatt
```

Öffne einen Pull Request nach `main`. Unter **Checks** erscheint ❌: Dein Regressionstest aus Aufgabe 3 hat den Fehler aufgehalten, **bevor** er live gehen konnte.

### Schritt 5 (optional): Merge blockieren

**Settings → Branches → Add rule** (bzw. **Rulesets**) für `main`: *Require status checks to pass* aktivieren und den Check `test` auswählen. Ab jetzt lässt GitHub einen Pull Request mit roten Tests gar nicht mehr zu.

---

## Bonusaufgabe: Eine Attrappe statt echtem Zahlungsdienst

**Ziel:** Code testen, der mit einem **externen Dienst** spricht, ohne diesen Dienst zu benutzen.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
├── src/zahlung.js              (gibt es schon, wird getestet)
└── tests/zahlung.test.js       ← NEU anlegen
```

`src/zahlung.js` bucht Geld über einen Zahlungsdienst (z. B. PayPal) ab. Den echten Dienst willst du im Test **nicht** benutzen: Jeder Testlauf würde echtes Geld abbuchen.

Die Lösung ist eine **Attrappe** (englisch **Mock**): ein Ersatz, der nur so tut als ob. Lege im Ordner `tests/` die Datei **`zahlung.test.js`** an.

📋 **Kopieren nach:** `tests/zahlung.test.js` (neue, leere Datei, alles einfügen)

```js
const { bezahlen } = require("../src/zahlung");

test("Zahlung klappt, wenn der Dienst 'ok' sagt", () => {
  // Attrappe: antwortet immer mit "ok"
  const fakeDienst = { abbuchen: jest.fn().mockReturnValue("ok") };

  const ergebnis = bezahlen(49, fakeDienst);

  expect(ergebnis).toBe(true);
});
```

| Teil | Bedeutung |
| --- | --- |
| `jest.fn().mockReturnValue("ok")` | „Baue einen falschen Zahlungsdienst, der immer `"ok"` sagt.“ |
| `bezahlen(49, fakeDienst)` | 49 € bezahlen, aber mit der Attrappe statt echtem Geld |
| `toBe(true)` | „Ich erwarte: Die Zahlung hat geklappt.“ |

**Deine Aufgabe:**

1. Kopiere den Test **in derselben Datei** noch einmal darunter und ändere drei Dinge: den **Namen**, `"ok"` in `"abgelehnt"` und `toBe(true)` in das, was jetzt herauskommen muss (`true` = geklappt, `false` = nicht geklappt).
2. Führe danach `npm run test:abdeckung` erneut aus. Wie hat sich die Zeile für `zahlung.js` verändert?

<details>
<summary>Lösung anzeigen</summary>

```js
test("Zahlung klappt nicht, wenn der Dienst ablehnt", () => {
  const fakeDienst = { abbuchen: jest.fn().mockReturnValue("abgelehnt") };

  const ergebnis = bezahlen(49, fakeDienst);

  expect(ergebnis).toBe(false);
});
```

Komplett: `loesung/tests/zahlung.test.js`

</details>

> **Unit- oder Integrationstest?** Mit Attrappe ist es ein **Unit-Test**: Du prüfst nur deinen eigenen Code. Ob der echte Zahlungsdienst funktioniert, prüft ein **Integrationstest**, z. B. gegen eine Test-Umgebung („Sandbox“) des Anbieters.

---

## Aufgabe 9: Integrationstest – mehrere Module zusammen

**Ziel:** Prüfen, ob Funktionen, die einzeln richtig sind, auch **zusammen** richtig rechnen.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein
├── src/                        (gibt es schon, aus Aufgabe 3 und 6 korrigiert)
├── server/kasse.js             (gibt es schon, wird getestet)
└── integration/
    └── kasse.test.js           ← NEU anlegen (im Ordner integration/, NICHT tests/)
```

> **Voraussetzung:** Aufgabe 3 und Aufgabe 6 sind erledigt (Rabattfehler behoben, Versandkosten programmiert). Sonst rechnet die Kasse mit den alten Fehlern.

Bisher hast du jede Funktion **allein** getestet. An der echten Kasse laufen sie aber hintereinander:

```
  Warenkorb ──► warenkorbSumme ──► rabattAnwenden ──► versandkosten ──► bezahlen
  { kaffee: 2 }       14 €               14 €            + 4.95 €        18.95 € abbuchen
```

Das erledigt die Funktion `kassieren` in `server/kasse.js`. Ein **Integrationstest** prüft, ob die Teile richtig **zusammenspielen**: Wird der Versand addiert? Geht der Betrag **mit** Versand an die Bank? Wird bei einem Fehler gar nicht erst abgebucht?

### Schritt 1: Testdatei anlegen

Lege im Ordner `integration/` (nicht `tests/`!) die Datei **`kasse.test.js`** an.

📋 **Kopieren nach:** `integration/kasse.test.js` (neue, leere Datei, alles einfügen)

```js
const { kassieren } = require("../server/kasse");

test("2 Kaffee: 14 Euro plus 4.95 Euro Versand", () => {
  // Vorbereiten: nur die Bank ist eine Attrappe (wie in der Bonusaufgabe),
  // alle anderen Teile sind ECHT
  const bank = { abbuchen: jest.fn().mockReturnValue("ok") };

  // Ausführen
  const ergebnis = kassieren({ kaffee: 2 }, bank);

  // Prüfen: toEqual vergleicht ein ganzes Objekt auf einmal
  expect(ergebnis).toEqual({
    zwischensumme: 14,
    rabatt: 0,
    versand: 4.95,
    gesamt: 18.95,
    bezahlt: true,
  });
  // Kommt der Betrag MIT Versand bei der Bank an?
  expect(bank.abbuchen).toHaveBeenCalledWith(18.95);
});
```

Integrationstests haben einen eigenen Befehl:

```bash
npm run test:integration
```

> **Warum ein eigener Befehl?** In echten Projekten laufen die schnellen Unit-Tests ständig, die langsameren Integrationstests seltener (z. B. nur in der Pipeline). `npm test` bleibt deshalb bei den Unit-Tests.

### Schritt 2: Lückentext

📋 **Kopieren nach:** `integration/kasse.test.js`, ganz unten

```js
test("Ab 50 Euro gibt es Rabatt UND kostenlosen Versand", () => {
  const bank = { abbuchen: jest.fn().mockReturnValue("ok") };

  // 8 Kaffee = 56 Euro
  const ergebnis = kassieren({ kaffee: 8 }, bank);

  expect(ergebnis.rabatt).toBe(___);
  expect(ergebnis.versand).toBe(___);
  expect(ergebnis.gesamt).toBe(___);
});
```

### Schritt 3: Genau auf der Grenze

Was kosten **7 Kaffee und 2 Äpfel** (genau 50 €)? Kopiere dafür den Test aus Schritt 2 in `integration/kasse.test.js` noch einmal ganz unten hin und ändere Namen, Warenkorb und erwartete Zahlen. Hier greifen **zwei** Regeln gleichzeitig: Rabatt **und** kostenloser Versand.

> **Gedankenexperiment:** Mit den Fehlern aus Aufgabe 3 und 6 käme hier **50** statt **45** heraus. Die Unit-Tests für `rabattAnwenden` und `versandkosten` hätten jeden Fehler **einzeln** gefunden. Der Integrationstest zeigt, was die Kundschaft am Ende **wirklich** bezahlt.

### Schritt 4: Fehlerfall

Schreibe ganz unten in `integration/kasse.test.js` einen Test: Bei einem **leeren Warenkorb** wirft `kassieren` einen Fehler, **und** die Bank wird gar nicht erst angefragt (`not.toHaveBeenCalled()`).

**Lösung:** `loesung/integration/kasse.test.js`

---

## Aufgabe 10: Integrationstest – Webserver und Datenbank

**Ziel:** Den ganzen Server starten, ihm **echte HTTP-Anfragen** schicken und danach in der **Datenbank** nachschauen.

**📍 Wo?**

```
14-testing/beispiel/            ← hier im Terminal sein (beide Terminals in Schritt 1)
├── server/
│   ├── server.js               (gibt es schon, startet mit npm start)
│   ├── kasse.js                (gibt es schon)
│   └── datenbank.js            (gibt es schon)
└── integration/
    ├── testserver.js           (gibt es schon, Hilfsdatei, nicht ändern)
    └── erste-schritte.test.js  (gibt es schon) ← in Schritt 3 und 4 ERGÄNZEN
```

Das ist genau das Beispiel aus der Testpyramide: *„Wird eine Bestellung wirklich in der Datenbank gespeichert?“*

```
   Test ──HTTP──►  server.js  ──►  kasse.js  ──►  datenbank.js
    │   POST /api/bestellungen                         │
    │◄── 201 + Bestellnummer                           │
    └──────────── direkt nachschauen: liegt sie da? ◄──┘
```

### Schritt 1: Die API von Hand ausprobieren

```bash
npm start
```

Öffne im Browser http://localhost:3014/api/produkte. Du siehst die Preisliste als JSON. Eine Bestellung schickst du in einem **zweiten** Terminal ab:

```bash
curl -X POST http://localhost:3014/api/bestellungen \
  -H "Content-Type: application/json" \
  -d '{"warenkorb": {"kaffee": 2}}'
```

| Antwort (Statuscode) | Bedeutung |
| --- | --- |
| **201** | Bestellung gespeichert, die Antwort enthält die Bestellnummer `id` |
| **400** | Falsche Eingabe (unbekanntes Produkt, Menge 0, leerer Warenkorb) |
| **402** | Zahlung abgelehnt. Die Test-Bank lehnt alles **über 100 €** ab. |
| **404** | Diese Bestellung / Adresse gibt es nicht |

Server beenden mit `Strg + C`.

### Schritt 2: Den fertigen Integrationstest lesen

Öffne `integration/erste-schritte.test.js` und führe ihn aus (`npm run test:integration`). Neu gegenüber Unit-Tests sind nur diese Bausteine:

| Code | Bedeutung |
| --- | --- |
| `beforeAll(async () => { shop = await starteTestServer(); });` | **Einmal vor allen Tests**: Server auf einem freien Port starten |
| `afterAll(...)` | **Einmal nach allen Tests**: Server stoppen |
| `beforeEach(() => { datenbankLeeren(); });` | **Vor jedem Test**: leere Datenbank, damit Tests sich nicht gegenseitig stören |
| `async` / `await` | „Warte, bis die Antwort da ist“, denn eine HTTP-Anfrage dauert einen Moment |
| `` await fetch(`${shop.url}/api/produkte`) `` | eine echte HTTP-Anfrage an den Server |
| `expect(antwort.status).toBe(200);` | Statuscode prüfen |
| `bestellungFinden(id)` | direkt in der Datenbank nachschauen |

### Schritt 3: Lückentext

📋 **Kopieren nach:** `integration/erste-schritte.test.js`, ganz unten

```js
test("Bestellung wird mit dem richtigen Preis gespeichert", async () => {
  const antwort = await fetch(`${shop.url}/api/bestellungen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ warenkorb: { kaffee: 2 } }),
  });

  expect(antwort.status).toBe(___);
  const bestellung = await antwort.json();
  expect(bestellung.gesamt).toBe(___);
  expect(bestellungFinden(bestellung.id).gesamt).toBe(___);
});
```

### Schritt 4: Fehlerfälle – und es wird NICHTS gespeichert

Bei einem Fehler soll die Datenbank **leer bleiben**. Das kann nur ein Integrationstest prüfen. Schreibe ganz unten in `integration/erste-schritte.test.js` zwei Tests (Vorlage: der Test aus Schritt 3):

1. Bestellung mit `{ banane: 1 }` → Status **400**, und `alleBestellungen()` hat Länge **0**.
2. Bestellung mit `{ kaffee: 20 }` (über 100 €) → Status **402**, und es wurde ebenfalls nichts gespeichert.

> Tipp: `alleBestellungen` musst du **oben in der Datei** in der Zeile `const { bestellungFinden, datenbankLeeren } = require("../server/datenbank");` ergänzen, also `{ bestellungFinden, alleBestellungen, datenbankLeeren }`. Zum Prüfen der Länge: `expect(alleBestellungen()).toHaveLength(0);`

**Lösung:** `loesung/integration/api.test.js`

---

## Aufgabe 11: End-to-End-Tests mit Playwright ansehen

**Ziel:** Einmal **zuschauen**, wie ein Programm einen echten Browser fernsteuert und eine App so testet, wie ein Mensch sie benutzt. Du schreibst hier **keinen** eigenen Test.

**📍 Wo?**

**Achtung, anderer Ordner!** Diese Aufgabe läuft in eurer Web-App, nicht in `14-testing/beispiel`.

```
99-summary-project/web-app/     ← hier im Terminal sein
├── package.json                (gibt es schon)
├── compose.yaml                (gibt es schon, Postgres-Datenbank in Docker)
├── lib/models/index.ts         (gibt es schon, Tabellen als Sequelize-Models)
├── db/seed.ts                  (gibt es schon, legt die Testbenutzer an)
├── app/api/login/route.ts      (gibt es schon, Login-API auf dem Server)
├── app/                        (die Web-App, wird getestet)
├── playwright.config.ts        (gibt es schon, Einstellungen)
├── e2e/global-setup.ts         (gibt es schon, startet DB + Seed, bevor die Tests laufen)
├── e2e/global-teardown.ts      (gibt es schon, fährt die DB danach wieder herunter)
├── e2e/login.spec.ts           (gibt es schon, die 9 Tests)
└── node_modules/               ← entsteht durch npm install
```

**Zusätzlich nötig:** **Docker Desktop** muss laufen (für die Datenbank).

Die Tests sind schon fertig. Sie prüfen **eure eigene Web-App** aus `99-summary-project/web-app`, und zwar mit einem **echten Login gegen eine Datenbank**. Das Werkzeug heißt **Playwright**.

```
  Playwright ──steuert──►  Chrome  ──►  Next.js-Seite  ──►  /api/login (Server)  ──►  Postgres (Docker)
                             │                                    │                       ▲
         „tippe max ein“     │                       Passwort prüfen, Session anlegen     │
         „klicke Login“      │                                                            │
                             ▼                                           Seed: Testbenutzer max, anna
         prüft: Steht auf /profile „Willkommen, Max Mustermann“ (der Name kommt aus der Datenbank)?
```

**Die Testbenutzer** legt das Seed-Skript `db/seed.ts` an:

| Username | Passwort | Name auf der Profilseite |
| --- | --- | --- |
| `max` | `geheim123` | Max Mustermann |
| `anna` | `passwort456` | Anna Schmidt |

### Schritt 1: Installieren

```bash
# vom Hauptordner des Kurs-Repositorys aus:
cd 99-summary-project/web-app
# oder, falls du noch in 14-testing/beispiel bist:
cd ../../99-summary-project/web-app

npm install                          # Pakete installieren, auch Playwright und Sequelize
npx playwright install chromium      # Test-Browser laden (einmalig, ca. 100 MB)
```

### Schritt 2: Datenbank starten und befüllen

```bash
npm run db:start      # Postgres-Container starten (docker compose up -d --wait)
npm run db:seed       # Tabellen aus den Sequelize-Models anlegen + Testbenutzer einfügen
```

**Das solltest du sehen:**

```
✅ Tabellen aus den Models neu angelegt
✅ Benutzer angelegt: max / geheim123
✅ Benutzer angelegt: anna / passwort456
```

Jetzt kannst du dich auch **von Hand** anmelden: `npm run dev`, dann http://localhost:3000 öffnen und mit `max` / `geheim123` einloggen (beenden mit `Strg + C`).

> Für die Tests musst du das **nicht** von Hand machen: `npm run test:e2e` und `npm run test:e2e:ui` starten und seeden die Datenbank selbst (`e2e/global-setup.ts`) und fahren sie am Ende wieder herunter (`e2e/global-teardown.ts`). So starten die Tests immer mit **denselben Testdaten**, egal was vorher in der Datenbank passiert ist.

> **WSL:** Dort fehlen dem Browser oft Systempakete. Nimm stattdessen `npx playwright install --with-deps chromium` (fragt nach deinem Ubuntu-Passwort).

### Schritt 3: Tests im UI-Modus ansehen

```bash
npm run test:e2e:ui
```

Playwright startet zuerst die Datenbank und den Seed (das dauert beim ersten Mal ein paar Sekunden), dann die Web-App, und öffnet ein Fenster:

1. Links siehst du `login.spec.ts` mit **9 Tests** (aufklappen mit dem Pfeil).
2. Klicke oben links auf **▶ (Run all)**. Jeder Test bekommt einen grünen Haken. Du kannst beliebig oft auf ▶ klicken, die Testbenutzer bleiben dieselben.
3. Schließt du das Fenster, fährt Playwright den Datenbank-Container wieder herunter.
4. Klicke einen Test an, z. B. **„Login mit richtigen Daten öffnet das Profil“** oder **„falsches Passwort zeigt eine Fehlermeldung“**.
5. In der Mitte siehst du **jeden Schritt** (`fill`, `click`, `expect` …). Fährst du mit der Maus darüber, zeigt das große Bild, wie die Seite **genau in diesem Moment** aussah.
6. Unten unter **Source** siehst du den passenden Code.

> **WSL ohne eigenes Fenster?** Starte den UI-Modus im Browser: `npx playwright test --ui-port=8080` und öffne dann in Windows http://localhost:8080.

### Schritt 4 (optional): Ohne Fenster ausführen

So laufen die Tests später auch in der Pipeline, ganz ohne sichtbaren Browser:

```bash
npm run test:e2e
```

```
✅ Tabellen aus den Models neu angelegt
✅ Benutzer angelegt: max / geheim123
✅ Benutzer angelegt: anna / passwort456
Running 9 tests using …
  ✓  1 [chromium] › e2e/login.spec.ts › Login-Seite › zeigt Username, Passwort und Login-Button
  ✓  3 [chromium] › e2e/login.spec.ts › Login-Seite › Login mit richtigen Daten öffnet das Profil
  ✓  5 [chromium] › e2e/login.spec.ts › Login-Seite › falsches Passwort zeigt eine Fehlermeldung
  ✓  8 [chromium] › e2e/login.spec.ts › Profil-Seite › ist ohne Login nicht erreichbar
  ...
  9 passed
```

### Einen Test lesen

Wenn du neugierig bist: Ein E2E-Test hat dieselben drei Teile wie jeder Unit-Test.

```ts
test("Login öffnet das Profil", async ({ page }) => {
  // 1. Vorbereiten: Seite öffnen, Felder mit einem Testbenutzer aus dem Seed ausfüllen
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("max");
  await page.getByPlaceholder("Password").fill("geheim123");

  // 2. Ausführen: klicken
  await page.getByRole("button", { name: "Login" }).click();

  // 3. Prüfen: Was sieht der Mensch jetzt? (Der Name kommt aus der Datenbank.)
  await expect(page).toHaveURL("/profile");
  await expect(page.getByText("Willkommen, Max Mustermann")).toBeVisible();
});
```

> **Warum nur wenige E2E-Tests?** Ein E2E-Test braucht Sekunden statt Millisekunden, einen Browser und die laufende App. Dafür findet er Fehler, die alle anderen Tests übersehen, z. B. einen Tippfehler in einer Adresse. Teste mit E2E deshalb nur die **wichtigsten Wege** durch die App (Login, Bestellen, Bezahlen), alles andere mit Unit- und Integrationstests.

---

## Musterlösung ausführen

**📍 Wo?** Im Ordner `14-testing/beispiel`, **nicht** im Ordner `loesung/` (dort gibt es keine `package.json`).

```bash
npm run test:loesung               # Unit-Tests
npm run test:integration:loesung   # Integrationstests (Aufgaben 9 und 10)
# Docker: docker run --rm -v "$PWD":/app -v /app/node_modules shop-tests npm run test:loesung
```

Erwartet: **24 passed** (Unit-Tests) und **15 passed** (Integrationstests).

Die E2E-Tests aus Aufgabe 11 liegen in `99-summary-project/web-app/e2e/login.spec.ts`.

---

## Befehlsübersicht

### Terminal

| Befehl | Bedeutung |
| --- | --- |
| `npm install` | Pakete (Jest) installieren, einmalig |
| `npm test` | alle Tests ausführen |
| `npm test -- --verbose` | jeden Test einzeln mit Namen anzeigen |
| `npm test -- versand` | nur Testdateien, deren Name „versand“ enthält |
| `npm test -- --watch` | Tests laufen nach jedem Speichern automatisch neu (beenden mit `q`) |
| `npm run test:abdeckung` | Tests + Testabdeckung |
| `npm run test:loesung` | Tests der Musterlösung |
| `npm run test:integration` | Integrationstests (Ordner `integration/`) |
| `npm run test:integration:loesung` | Integrationstests der Musterlösung |
| `npm start` | Shop-API starten → http://localhost:3014/api/produkte |
| `npm run test:e2e` | E2E-Tests mit Playwright (im Ordner `99-summary-project/web-app`) |
| `npm run test:e2e:ui` | Playwright-UI-Modus: Schritt für Schritt zuschauen |
| `npm run db:start` / `npm run db:stop` | Postgres der Web-App starten / stoppen (im Ordner `99-summary-project/web-app`) |
| `npm run db:seed` | Tabellen aus den Sequelize-Models anlegen + Testbenutzer einfügen |
| `docker build -t shop-tests .` | Test-Image bauen (Variante B) |
| `docker run --rm -v "$PWD":/app -v /app/node_modules shop-tests` | Tests im Container |

### Im Test

| Code | Bedeutung |
| --- | --- |
| `test("Name", () => { ... });` | ein Test |
| `expect(x).toBe(5);` | erwarte, dass x genau 5 ist |
| `expect(x).not.toBe(5);` | erwarte, dass x **nicht** 5 ist |
| `expect(x).toBeCloseTo(0.3);` | erwarte „ungefähr 0.3“ (für Kommazahlen) |
| `expect(() => f()).toThrow();` | erwarte, dass `f()` einen Fehler wirft |
| `expect(() => f()).toThrow("Menge");` | … und dass „Menge“ in der Meldung steht |
| `test.each([[a, b], ...])("Name %p", (a, b) => { ... });` | ein Test, viele Datensätze |
| `jest.fn().mockReturnValue("ok")` | Attrappe, die immer `"ok"` zurückgibt |
| `expect(fake).toHaveBeenCalledWith(49);` | wurde die Attrappe mit 49 aufgerufen? |
| `expect(fake).not.toHaveBeenCalled();` | wurde die Attrappe **gar nicht** aufgerufen? |
| `expect(obj).toEqual({ a: 1 });` | erwarte, dass das Objekt **inhaltlich** gleich ist |
| `expect(liste).toHaveLength(0);` | erwarte, dass die Liste 0 Einträge hat |
| `beforeAll` / `afterAll` / `beforeEach` | vor allen / nach allen / vor jedem Test ausführen |

---

## Fehlerbehebung

| Problem | Ursache / Lösung |
| --- | --- |
| `npm error ... Could not read package.json` | Falscher Ordner → mit `pwd` prüfen und nach `14-testing/beispiel` (bzw. `99-summary-project/web-app` für Aufgabe 11) wechseln |
| `npm: command not found` | Node.js ist nicht installiert → https://nodejs.org oder Variante B (Docker) nutzen |
| `jest: not found` / `sh: jest: command not found` | `npm install` vergessen |
| `No tests found` | Datei endet nicht auf `.test.js` oder liegt nicht im Ordner `tests/` |
| `Cannot find module '../src/warenkorb'` | Tippfehler im Pfad bei `require(...)`, oder die Testdatei liegt nicht in `tests/` |
| `SyntaxError: Unexpected token` | Klammer `)` oder `}` vergessen, Komma statt Punkt bei Zahlen (`4,5` → `4.5`), Anführungszeichen fehlen |
| `ReferenceError: preisVon is not defined` | Die Funktion fehlt in der `require`-Zeile oben in der Testdatei |
| `toThrow` schlägt fehl, obwohl ein Fehler kommt | `() =>` vergessen: `expect(() => preisVon("banane")).toThrow()` |
| `Expected: 0.3, Received: 0.30000000000000004` | Computer rechnen Kommazahlen nicht immer exakt → `toBeCloseTo(0.3)` verwenden |
| Docker: Änderungen wirken nicht | `-v "$PWD":/app` vergessen → dann testet der Container den Stand vom `docker build` |
| Docker unter Windows: `invalid reference format` | In PowerShell `"${PWD}:/app"` schreiben |
| GitHub Actions: `npm ci` schlägt fehl | `package-lock.json` fehlt im Repository → mit committen |
| Integrationstest: `fetch is not defined` | Node.js zu alt → mindestens Version 20 |
| `npm start`: `EADDRINUSE` | Port 3014 ist belegt, der Server läuft schon in einem anderen Terminal → dort mit `Strg + C` beenden |
| Integrationstest: Status 400 statt 201 | Tippfehler im Produktnamen (`kaese`, nicht `käse`) oder `JSON.stringify` vergessen |
| Integrationstest: falsche Preise (z. B. 50 statt 45) | Aufgabe 3 oder 6 noch nicht erledigt |
| Seed / E2E: `Keine Verbindung zur Datenbank` oder `Cannot connect to the Docker daemon` | Docker Desktop starten, dann `npm run db:start` |
| Seed / Docker: `port is already allocated` (5437) | Ein anderer Container benutzt den Port → `docker ps` und den anderen stoppen |
| Playwright: `Executable doesn't exist` | `npx playwright install chromium` vergessen |
| Playwright: `Cannot find module '@playwright/test'` | `npm install` im Ordner `99-summary-project/web-app` vergessen |
| Playwright: `Timed out waiting … from config.webServer` | Die App startet nicht → einmal `npm run dev` von Hand starten und die Fehlermeldung lesen |
| Playwright: Tests testen die falsche App | Auf Port 3000 läuft eine andere App, Playwright benutzt sie mit → andere App beenden |
| Playwright unter WSL: `Host system is missing dependencies` | `npx playwright install --with-deps chromium` ausführen |
| Playwright unter WSL: UI-Fenster geht nicht auf | `npx playwright test --ui-port=8080` und http://localhost:8080 im Windows-Browser öffnen |
| GitHub Actions: Workflow startet nicht | Datei liegt nicht genau unter `.github/workflows/` oder endet nicht auf `.yml` |

---

## Kontrollfragen

1. Nenne zwei Gründe, warum sich automatisierte Tests lohnen.
2. Zeichne die Testpyramide. Warum soll es mehr Unit-Tests als End-to-End-Tests geben?
3. Was ist der Unterschied zwischen einem Smoke-Test und einem Regressionstest?
4. Was bedeuten die drei Teile Vorbereiten – Ausführen – Prüfen (AAA)?
5. Was bedeutet `expect(rabattAnwenden(60)).toBe(54);` in eigenen Worten?
6. In der Testausgabe steht `Expected: 45` und `Received: 50`. Was ist erwartet, was ist passiert?
7. Warum haben die Tests mit 20 € und 60 € den Rabattfehler nicht gefunden? Welche Werte hättest du testen sollen?
8. Wozu dient `test.each`?
9. Beschreibe die drei Schritte von TDD. Warum ist „rot“ am Anfang gut?
10. Ein Projekt hat 100 % Testabdeckung. Ist es damit fehlerfrei? Begründe.
11. Wie sorgt ein fehlschlagender Test dafür, dass die GitHub-Actions-Pipeline rot wird? (Stichwort Exit-Code)
12. Warum ersetzt man in Tests einen Zahlungsdienst durch eine Attrappe?
13. Alle Unit-Tests sind grün. Warum kann ein Integrationstest trotzdem rot sein?
14. Was prüft der Integrationstest aus Aufgabe 10, das ein Unit-Test **nicht** prüfen kann?
15. Warum ruft der Integrationstest vor jedem Test `datenbankLeeren()` auf?
16. Was macht Playwright? Was hast du im UI-Modus beim Test „Login mit richtigen Daten öffnet das Profil“ gesehen?
17. Warum läuft vor den E2E-Tests jedes Mal das Seed-Skript?
18. Warum soll es nur wenige E2E-Tests geben?
