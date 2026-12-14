# 11 · Testkonzept, Testarten & Abnahme

> **Vorkommen in den Klausuren:**
> LogiCenter 3a (5 P. Bestandteile eines Testkonzepts) · CampusTech 3b (6 P. drei Testarten vor Inbetriebnahme) · IHK Informationssicherheit 1. SA Aufg. 5 (**21 P. sieben Funktionstests mit Ziel, Inhalt, erwartetem Ergebnis**) · Titanova 2. SA Aufg. 2b (Tests im Roll-out) · StreamHub (Sicherheitsnachweis vor Inbetriebnahme)
> **Curriculumbezug:** 3.5.1–3.5.2 Testszenarien, Simulationsumgebungen · 3.6.1–3.6.2 Durchführung und Auswertung von Tests · 3.8.1 Übergabe

---

## 1. Bestandteile eines Testkonzepts (AFB I, 5 P.)

**Diese sieben decken jede Frage nach „Bestandteilen eines Testkonzepts“ ab:**

| # | Bestandteil | Inhalt |
|---|-------------|--------|
| 1 | **Testziele und Testumfang** | Was wird geprüft, was ausdrücklich nicht (Scope/Out-of-Scope) |
| 2 | **Testfälle und Testdaten** | Vorbedingung, Eingabe, erwartetes Ergebnis; realistische, **datenschutzkonforme** Testdaten |
| 3 | **Testumgebung / Simulationsumgebung** | möglichst produktionsnah, ohne Rückwirkung auf den Produktivbetrieb |
| 4 | **Testarten** | Funktions-, Integrations-, Last-, Sicherheitstest, Abnahmetest |
| 5 | **Abnahmekriterien** | messbare Kriterien für „bestanden“ (z. B. keine kritischen Fehler, Antwortzeit < x s) |
| 6 | **Testprotokoll und Auswertung** | Nachweis der Durchführung, Fehlerklassifizierung, Nachtests |
| 7 | **Verantwortlichkeiten** | wer testet, wer bewertet, wer gibt frei |
| *(8)* | **Zeitplan und Ressourcen** | Testphasen im Projektplan, benötigte Umgebungen und Personen |

---

## 2. Testarten – die Teststufen

```mermaid
flowchart TD
    U["Komponenten-/Unittest<br/>einzelne Bausteine"] --> I["Integrationstest<br/>Zusammenspiel der Systeme"]
    I --> S["Systemtest<br/>Gesamtsystem gegen Anforderungen"]
    S --> A["Abnahmetest / UAT<br/>Fachbereich bestätigt"]
    S -.-> NF["Nichtfunktionale Tests<br/>Last · Performance · Sicherheit · Ausfall"]
```

| Testart | Ziel | Typische Frage |
|---------|------|----------------|
| **Funktionstest** | Jedes Gewerk/System wird **für sich** auf korrekte Funktion geprüft | „Schaltet der Aktor bei Sollwertänderung?“ |
| **Integrationstest** | Das **Zusammenspiel** der vernetzten Systeme wird unter realistischen Bedingungen getestet | „Erreicht der Messwert des Sensors die Leitplattform korrekt und mit richtiger Einheit?“ |
| **Systemtest** | Gesamtsystem gegen die Anforderungsspezifikation | „Erfüllt die Lösung die vereinbarten Anforderungen?“ |
| **Last-/Performancetest** | Verhalten unter erwarteter und maximaler Last | „Hält die Plattform 50.000 gleichzeitige Streams?“ |
| **Dauertest / Stresstest** | Stabilität über Zeit bzw. jenseits der Grenzen | „Läuft die Steuerung 72 h ohne Speicherleck?“ |
| **Sicherheits-/Penetrationstest** | gezielte Prüfung auf Schwachstellen **vor der Inbetriebnahme** | „Sind Management-Interfaces erreichbar? Greifen die Firewall-Regeln?“ |
| **Failover-/Recovery-Test** | Wirksamkeit der Redundanz und Wiederherstellung | „Übernimmt der zweite Knoten innerhalb der RTO?“ |
| **Regressionstest** | Bestehendes funktioniert nach Änderungen weiterhin | „Hat der Patch etwas anderes kaputt gemacht?“ |
| **Abnahmetest / UAT** | Erfüllung der **Abnahmekriterien** durch den Auftraggeber | „Bestätigt der Fachbereich die Funktionsfähigkeit?“ |

### Fertige Antwort: drei Testarten vor der Inbetriebnahme (6 P.)
1. **Funktionstest der einzelnen Gewerke** – Jedes System (HLK, Zutritt, Beleuchtung, Aufzüge) wird für sich auf korrekte Funktion geprüft, bevor es in den Verbund geht.
2. **Integrationstest des Zusammenwirkens** – Das Zusammenspiel der vernetzten Gewerke wird unter realistischen Bedingungen getestet, insbesondere die Datenpunkt-Zuordnung über die Gateways.
3. **Sicherheits-/Penetrationstest** – Gezielte Prüfung auf Schwachstellen vor der Inbetriebnahme, damit die vergrößerte Angriffsfläche nachweislich abgesichert ist.
4. *(Reserve)* **Last-/Dauertest und Abnahmetest** – Nachweis der Stabilität unter Volllast und der Erfüllung der vereinbarten Abnahmekriterien.

---

## 3. Funktionstests der Infrastruktur (21-Punkte-Aufgabe)

**Antwortmuster je Test: Ziel · Inhalte · erwartetes Ergebnis.**

| Test | **Ziel** | **Inhalte** | **Erwartetes Ergebnis** |
|------|----------|-------------|--------------------------|
| **Netzwerk-Konnektivitätstest (L2/L3)** | Sicherstellen, dass der neue Standort korrekt an das Unternehmensnetz angebunden ist | Ping-Tests zu zentralen Systemen, Routing-Überprüfung (Traceroute), VLAN-Zuweisungen und Segmentierung, MTU-Tests (z. B. für VPN/MPLS) | Standort logisch erreichbar, keine Paketverluste, korrekte Segmentierung |
| **VPN-/WAN-Tunnel-Test** | Gesicherte Standortkopplung nachweisen | Tunnelaufbau, Verschlüsselungsparameter, Durchsatz, Failover auf Backup-Leitung | Tunnel stabil, Verschlüsselung wie spezifiziert, Failover innerhalb der Vorgabe |
| **Authentifizierungs- und Berechtigungstest (AD/LDAP/RADIUS)** | Anmeldung und Rechtevergabe funktionieren | Verzeichnisanbindung, Gruppenrechte, 802.1X-Portauthentifizierung, Fehlversuche | Anmeldung nur mit korrekten Rechten, Fehlversuche protokolliert und begrenzt |
| **DHCP- und DNS-Funktionsprüfung** | Adressvergabe und Namensauflösung sicherstellen | Lease-Vergabe, Reservations, Forward- und Reverse-Auflösung, Redundanz | Geräte erhalten korrekte Adressen und sind per Name erreichbar |
| **Firewall- und Segmentierungsprüfung** | Wirksamkeit des Regelwerks belegen | erlaubte Verbindungen prüfen, **verbotene ausdrücklich testen**, Logging kontrollieren | erlaubte Ports offen, alle übrigen geblockt und protokolliert |
| **Applikations- und Service-Tests** | Fachanwendungen sind nutzbar | Zugriff auf ERP/DMS/Leitsystem, Schnittstellen, Druck- und Scanwege | Dienste funktional, Antwortzeiten innerhalb des SLA |
| **Security- und Compliance-Tests** | Sicherheitsniveau nachweisen | Schwachstellenscan, Penetrationstest, Härtungs- und Patchstand-Prüfung | keine kritischen Findings, Abweichungen dokumentiert und mit Maßnahmenplan versehen |
| **Backup- und Recovery-Test** | Wiederherstellbarkeit belegen | Restore einer Referenzsicherung in eine Testumgebung, Integritätsprüfung | RTO/RPO eingehalten, Daten vollständig und konsistent |
| **Stresstest** | Kapazitätsgrenzen ermitteln | Lastspitzen simulieren, Grenzwerte messen | keine Paketverluste, Latenz und Fehlerrate stabil |
| **Chaos-Testing** | Resilienz unter Ausfall prüfen | gezieltes Abschalten von Komponenten im laufenden Betrieb | System fängt Ausfall automatisch ab, Monitoring alarmiert korrekt |

---

## 4. Testumgebung und Testdaten

| Anforderung | Warum |
|-------------|-------|
| **Produktionsnah** (Hardware, Versionen, Datenmenge) | Nur so sind Ergebnisse übertragbar |
| **Rückwirkungsfrei** | Ein Test darf niemals in die Produktion schreiben – besonders kritisch bei OT: **eine Simulationsumgebung ersetzt Tests an der laufenden Anlage** |
| **Datenschutzkonform** | Echte personenbezogene Daten nur **anonymisiert oder pseudonymisiert** (DSGVO, Art. 5 Datenminimierung); besser synthetische Testdaten |
| **Reproduzierbar** | Definierter Ausgangszustand, Rücksetzen per Snapshot/IaC |
| **Versioniert** | Testfälle und -daten mit der Softwareversion verknüpft |

**Umgebungskette:** Entwicklung → Test → **Abnahme/Staging** → Produktion.

---

## 5. Abnahme und Freigabe

| Schritt | Inhalt |
|---------|--------|
| **Abnahmekriterien** | vorab vereinbart, messbar, im Vertrag/Lastenheft verankert |
| **Abnahmetest (UAT)** | Fachbereich prüft gegen die Kriterien |
| **Fehlerklassifizierung** | kritisch (Abnahme blockiert) / wesentlich / unwesentlich (Restpunkteliste) |
| **Abnahmeprotokoll** | Ergebnis, Restpunkte, Termine, Unterschriften |
| **Freigabe (Go-Live-Entscheidung)** | dokumentierte Zustimmung, ggf. durch das Incident-Response- bzw. Projektteam |
| **Übergabe in den Betrieb** | Betriebsdokumentation, Schulung, definierte Supportwege, Hypercare |

> ⚠️ **Rechtsfolge:** Mit der Abnahme gehen in der Regel **Gefahr und Vergütungsfälligkeit** über, **Gewährleistungsfristen beginnen** und die **Beweislast für Mängel** kann sich zulasten des Auftraggebers verschieben. → Deshalb **vor** der Abnahme vollständige Tests und lückenlose Dokumentation. Details in Handout 12.

---

## 6. Qualitätssicherung im Projekt (flankierend)

- **Vier-Augen-Prinzip** bei kritischen Konfigurationsänderungen
- **Konfigurations- und Versionsmanagement** (Git, CMDB) – jede Änderung nachvollziehbar
- **Reviews** von Konzepten, Netzplänen und Firewall-Regelwerken
- **Automatisierte Tests in der CI/CD-Kette** inkl. Image- und Schwachstellenscans
- **Kennzahlen**: Fehlerdichte, Testabdeckung, Anzahl offener kritischer Findings, Fehler nach Go-Live

---

## 7. Selbsttest

1. Nenne fünf Bestandteile eines Testkonzepts.
2. Worin unterscheiden sich Funktions- und Integrationstest?
3. Beschreibe für den Test „Firewall- und Segmentierungsprüfung“ Ziel, Inhalte und erwartetes Ergebnis.
4. Warum dürfen keine echten personenbezogenen Daten in der Testumgebung verwendet werden – und was ist die Alternative?
5. Welche Rechtsfolgen hat die Abnahme, und was folgt daraus für das Testvorgehen?

<details>
<summary>Lösungen</summary>

1. Testziele und Testumfang · Testfälle und Testdaten · Testumgebung/Simulationsumgebung · Testarten · Abnahmekriterien · Testprotokoll und Auswertung · Verantwortlichkeiten.
2. Der **Funktionstest** prüft ein System **isoliert** gegen seine Spezifikation. Der **Integrationstest** prüft das **Zusammenwirken mehrerer Systeme** über ihre Schnittstellen unter realistischen Bedingungen – dort zeigen sich Fehler in Datenformaten, Einheiten, Zeitverhalten und Protokollübersetzung.
3. **Ziel:** Nachweis, dass das Firewall-Regelwerk und die Segmentierung wie spezifiziert wirken. **Inhalte:** erlaubte Verbindungen prüfen, **verbotene Verbindungen ausdrücklich testen**, Logging und Alarmierung kontrollieren, Regeln gegen die Dokumentation abgleichen. **Erwartetes Ergebnis:** erlaubte Ports erreichbar, alle übrigen Verbindungen geblockt und protokolliert, keine unbeabsichtigten Pfade zwischen den Zonen.
4. Weil die Verarbeitung personenbezogener Daten zu Testzwecken ohne Rechtsgrundlage gegen die DSGVO (Zweckbindung, Datenminimierung) verstößt und Testumgebungen typischerweise schwächer geschützt sind. Alternative: **anonymisierte oder pseudonymisierte** Daten bzw. **synthetische Testdaten**, die die Struktur und Datenmenge realistisch abbilden.
5. Mit der Abnahme gehen Gefahr und Vergütungsfälligkeit über, die Gewährleistungsfristen beginnen, und die Beweislast für Mängel verschiebt sich zulasten des Auftraggebers. Daraus folgt: vollständige, protokollierte Tests und lückenlose Dokumentation **vor** der Abnahme, klar vereinbarte Abnahmekriterien und eine Restpunkteliste mit Terminen im Abnahmeprotokoll.

</details>
