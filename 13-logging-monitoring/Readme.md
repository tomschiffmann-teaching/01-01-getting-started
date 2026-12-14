# Logging & Monitoring: Sehen, was deine Systeme tun

Bisher hast du Systeme **gebaut**: Container gestartet, mit Terraform Infrastruktur in AWS angelegt, Pipelines eingerichtet und Datenbanken befüllt. Sobald so ein System aber läuft, kommt die eigentliche Frage des Betriebs:

> **Läuft alles? Und wenn nicht: Was ist passiert, wo und seit wann?**

Genau darum geht es in diesem Kapitel. Mit **Logging** lässt du deine Programme aufschreiben, *was* sie tun. Mit **Monitoring** misst du laufend, *wie gesund* ein System ist, zeichnest das in Dashboards und lässt dich **alarmieren**, bevor die Kundschaft anruft.

Du arbeitest dich in 6 Aufgaben vom einfachen `print()` bis zu einem echten Monitoring-Stack mit **Prometheus** und **Grafana** in Docker vor. Zum Abschluss verbindest du deinen Stack in einer **Zusatzaufgabe** mit einem **kostenlosen Grafana-Cloud-Account**, so wie es in vielen Firmen läuft.

> **Python-Kenntnisse brauchst du keine.** Du führst kleine Skripte aus und ergänzt höchstens eine Zeile. Alles andere ist Docker Compose, das du schon kennst.

## Inhalt

- [Grundbegriffe](#grundbegriffe)
  - [Logging, Monitoring, Observability](#logging-monitoring-observability)
  - [Die drei Säulen der Observability](#die-drei-säulen-der-observability)
  - [Log-Level: der Lautstärkeregler](#log-level-der-lautstärkeregler)
  - [Was gehört in ein Log und was nicht?](#was-gehört-in-ein-log-und-was-nicht)
  - [Logs im Container und zentrales Logging](#logs-im-container-und-zentrales-logging)
  - [Metriken: Counter, Gauge, Histogram](#metriken-counter-gauge-histogram)
  - [Prometheus und Grafana](#prometheus-und-grafana)
  - [Alerting: Wenn niemand auf das Dashboard schaut](#alerting-wenn-niemand-auf-das-dashboard-schaut)
  - [Was soll man überwachen?](#was-soll-man-überwachen)
  - [Bezug zu den bisherigen Kapiteln](#bezug-zu-den-bisherigen-kapiteln)
- [Voraussetzungen](#voraussetzungen)
- [Aufgabe 1: Von print() zu logging](#aufgabe-1-von-print-zu-logging)
- [Aufgabe 2: Formatierung, Handler und Logdateien](#aufgabe-2-formatierung-handler-und-logdateien)
- [Aufgabe 3: Fehlersuche nur mit Logs](#aufgabe-3-fehlersuche-nur-mit-logs)
- [Aufgabe 4: Container-Logs mit Docker](#aufgabe-4-container-logs-mit-docker)
- [Aufgabe 5: Metriken und Dashboards mit Prometheus & Grafana](#aufgabe-5-metriken-und-dashboards-mit-prometheus--grafana)
- [Aufgabe 6: Ausfall erkennen und alarmieren](#aufgabe-6-ausfall-erkennen-und-alarmieren)
- [Zusatzaufgabe: Monitoring mit Grafana Cloud](#zusatzaufgabe-monitoring-mit-grafana-cloud)
- [Befehlsübersicht](#befehlsübersicht) · [Aufräumen](#aufräumen) · [Fehlerbehebung](#fehlerbehebung) · [Kontrollfragen](#kontrollfragen)

---

## Grundbegriffe

### Logging, Monitoring, Observability

| Begriff | Beantwortet die Frage | Beispiel |
| --- | --- | --- |
| **Logging** | *Was ist passiert?* Ein Strom einzelner **Ereignisse** mit Zeitstempel | `14:02:11 ERROR Zahlung für Bestellung 4711 fehlgeschlagen` |
| **Monitoring** | *Ist das System gerade gesund, und wird es schlechter?* **Zahlen über die Zeit** plus Alarme | „Fehlerquote 0,4 % → 12 % in den letzten 5 Minuten“ |
| **Observability** | *Kann ich von außen verstehen, **warum** sich das System so verhält?* | Logs + Metriken + Traces zusammen, um auch unbekannte Fehler aufzuklären |

Ein Vergleich aus dem Auto:

```
  Logging     = Fahrtenbuch / Fehlerspeicher   → "Um 14:02 trat Fehlercode P0301 auf"
  Monitoring  = Armaturenbrett + Warnlampen    → "Öltemperatur steigt, Lampe leuchtet"
  Observability = Werkstatt mit Diagnosegerät  → "Warum? Zündspule in Zylinder 1 defekt"
```

Monitoring sagt dir, **dass** etwas nicht stimmt. Logs (und Traces) helfen dir herauszufinden, **warum**.

### Die drei Säulen der Observability

| Säule | Frage | Form der Daten | Werkzeuge (Auswahl) |
| --- | --- | --- | --- |
| **Logs** | Was ist im Detail passiert? | Textzeilen / JSON-Ereignisse | Python `logging`, `docker logs`, Loki, ELK/OpenSearch, AWS CloudWatch Logs |
| **Metriken** | Wie viel, wie oft, wie schnell, über die Zeit? | Zahlen mit Zeitstempel (Zeitreihen) | Prometheus, Grafana, Zabbix, AWS CloudWatch Metrics |
| **Traces** | Wo hat **eine** Anfrage über mehrere Dienste hinweg ihre Zeit verbracht? | Baum aus „Spans“ pro Anfrage | OpenTelemetry, Jaeger, Grafana Tempo |

In diesem Kapitel arbeitest du mit **Logs** und **Metriken**. Traces sind ein Ausblick für Microservice-Architekturen.

### Log-Level: der Lautstärkeregler

Jede Logzeile hat einen **Schweregrad** (Level). Damit trennst du „nur zur Info“ von „hier brennt es“.

| Level | Bedeutung | Beispiel |
| --- | --- | --- |
| `DEBUG` | Kleinste Details, nur beim Entwickeln/Fehlersuchen interessant | `1.250 Zeilen aus dem Cache geladen` |
| `INFO` | Normale, erwartete Ereignisse | `User anna hat sich eingeloggt` |
| `WARNING` | Unerwartet, aber es läuft weiter | `Festplatte zu 85 % voll` |
| `ERROR` | Eine Aktion ist fehlgeschlagen | `Payment-Service antwortet mit HTTP 500` |
| `CRITICAL` | Der ganze Dienst ist in Gefahr | `Kein Arbeitsspeicher mehr – fahre herunter` |

Das eingestellte Level ist ein **Filter**: Angezeigt wird nur, was **dieses Level oder schwerer** hat.

```
 eingestelltes Level:  WARNING
                          │
 DEBUG   INFO   │  WARNING   ERROR   CRITICAL
 ───────────────┼──────────────────────────────▶ schwerer
  ausgeblendet  │           sichtbar
```

> **Die Grundidee:** Du schreibst Logzeilen auf **allen** Detailstufen in den Code. In Produktion stellst du den Regler auf `INFO` oder `WARNING`. Suchst du einen Fehler, drehst du ihn auf `DEBUG`, ohne eine einzige Zeile Code zu ändern oder zu löschen.

**Warum nicht einfach `print()`?** `print()` liefert nur Text. Ein Log liefert zusätzlich **Zeitstempel, Level und Quelle**, lässt sich **filtern** und kann gleichzeitig an **mehrere Ziele** gehen (Konsole, Datei, zentrales System).

### Was gehört in ein Log und was nicht?

**Gute Logzeilen** beantworten: *Wann? Wie schlimm? Wo? Was genau? Mit welchem Kontext?*

```
2026-12-14 14:02:11 | ERROR | shop.payment | Zahlung fehlgeschlagen bestellung=4711 betrag=23.00 grund=timeout
```

| ✅ Gehört rein | ❌ Gehört **nicht** rein |
| --- | --- |
| Zeitstempel (am besten UTC / ISO 8601) | **Passwörter, Tokens, API-Keys** |
| Level, Dienst/Modul | Vollständige Kreditkarten- oder Kontonummern |
| IDs zum Wiederfinden (Bestell-ID, Request-ID) | Personenbezogene Daten ohne Not (**DSGVO!**) |
| Fehlermeldung + Stacktrace bei Exceptions | Riesige Datenmengen pro Zeile („den ganzen Request-Body“) |

> **Strukturierte Logs:** In größeren Umgebungen loggt man oft **JSON** statt freiem Text, z. B. `{"level":"error","bestellung":4711,"grund":"timeout"}`. Maschinen können das viel leichter durchsuchen und auswerten.

### Logs im Container und zentrales Logging

Eine App im Container schreibt **keine eigenen Logdateien**, sondern einfach nach **stdout/stderr**. Die Container-Engine fängt den Strom ab (Prinzip der *12-Factor-App*). Du liest ihn mit `docker logs` bzw. `docker compose logs`.

```
 ┌──────────── Container ────────────┐
 │  app.py  ── logging ──▶ stdout ───┼──▶ Docker Logging-Treiber ──▶ json-file (lokal, rotiert)
 └───────────────────────────────────┘                       │
                                                             └──▶ oder: awslogs, fluentd, Loki ...
```

Auf **einem** Server reicht `docker logs … | grep error`. Bei 50 Containern auf 10 Servern nicht mehr. Dann schickt man alle Logs an ein **zentrales Logsystem** (z. B. Grafana Loki, ELK-Stack, AWS CloudWatch Logs) und sucht dort über alles gleichzeitig.

> **Log-Rotation:** Logs wachsen endlos. Ohne Rotation füllt ein gesprächiger Container über Tage die Festplatte. Das ist ein sehr häufiger Produktionsausfall! Deshalb begrenzt man Größe und Anzahl der Logdateien (siehe Aufgabe 4).

### Metriken: Counter, Gauge, Histogram

Ein **Log** ist eine Zeile pro Ereignis. Eine **Metrik** ist eine **Zahl**, die regelmäßig gemessen wird. Aus vielen Messungen entsteht eine **Zeitreihe**, die man als Graph zeichnen und auf die man Alarme setzen kann.

| Typ | Verhalten | Beispiele |
| --- | --- | --- |
| **Counter** | zählt **nur hoch** (bis zum Neustart) | Anzahl Requests, Anzahl Fehler, verschickte Mails |
| **Gauge** | geht **hoch und runter** | CPU-Last, freier Speicher, Temperatur, Nutzer online |
| **Histogram** | sortiert Messwerte in **Eimer (Buckets)** → Verteilung | Antwortzeiten: wie viele < 0,1 s, < 0,25 s, < 0,5 s … |

Metriken haben oft **Labels**, mit denen man sie aufteilen kann:

```
app_requests_total{status="ok"}     5821
app_requests_total{status="error"}   642
```

> **Warum Metriken statt `grep` auf Logs?** `grep error` ist reaktiv und funktioniert pro Maschine. Eine Metrik wie „Fehler pro Sekunde“ ist **eine Zahl mit Verlauf**, über beliebig viele Server zusammengefasst, und man kann **automatisch** darauf alarmieren.

### Prometheus und Grafana

Der in der Cloud-/Container-Welt verbreitetste Open-Source-Stack:

```
  ┌──────────┐  holt /metrics    ┌────────────┐   fragt ab    ┌─────────┐
  │   App    │◀───alle 5 s ──────│ Prometheus │◀──────────────│ Grafana │──▶ Dashboards
  │  :8000   │   ("scrape")      │   :9090    │   (PromQL)    │  :3000  │──▶ Alarme (E-Mail, Teams …)
  └──────────┘                   └────────────┘               └─────────┘
   stellt Zahlen bereit           speichert Zeitreihen          visualisiert & alarmiert
```

| Komponente | Aufgabe |
| --- | --- |
| **Exporter / App** | stellt Messwerte unter einer URL bereit (`/metrics`). Für fertige Software gibt es Exporter, z. B. `node_exporter` für Linux-Server, `postgres_exporter` für PostgreSQL |
| **Prometheus** | fragt alle Ziele regelmäßig ab (**Pull-Prinzip**), speichert die Zeitreihen, beantwortet Abfragen in der Sprache **PromQL** |
| **Grafana** | zeichnet Dashboards aus Prometheus (und vielen anderen Quellen) und verschickt Alarme |

> **Pull vs. Push:** Prometheus **holt** sich die Daten (Pull). Vorteil: Prometheus merkt sofort, wenn ein Ziel nicht mehr antwortet (`up = 0`). Andere Systeme (z. B. CloudWatch, oder Prometheus' `remote_write` in der Zusatzaufgabe) bekommen die Daten **geschickt** (Push).

**Drei PromQL-Abfragen, die du kennen solltest:**

| Abfrage | Bedeutung |
| --- | --- |
| `up{job="sample-app"}` | 1 = Ziel erreichbar, 0 = nicht erreichbar |
| `rate(app_requests_total[1m])` | Requests **pro Sekunde**, gemittelt über die letzte Minute (aus einem Counter wird eine Rate) |
| `histogram_quantile(0.95, rate(app_request_latency_seconds_bucket[1m]))` | 95. Perzentil der Antwortzeit: 95 % der Anfragen sind schneller als dieser Wert |

### Alerting: Wenn niemand auf das Dashboard schaut

Ein Dashboard hilft nur, wenn jemand hinschaut, und um 3 Uhr nachts schaut niemand. Deshalb definiert man **Alarmregeln**:

```
  Regel:  WENN up{job="sample-app"} < 1   FÜR 2 Minuten   DANN  E-Mail an Bereitschaft

  Zustände:  Normal ──▶ Pending (Bedingung erfüllt, Wartezeit läuft) ──▶ Firing (Alarm!) ──▶ Resolved
```

| Begriff | Bedeutung |
| --- | --- |
| **Schwellwert** | Grenze, ab der alarmiert wird (z. B. Fehlerquote > 5 %) |
| **Pending-Zeit** | Wie lange die Bedingung anhalten muss, bevor alarmiert wird. Verhindert **Flapping** (ständiges An/Aus bei kurzen Ausreißern) |
| **Contact Point** | Wohin der Alarm geht: E-Mail, Teams, Slack, SMS, PagerDuty … |
| **Alarmmüdigkeit** | Zu viele unwichtige Alarme → niemand reagiert mehr. Nur alarmieren, wenn **ein Mensch handeln muss** |

### Was soll man überwachen?

Bewährte Faustregeln aus der Praxis:

| Methode | Für | Was messen? |
| --- | --- | --- |
| **4 Golden Signals** (Google SRE) | jeden Dienst | **Latenz** (wie schnell), **Traffic** (wie viel), **Fehler** (wie viele schlagen fehl), **Sättigung** (wie voll sind die Ressourcen) |
| **RED** | Dienste/APIs | **R**ate, **E**rrors, **D**uration |
| **USE** | Ressourcen (CPU, RAM, Disk, Netz) | **U**tilization (Auslastung), **S**aturation (Warteschlange), **E**rrors |

Daraus werden im Unternehmen Ziele abgeleitet:

| Begriff | Bedeutung | Beispiel |
| --- | --- | --- |
| **SLI** (Service Level Indicator) | die gemessene Kennzahl | Anteil erfolgreicher Requests |
| **SLO** (Service Level Objective) | das interne Ziel | 99,5 % erfolgreich pro Monat |
| **SLA** (Service Level Agreement) | der **Vertrag** mit dem Kunden, inkl. Konsequenzen | 99 % Verfügbarkeit, sonst Gutschrift |

### Bezug zu den bisherigen Kapiteln

| Kapitel | Logging & Monitoring dort |
| --- | --- |
| **06 Containerisierung** | `docker logs`, Logging-Treiber, Healthchecks |
| **07 Orchestrierung** | `kubectl logs`, Liveness-/Readiness-Probes: Kubernetes startet Pods neu, wenn das Monitoring „krank“ meldet |
| **08 Terraform / 10 Abschlussprojekt** | AWS **CloudWatch** sammelt Logs (z. B. von Fargate über den `awslogs`-Treiber) und Metriken, CloudWatch Alarms alarmieren |
| **09 CI/CD** | Pipeline-Logs sind Logs! Nach dem Deployment prüft man Metriken, um ein schlechtes Release schnell zu erkennen |
| **12 Systemanalyse** | Die **Ist-Aufnahme** nutzt Monitoring-Tools (Nagios, Zabbix, SolarWinds), um echte Auslastungswerte zu erheben |

---

## Voraussetzungen

- **Python 3.10+**: `python3 --version` (unter Windows ggf. `python --version`)
- **Docker Desktop** läuft (Wal-Symbol in der Menüleiste): `docker --version`, `docker compose version`
- Für die Zusatzaufgabe: eine E-Mail-Adresse für einen kostenlosen Grafana-Cloud-Account

Alle Beispieldateien liegen in [`beispiel/`](./beispiel):

```
beispiel/
├── 01-logging-grundlagen/   Aufgabe 1 + 2: drei kurze Python-Skripte
├── 02-fehlersuche/          Aufgabe 3: zwei fehlerhafte Programme + LOESUNG.md
├── 03-docker-logging/       Aufgabe 4: zwei Container, die Logs schreiben
├── 04-metriken-dashboards/  Aufgabe 5 + 6: App + Prometheus + Grafana
└── 05-grafana-cloud/        Zusatzaufgabe: Prometheus → Grafana Cloud
```

> **Kein Python installiert?** Jedes Skript läuft auch im Container, z. B.:
> ```bash
> docker run --rm -it -v "$PWD":/app -w /app python:3.12-slim python 02_log_levels.py
> ```

---

## Aufgabe 1: Von print() zu logging

**Ziel:** Du siehst, was ein Log gegenüber `print()` bringt, und verstehst die Log-Level.

### Schritt 1: print() vs. logging

```bash
cd 13-logging-monitoring/beispiel/01-logging-grundlagen
python3 01_print_vs_logging.py
```

Vergleiche die beiden Blöcke der Ausgabe. Woran erkennst du bei `print()`, ob „Verbindung fehlgeschlagen!“ schlimm ist?

### Schritt 2: Den Lautstärkeregler drehen

```bash
python3 02_log_levels.py
```

1. Du siehst alle 5 Level.
2. Öffne `02_log_levels.py` und ändere `level=logging.DEBUG` in `level=logging.WARNING`. Speichern, erneut ausführen. Welche Zeilen sind weg?
3. Stelle auf `logging.ERROR`. Was bleibt übrig?
4. Erkläre in einem Satz, warum das besser ist, als `print()`-Zeilen zu löschen.

---

## Aufgabe 2: Formatierung, Handler und Logdateien

**Ziel:** Ein Log bekommt ein eigenes Format und landet gleichzeitig in Konsole **und** Datei.

### Schritt 1: Ausführen und Datei ansehen

```bash
python3 03_formatierung_und_datei.py
cat app.log
```

Ein **Handler** legt fest, **wohin** ein Log geht. Hier gibt es zwei: `StreamHandler` (Konsole) und `FileHandler` (Datei).

### Schritt 2: Die Datei wächst

Führe das Skript ein zweites Mal aus und schau wieder in `app.log`. Was fällt dir auf? Welches Problem entsteht daraus auf einem Server, der monatelang läuft?

### Schritt 3: Exceptions loggen

Sieh dir die Ausgabe von `logger.exception(...)` an. Was liefert sie zusätzlich zu `logger.error(...)`?

### Schritt 4: Mini-Challenge

Kopiere das Skript nach `mein_logger.py` und ändere es so, dass

1. die Uhrzeit **mit Datum** ausgegeben wird (`datefmt="%Y-%m-%d %H:%M:%S"`),
2. die **Konsole alles** zeigt, die **Datei aber nur `WARNING` und schlimmer** speichert (Tipp: `file_handler.setLevel(...)`),
3. in einer Schleife für drei erfundene Nutzer jeweils ein `INFO`-Log „User … hat sich eingeloggt“ geschrieben wird.

---

## Aufgabe 3: Fehlersuche nur mit Logs

**Ziel:** Du findest Fehler in Programmen, die du **nicht verstehst**, indem du sie **erzählen lässt**, was sie tun. Genau so geht man im Betrieb vor, wenn fremde Software falsche Ergebnisse liefert.

> **Die Regeln**
> 1. ❌ **Nicht** den Code lesen und den Fehler „im Kopf“ suchen.
> 2. ✅ Programm **ausführen** und sehen, dass das Ergebnis falsch ist.
> 3. ✅ **Logzeilen einbauen**, die die Werte nach jedem Schritt zeigen.
> 4. ✅ Die Logs sagen dir, **welcher Schritt** eine richtige Zahl in eine falsche verwandelt.

### Schritt 1: Kassen-Rechner (leichter)

```bash
cd ../02-fehlersuche
python3 buggy_discount.py
```

Der Endbetrag ist falsch. Die Zahl läuft durch `calculate_cart_total → apply_discount → apply_loyalty_points`. Baue in der Funktion `checkout` nach **jedem** Schritt ein Log ein:

```python
import logging
logging.basicConfig(level=logging.DEBUG, format="%(levelname)s | %(message)s")

def checkout(cart, loyalty_points):
    subtotal = calculate_cart_total(cart)
    logging.debug("nach calculate_cart_total: %s", subtotal)
    after_discount = apply_discount(subtotal)
    logging.debug("nach apply_discount: %s", after_discount)   # <-- genau hinschauen
    ...
```

Eine Zahl „bleibt hängen“ oder springt falsch. **Tipp:** Logge danach auch **innerhalb** der verdächtigen Funktion.

### Schritt 2: Sensor-Pipeline (schwieriger)

```bash
python3 buggy_pipeline.py
```

Die Werte sind nur **knapp** falsch, mit bloßem Auge siehst du nichts. Logge die Liste **nach der Umrechnung** und vergleiche einen Wert von Hand mit der Tabelle oben in der Datei.

### Schritt 3: Lösung prüfen

Schreibe für beide Programme **einen Satz**: Welche Zeile ist falsch, und wie müsste sie lauten? Erst dann [`LOESUNG.md`](./beispiel/02-fehlersuche/LOESUNG.md) öffnen.

> Code lesen zeigt dir, was du **glaubst**, dass er tut. Logging zeigt dir, was er **wirklich** tut.

---

## Aufgabe 4: Container-Logs mit Docker

**Ziel:** Du liest, folgst, filterst und begrenzt Container-Logs wie ein Operator. Das ist die Brücke vom App-Logging zum Betrieb.

### Schritt 1: Stack starten

```bash
cd ../03-docker-logging
docker compose up -d
docker compose ps          # 'web' und 'worker' sollten laufen
```

Schau in `app.py`: Die App schreibt **keine Datei**, sie loggt nur auf die Konsole. Docker übernimmt den Rest.

### Schritt 2: Logs lesen

```bash
docker compose logs                  # alle Logs aller Dienste
docker compose logs -f               # live folgen (wie tail -f), Strg+C beendet nur das Folgen
docker compose logs -f web           # nur ein Dienst
docker compose logs --tail 20 -f     # nur die letzten 20 Zeilen, dann folgen
docker compose logs --since 2m web   # nur die letzten 2 Minuten
docker compose logs -t web           # mit Zeitstempel von Docker
```

**Aufgaben:**

1. Folge 30 Sekunden den kombinierten Logs. Finde `WARNING`- und `ERROR`-Zeilen.
2. Zeige nur die Logs von `worker`. Wie oft schlägt ein Job ungefähr fehl?
3. Zeige mit `--since` und `--tail` nur die neuesten Einträge.

### Schritt 3: Nach Problemen filtern („manuelles Monitoring“)

```bash
docker compose logs | grep -i error
docker compose logs -f web | grep -i "500\|error"
docker compose logs worker | grep -c FEHLGESCHLAGEN     # Anzahl zählen
```

> Das funktioniert für einen Rechner. Bei 50 Containern auf 10 Servern nicht mehr. Deshalb kommt in Aufgabe 5 echtes Monitoring mit Metriken.

### Schritt 4: Log-Rotation prüfen

Sieh dir den `logging:`-Block in [`docker-compose.yml`](./beispiel/03-docker-logging/docker-compose.yml) an:

```yaml
logging:
  driver: json-file
  options:
    max-size: "1m"     # nach 1 MB wird eine neue Datei begonnen
    max-file: "3"      # höchstens 3 Dateien (3 MB), danach wird die älteste gelöscht
```

Prüfe die wirksame Konfiguration:

```bash
docker inspect -f '{{json .HostConfig.LogConfig}}' $(docker compose ps -q web)
```

> Auf einem Linux-Server liegen die Rohdaten unter `/var/lib/docker/containers/<id>/<id>-json.log`. Bei Docker Desktop liegen sie in der Docker-VM, dafür gibt es ja `docker logs`.

### Schritt 5: Aufräumen

```bash
docker compose down
```

---

## Aufgabe 5: Metriken und Dashboards mit Prometheus & Grafana

**Ziel:** Du startest einen echten Monitoring-Stack und baust ein Live-Dashboard.

```
  ┌─────────┐   scrape /metrics    ┌────────────┐   Abfragen   ┌─────────┐
  │   app   │◀───── alle 5 s ──────│ Prometheus │◀─────────────│ Grafana │
  │  :8000  │                      │   :9090    │              │  :3000  │
  └─────────┘                      └────────────┘              └─────────┘
```

Die Beispiel-App ([`app/app.py`](./beispiel/04-metriken-dashboards/app/app.py)) bedient keinen echten Traffic, sondern simuliert Requests und pflegt je einen **Counter**, **Gauge** und **Histogram**.

### Schritt 1: Stack starten

```bash
cd ../04-metriken-dashboards
docker compose up -d --build     # --build, weil die App ein Dockerfile hat
docker compose ps                # app, prometheus, grafana laufen
```

### Schritt 2: Rohmetriken ansehen

```bash
curl -s http://localhost:8000/metrics | grep ^app_
```

Finde:

- `app_requests_total{status="ok"}` und `{status="error"}` → **Counter**
- `app_sensor_temperature_celsius` → **Gauge**
- `app_request_latency_seconds_bucket{le="..."}` → **Histogram**-Buckets

Führe den Befehl mehrmals aus. Welche Werte steigen nur, welche schwanken?

### Schritt 3: Prometheus prüfen

Öffne **http://localhost:9090** → **Status → Targets**. `sample-app` sollte **UP** (grün) sein.

Gib im Tab **Query** ein und schalte auf **Graph**:

```
app_sensor_temperature_celsius
```

Probiere danach `app_requests_total` und `rate(app_requests_total[1m])`. Was ist der Unterschied?

### Schritt 4: Dashboard in Grafana bauen

Öffne **http://localhost:3000** (du bist automatisch als Admin angemeldet, die Datenquelle Prometheus ist schon eingerichtet).

1. **Dashboards → New → New dashboard → Add visualization** (bzw. **+ Add → Panel**).
2. Datenquelle **Prometheus** wählen. Im Abfrage-Editor rechts von **Builder** auf **Code** umschalten.
3. Abfrage einfügen, **Run queries** klicken, Titel vergeben (**Panel options → Title**).
4. Lege so **vier Panels** an:

| Panel | Abfrage |
| --- | --- |
| Requests pro Sekunde | `rate(app_requests_total[1m])` |
| Fehler pro Sekunde | `rate(app_requests_total{status="error"}[1m])` |
| Sensor-Temperatur | `app_sensor_temperature_celsius` |
| Antwortzeit p95 | `histogram_quantile(0.95, rate(app_request_latency_seconds_bucket[1m]))` |

5. Zeitbereich oben rechts auf **Last 15 minutes**, Auto-Refresh auf **5s**, dann **Save**.

**Zusatz:** Baue ein Panel „Fehlerquote in %“:

```
100 * sum(rate(app_requests_total{status="error"}[1m])) / sum(rate(app_requests_total[1m]))
```

Die App wirft ca. 10 % Fehler. Passt das zu deinem Graphen?

---

## Aufgabe 6: Ausfall erkennen und alarmieren

**Ziel:** Du siehst, wie Monitoring einen Ausfall bemerkt, und lässt Grafana dich alarmieren.

### Schritt 1: Ausfall simulieren

```bash
docker compose stop app      # App liefert keine Metriken mehr
```

- Prometheus → **Status → Targets**: `sample-app` wird **DOWN** (rot).
- Abfrage `up{job="sample-app"}` springt von `1` auf `0`.
- In Grafana reißen die Graphen ab.

```bash
docker compose start app     # Erholung: Graphen laufen weiter
```

Das ist der Kernkreislauf: **Etwas ändert sich → die Metrik bewegt sich → du siehst es (und in Produktion feuert ein Alarm).**

### Schritt 2: Alarmregel anlegen

1. Grafana → **Alerting → Alert rules → New alert rule**, Name `App down`.
2. Abfrage (Code-Modus): `up{job="sample-app"}`
3. Bedingung: **WHEN last() OF A IS BELOW 1**.
4. Ordner anlegen (z. B. `kurs`), Evaluation Group mit Intervall **10s**, **Pending period 0s** (sofort auslösen; in Produktion wartet man 1–5 Minuten gegen Flapping).
5. Contact point **grafana-default-email**, **Save rule and exit**.
6. `docker compose stop app` und unter **Alerting → Alert rules** beobachten: **Normal → Pending → Firing**. Danach `docker compose start app` → **Normal**.

### Schritt 3 (optional): E-Mail bekommen

Damit die lokale Grafana Mails verschicken kann, braucht sie ein Mailkonto:

```bash
cp .env.example .env            # eigene Adresse + App-Passwort eintragen
docker compose up -d grafana    # Grafana mit den neuen Einstellungen neu starten
```

Dann unter **Alerting → Contact points → grafana-default-email** deine Adresse eintragen, **Test** klicken, speichern und den Ausfall wiederholen.

> ⚠️ `.env` enthält ein echtes Passwort und wird über `beispiel/.gitignore` vom Commit ausgeschlossen. Prüfe mit `git status`, dass sie nicht auftaucht!

> **Einfacher geht es in der Zusatzaufgabe:** Grafana Cloud verschickt E-Mails ohne eigenes SMTP-Konto.

### Schritt 4: Aufräumen

```bash
docker compose down
```

---

## Zusatzaufgabe: Monitoring mit Grafana Cloud

**Ziel:** Zum Abschluss verbindest du deinen Stack mit einem **kostenlosen Grafana-Cloud-Account**. Deine Prometheus-Instanz sammelt weiter lokal, schickt die Messwerte aber zusätzlich verschlüsselt in die Cloud. Dashboards und Alarme laufen dort, auch wenn dein Laptop zugeklappt ist (dann alarmiert die Cloud, dass keine Daten mehr kommen).

So sieht Monitoring in vielen Firmen aus: Agenten im eigenen Netz sammeln, ein **gehosteter Dienst** speichert, visualisiert und alarmiert. Niemand muss die Monitoring-Server selbst betreiben (und überwachen).

```
   Dein Laptop (Docker)                                 Grafana Cloud (kostenlos)
  ┌─────────────────────────────────────┐             ┌──────────────────────────────────┐
  │ ┌─────┐  scrape  ┌────────────┐     │ remote_write│  Metrik-Speicher (Mimir)         │
  │ │ app │◀─────────│ Prometheus │─────┼────HTTPS───▶│        │                         │
  │ └─────┘          └────────────┘     │  + Token    │  Grafana: Dashboards, Alerting ──┼──▶ E-Mail
  └─────────────────────────────────────┘             └──────────────────────────────────┘
```

> **Free-Tier:** Grafana Cloud hat einen dauerhaft kostenlosen Tarif ohne Kreditkarte, u. a. mit einigen tausend aktiven Metrik-Serien, Logs, Alerting und Synthetic Monitoring. Unsere App erzeugt nur rund 20 Serien. Die genauen Grenzen findest du unter grafana.com/pricing (sie können sich ändern).

### Schritt 1: Account und Stack anlegen

1. Auf **https://grafana.com** → **Create free account** (E-Mail, Google oder GitHub).
2. Einen **Stack-Namen** wählen, z. B. `vorname-kurs` → deine Grafana läuft dann unter `https://vorname-kurs.grafana.net`.
3. Als Region eine **EU-Region** wählen (Datenschutz!).

### Schritt 2: Zugangsdaten für Prometheus besorgen

Du brauchst **drei Werte**: die Remote-Write-URL, eine Instance-ID (Benutzername) und einen Token.

1. Öffne das **Grafana Cloud Portal** (https://grafana.com → **My Account**) und wähle deinen Stack.
2. Auf der Kachel **Prometheus** → **Details** (je nach Oberfläche auch **Send Metrics**).
3. Notiere:
   - **Remote Write Endpoint**, z. B. `https://prometheus-prod-24-prod-eu-west-2.grafana.net/api/prom/push`
   - **Username / Instance ID**, eine Zahl, z. B. `1234567`
4. Unter **Password / API Token** → **Generate now**: Name `kurs-laptop`, Scope **metrics:write**. Den Token (beginnt mit `glc_`) **sofort kopieren**, er wird nur einmal angezeigt.

> **Alternative Oberfläche:** In deiner Grafana (`…grafana.net`) unter **Connections → Add new connection → Hosted Prometheus metrics** findest du dieselben Werte und kannst einen Token erzeugen.

> 🔐 **Der Token ist ein Passwort.** Er gehört nie in Git, nie in einen Screenshot, nie in einen Chat. Wer ihn hat, kann Daten in deinen Account schreiben. Bei Verdacht: im Portal unter **Access Policies** löschen und neu erzeugen.

### Schritt 3: Prometheus konfigurieren

```bash
cd ../05-grafana-cloud
mkdir -p secrets
cp secrets-beispiel/grafana-cloud-token secrets/grafana-cloud-token
```

1. `secrets/grafana-cloud-token` öffnen und den Platzhalter durch **deinen Token** ersetzen (nur der Token, eine Zeile).
2. [`prometheus/prometheus.yml`](./beispiel/05-grafana-cloud/prometheus/prometheus.yml) öffnen und `<REMOTE-WRITE-URL>` sowie `<INSTANCE-ID>` ersetzen:

```yaml
remote_write:
  - url: "https://prometheus-prod-24-prod-eu-west-2.grafana.net/api/prom/push"
    basic_auth:
      username: "1234567"
      password_file: /etc/prometheus/secrets/grafana-cloud-token
```

3. Kontrolle: Der Ordner `secrets/` steht in `beispiel/.gitignore`. Prüfe mit `git status`, dass er **nicht** als neue Datei auftaucht.

> **Warum `password_file` statt `password`?** So steht das Geheimnis nicht in der Konfiguration, die du committest. Es wird als Datei in den Container gemountet. Dasselbe Prinzip wie Secrets in Kubernetes, GitHub Actions oder AWS Secrets Manager.

### Schritt 4: Starten und prüfen

```bash
docker compose up -d --build
docker compose logs prometheus | grep -i "remote\|error"
```

- Lokal unter **http://localhost:9090 → Status → Targets** ist `sample-app` **UP**.
- In den Prometheus-Logs dürfen **keine** Meldungen wie `401 Unauthorized` oder `403` auftauchen (sonst stimmen Instance-ID oder Token nicht).

### Schritt 5: Daten in der Cloud finden

1. Öffne deine Grafana unter `https://<stack>.grafana.net`.
2. **Explore** → Datenquelle **grafanacloud-<stack>-prom** wählen.
3. Abfrage (Code-Modus): `app_requests_total` → **Run query**.

Nach 1–2 Minuten siehst du deine Daten. Achte auf das Label `umgebung="kurs-laptop"`, das Prometheus über `external_labels` an jede Serie hängt. Damit kann man später Daten aus vielen Standorten auseinanderhalten.

### Schritt 6: Dashboard importieren

1. **Dashboards → New → Import**.
2. Inhalt von [`dashboard.json`](./beispiel/05-grafana-cloud/dashboard.json) hochladen oder einfügen.
3. Als Datenquelle **grafanacloud-<stack>-prom** wählen → **Import**.

Du bekommst ein fertiges Dashboard mit **UP/DOWN-Anzeige, Request-Rate, Fehlerquote, p95-Antwortzeit und Temperatur**. Ergänze selbst ein weiteres Panel (z. B. die Anzahl Fehler der letzten Stunde: `increase(app_requests_total{status="error"}[1h])`).

### Schritt 7: Alarm per E-Mail einrichten

In Grafana Cloud ist der Mailversand bereits eingebaut. Kein SMTP-Konto nötig.

1. **Alerting → Contact points** → einen Contact Point vom Typ **Email** mit deiner Adresse anlegen (oder den vorhandenen bearbeiten), **Test** → Mail kommt an?
2. **Alerting → Alert rules → New alert rule**:
   - Name: `Beispiel-App nicht erreichbar`
   - Abfrage: `up{job="sample-app"}`, Bedingung **IS BELOW 1**
   - Evaluation alle **1m**, Pending period **2m**
   - Bei **Configure no data and error handling**: *Alert state if no data* → **Alerting**. Wichtig! Ist der ganze Laptop aus, kommen gar keine Daten mehr an. Auch das soll ein Alarm sein.
   - Contact point: deine E-Mail
3. Weiteren Alarm anlegen: **Fehlerquote > 15 %** für 5 Minuten (Abfrage aus dem Dashboard-Panel „Fehlerquote in %“).

### Schritt 8: Testen

```bash
docker compose stop app
```

Nach wenigen Minuten: Alarm **Pending → Firing**, die E-Mail kommt. Danach:

```bash
docker compose start app
```

Es folgt eine **Resolved**-Mail. Probiere auch `docker compose down`, also den kompletten Ausfall inklusive Prometheus. Welche Regel greift jetzt, und warum war die *No data*-Einstellung wichtig?

### Bonus A: Eine echte Website von außen überwachen (Synthetic Monitoring)

Bisher hat dein Prometheus von **innen** gemessen. Grafana Cloud kann auch von **außen** prüfen, ob eine Website für Nutzer erreichbar ist, und zwar von Messpunkten auf der ganzen Welt.

1. In deiner Grafana: **Testing & synthetics → Synthetics → Add new check → HTTP**.
2. Ziel-URL: z. B. deine **S3-Website** oder die App aus dem **Abschlussprojekt** (Kapitel 10), ersatzweise eine öffentliche Seite.
3. 2–3 Probe-Standorte (z. B. Frankfurt, London, Virginia), Intervall **5 min** (spart Free-Tier-Kontingent).
4. Speichern und das automatisch erzeugte Dashboard ansehen: Verfügbarkeit, Antwortzeit pro Standort, SSL-Ablaufdatum.

> Das entspricht dem Unterschied zwischen **White-Box-Monitoring** (die App meldet selbst Messwerte) und **Black-Box-Monitoring** (wir prüfen von außen wie ein Kunde). In der Praxis braucht man beides.

### Bonus B: Ausblick: Logs in die Cloud

Auch Logs lassen sich zentral in Grafana Cloud (**Loki**) sammeln. Dafür nutzt man den Agenten **Grafana Alloy**, der Container-Logs liest und verschickt. Unter **Connections → Add new connection → Docker** führt dich ein Assistent durch die Einrichtung. Dann kannst du in **Explore** Logs und Metriken nebeneinander sehen und z. B. zu einem Fehler-Peak im Graphen direkt die passenden `ERROR`-Logzeilen finden.

### Schritt 9: Aufräumen

```bash
docker compose down
```

Den **Token** kannst du im Grafana Cloud Portal unter **Access Policies** löschen, wenn du ihn nicht mehr brauchst. Den Alarm deaktivierst du unter **Alerting → Alert rules → Pause**, sonst bekommst du Mails, weil keine Daten mehr kommen.

---

## Befehlsübersicht

### Python logging

| Code | Bedeutung |
| --- | --- |
| `logging.basicConfig(level=logging.INFO)` | Schnellkonfiguration, Level festlegen |
| `logger = logging.getLogger("shop")` | benannten Logger holen |
| `logger.debug/info/warning/error/critical("…")` | Logzeile mit Level schreiben |
| `logger.exception("…")` | wie `error`, plus Stacktrace (nur im `except`-Block) |
| `logging.StreamHandler()` / `logging.FileHandler("app.log")` | Ziel Konsole / Datei |
| `handler.setLevel(...)`, `handler.setFormatter(...)` | Level und Format pro Ziel |

### Docker-Logs

| Befehl | Bedeutung |
| --- | --- |
| `docker compose logs` | alle Logs |
| `docker compose logs -f <dienst>` | live folgen, ein Dienst |
| `docker compose logs --tail 20` | letzte 20 Zeilen |
| `docker compose logs --since 5m` | Logs der letzten 5 Minuten |
| `docker compose logs -t` | mit Zeitstempel |
| `docker compose logs \| grep -i error` | nach Fehlern filtern |

### PromQL

| Abfrage | Bedeutung |
| --- | --- |
| `up` | Ziel erreichbar (1) oder nicht (0) |
| `metrik{label="wert"}` | nach Label filtern |
| `rate(counter[1m])` | Zuwachs pro Sekunde |
| `increase(counter[1h])` | Zuwachs im Zeitraum |
| `sum by (label) (…)` | zusammenfassen, nach Label gruppiert |
| `histogram_quantile(0.95, rate(…_bucket[1m]))` | 95. Perzentil |

### Adressen

| Dienst | URL |
| --- | --- |
| Beispiel-App (Metriken) | http://localhost:8000/metrics |
| Prometheus | http://localhost:9090 |
| Grafana (lokal) | http://localhost:3000 |
| Grafana Cloud | https://&lt;stack&gt;.grafana.net |

---

## Aufräumen

```bash
cd 13-logging-monitoring/beispiel
for d in 03-docker-logging 04-metriken-dashboards 05-grafana-cloud; do (cd $d && docker compose down); done
rm -f 01-logging-grundlagen/app.log
```

---

## Fehlerbehebung

| Problem | Ursache / Lösung |
| --- | --- |
| `python3: command not found` (Windows) | `python` statt `python3` verwenden, oder Skript im Container ausführen (siehe [Voraussetzungen](#voraussetzungen)) |
| `Cannot connect to the Docker daemon` | Docker Desktop starten |
| Logs erscheinen im Container verzögert | Python puffert die Ausgabe → `python -u` verwenden (ist in den Compose-Dateien schon gesetzt) |
| `port is already allocated` (8000/9090/3000) | Ein anderer Stack läuft noch → im jeweiligen Ordner `docker compose down` bzw. `docker ps` prüfen |
| Target in Prometheus **DOWN** | Service-Name in `prometheus.yml` (`app:8000`) muss zum Compose-Service `app` passen; `docker compose ps` prüfen |
| Grafana zeigt „No data“ | 30 s warten, Zeitbereich *Last 15 minutes*, Datenquelle **Prometheus** gewählt? |
| Grafana-Testmail kommt nicht (lokal) | `.env` prüfen, App-Passwort statt normalem Passwort, Spam-Ordner, Grafana nach Änderung neu starten |
| Prometheus startet nicht (Zusatzaufgabe) | Platzhalter `<REMOTE-WRITE-URL>`/`<INSTANCE-ID>` nicht ersetzt, oder Datei `secrets/grafana-cloud-token` fehlt → `docker compose logs prometheus` |
| `401 Unauthorized` / `403` in den Prometheus-Logs | Instance-ID falsch oder Token ohne Scope `metrics:write` → neuen Token erzeugen |
| Keine Daten in Grafana Cloud | richtige Datenquelle `grafanacloud-…-prom` gewählt? 2 Minuten warten; Zeitbereich prüfen |

---

## Kontrollfragen

1. Erkläre den Unterschied zwischen Logging und Monitoring mit je einem Beispiel.
2. Nenne die drei Säulen der Observability und welche Frage jede beantwortet.
3. Nenne die fünf Log-Level in der richtigen Reihenfolge. Das Level steht auf `WARNING`: Erscheint `logger.info(...)`?
4. Was ist ein Handler? Nenne zwei mögliche Ziele für Logs.
5. Nenne drei Dinge, die **nicht** in ein Log gehören, und begründe.
6. Warum schreibt eine App im Container keine eigenen Logdateien? Wohin loggt sie stattdessen?
7. Was passiert ohne Log-Rotation, und wie konfigurierst du sie in Docker Compose?
8. Ordne zu: Anzahl verschickter Bestellungen, aktuelle CPU-Last, Verteilung der Antwortzeiten → Counter, Gauge oder Histogram?
9. Warum ist `rate(app_requests_total[1m])` aussagekräftiger als `app_requests_total`?
10. Was bedeutet „Pull-Prinzip“ bei Prometheus, und welchen Vorteil hat es beim Erkennen von Ausfällen?
11. Was ist eine Pending-Zeit bei Alarmen, und welches Problem verhindert sie?
12. Nenne die vier Golden Signals.
13. Erkläre SLI, SLO und SLA am Beispiel eines Webshops.
14. Warum wird der Grafana-Cloud-Token per `password_file` übergeben und nicht direkt in die `prometheus.yml` geschrieben?
15. Was ist der Unterschied zwischen White-Box- und Black-Box-Monitoring? Welche Aufgabe in diesem Kapitel ist welche?
16. Dein ganzer Server fällt aus. Warum bemerkt ein Alarm auf `up == 0` das unter Umständen **nicht**, und was hilft?
