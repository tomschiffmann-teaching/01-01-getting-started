# 06 · Ausfallsicherheit, Redundanz & Monitoring

> **Vorkommen in den Klausuren:**
> PTN 2a (4 P. Ausfallrisiken) + 2b (6 P. Redundanz) · LogiCenter 2a (4 P. Kennzahlen) · CampusTech 2a (10 P. fünf Maßnahmen) · MobilPlus 2a (10 P.) · MediVernetz 3a/3b · StreamHub 2a (4 P. Kennzahlen) + 3a
> **Curriculumbezug:** 2.1.1–2.1.3 Ausfallrisiken/BIA, Konzepte gegen Ausfall, redundante Infrastrukturen · 2.4.1/2.4.3 Monitoring, Fehleranalyse und -behebung

---

## 1. Ausfallrisiken – die sechs Standardantworten

**Diese Liste passt auf jede Branche. Lerne sie als Block.**

| Risiko | Beispielkonkretisierung |
|--------|-------------------------|
| **Hardwareausfall** von Server oder Speichersystem | Controller-Defekt im SAN, Netzteilausfall |
| **Netzwerkausfall** (Switch, Leitung, aktive Komponente) | Uplink-Bruch, Switch-Reboot, STP-Rekonvergenz |
| **Stromausfall / Ausfall der Energieversorgung** | Netzausfall, defekte USV |
| **Softwarefehler oder fehlerhaftes Update** | Regression nach Patch, inkompatible Firmware |
| **Cyberangriff (z. B. Ransomware)** | Verschlüsselung der Lager-/Patientendaten |
| **Menschlicher Fehler / Fehlbedienung** | falsche Firewall-Regel, versehentliches Löschen |
| *(fallabhängig)* **Ausfall einer Maschinensteuerung / eines Gateways** | Linie ohne Datenanbindung |
| *(fallabhängig)* Ausfall der Klimatisierung, Wasserschaden, Brand | Serverraum überhitzt |
| *(fallabhängig)* Ausfall eines externen Dienstleisters oder Providers | WAN-Anbindung, Cloud-Region |

---

## 2. Redundanz – die Maßnahmen

```mermaid
flowchart TD
    A[Redundanz auf allen Ebenen] --> B[Server: Failover-Cluster<br/>doppelte Netzteile]
    A --> C[Netz: redundante Pfade<br/>Ring/Mesh, LACP, 2 Uplinks]
    A --> D[Strom: USV + Netzersatzanlage<br/>2 Einspeisungen]
    A --> E[Daten: RAID + Replikation<br/>+ Backup 3-2-1]
    A --> F[Standort: Georedundanz<br/>2. RZ / 2. Cloud-Region]
    A --> G["Personal und Prozess:<br/>Rufbereitschaft, Runbooks"]
```

### Die drei Standardmaßnahmen (AFB II, 6 P.)
1. **Redundante Hardware / Cluster** – Failover-Cluster und doppelt ausgelegte Komponenten übernehmen bei Ausfall automatisch den Betrieb, sodass der Dienst ohne manuellen Eingriff weiterläuft.
2. **Redundante Netzwerkpfade und USV** – Alternative Leitungswege und eine unterbrechungsfreie Stromversorgung verhindern, dass ein Einzelfehler zum Totalausfall führt; die USV überbrückt bis zum Anlauf der Netzersatzanlage.
3. **Georedundante bzw. gespiegelte Speicher** – RAID und Replikation sichern die Datenverfügbarkeit; Backups nach der **3-2-1-Regel** schützen zusätzlich gegen logische Fehler und Ransomware.

### Fünf Maßnahmen, wenn zehn Punkte gefragt sind (CampusTech/MobilPlus 2a)
1. **Redundante Leittechnik / Failover-Cluster** – doppelt ausgelegte Leitserver übernehmen automatisch.
2. **USV und Notstromversorgung** – sichert den Betrieb bei Stromausfall.
3. **Redundante Netzwerkpfade / mehrere Anbindungen** – alternative Leitungswege, bei Fahrzeugen mehrere Mobilfunkanbindungen.
4. **Monitoring und Alarmierung** – kontinuierliche Überwachung erkennt Störungen frühzeitig, bevor sie zum Ausfall werden.
5. **Backup und getestete Wiederherstellung** – regelmäßige Sicherung von Konfiguration und Daten **mit Restore-Test**.
6. *(sehr stark bei OT/Gebäude)* **Autarke lokale Regelung** – Feldgeräte behalten ihre Grundfunktionen auch bei Ausfall der Zentrale.
7. *(bei Cloud/Streaming)* **Georedundanz und Autoscaling** – Verteilung auf mehrere Regionen, elastische Skalierung, CDN.

### Verfügbarkeitsklassen (Zahlenwissen für Erläuterungen)
| Verfügbarkeit | Ausfallzeit pro Jahr | typische Auslegung |
|---------------|----------------------|--------------------|
| 99 % | ~3,65 Tage | Einzelserver mit Backup |
| 99,9 % („drei Neunen“) | ~8,8 Stunden | Cluster, redundante Komponenten |
| 99,99 % | ~52 Minuten | Georedundanz, automatischer Failover |
| 99,999 % | ~5 Minuten | vollredundant, aktiv-aktiv, getestete Automatik |

**Begriffe:** **MTBF** (mittlere Betriebsdauer zwischen Ausfällen) · **MTTR** (mittlere Reparaturzeit) · **SPOF** (Single Point of Failure) · **Aktiv-Passiv** (Standby übernimmt) vs. **Aktiv-Aktiv** (beide tragen Last).

---

## 3. Business Impact Analyse (BIA) – die Grundlage

Bevor man redundant auslegt, muss man wissen, **was wie kritisch ist**.

```
Geschäftsprozess  →  benötigte IT-Ressourcen  →  max. tolerierbare Ausfallzeit (MTA)
                                              →  RTO / RPO ableiten
                                              →  Priorität für Wiederanlauf
```

| Prozess (Beispiel LogiCenter) | Kritikalität | MTA | Konsequenz |
|-------------------------------|--------------|-----|------------|
| Lagersteuerung / Ein- und Auslagerung | sehr hoch | < 15 min | Failover-Cluster, Notbetrieb definiert |
| Kommissionierroboter | hoch | < 1 h | Redundanz, manuelle Kommissionierung als Rückfall |
| Reporting / BI | mittel | 1 Tag | Restore aus Backup genügt |
| Testumgebung | niedrig | mehrere Tage | keine Redundanz nötig |

> **Prüfungsargument:** *Redundanz kostet Geld – sie wird dort investiert, wo die BIA einen hohen Schaden je Ausfallstunde ausweist. Das ist die wirtschaftliche Begründung einer AFB-III-Antwort.*

---

## 4. Monitoring – Kennzahlen und Betriebsdaten

### Die vier Standardkennzahlen (AFB I, 4 P.)
- **CPU-, RAM- und Speicherauslastung**
- **Netzwerklatenz und Durchsatz** (ergänzend: Paketverlust, Jitter)
- **Verfügbarkeit / Uptime der Systeme**
- **Fehler- und Alarmrate**
- *(Reserve)* **Hardwarezustand** (Temperatur, SMART-Werte, Lüfter, Netzteile)

### Plus: die fachliche Prozesskennzahl (bringt den Fallbezug-Punkt!)
| Fall | fachliche Kennzahl |
|------|--------------------|
| LogiCenter | **Durchsatz der Förderanlage / Pickrate**, Anzahl aktiver FTS |
| StreamHub | **Streamqualität, Bitrate, Pufferrate**, Requestrate, Fehlerquote (4xx/5xx) |
| MobilPlus | Anzahl erfolgreicher Ladevorgänge, Telematik-Datenaktualität, Fahrzeug-Onlinequote |
| CampusTech | Raumtemperatur/CO₂-Abweichungen, Zutrittsereignisse, Energieverbrauch |
| MediVernetz | Online-Quote der Medizingeräte, Antwortzeit des KIS |
| PTN | Maschinenlaufzeit/Stillstandszeiten (OEE), Anzahl Fehlerteile |

### Die vier goldenen Signale (moderne Ergänzung, macht Eindruck)
**Latency · Traffic · Errors · Saturation** – Antwortzeit, Last, Fehlerrate, Auslastungsgrad.

### Monitoring-Ebenen
```
Infrastruktur  →  CPU, RAM, Disk, Temperatur, SMART        (SNMP, Agenten)
Netzwerk       →  Latenz, Durchsatz, Paketverlust, Port-Status (SNMP, NetFlow)
Plattform      →  VM-/Container-Zustand, Pod-Restarts       (Orchestrator-Metriken)
Anwendung      →  Antwortzeiten, Fehlerraten, Warteschlangen (APM, Health-Endpunkte)
Fachprozess    →  Pickrate, Ladevorgänge, Bitrate           (Business-Monitoring)
Sicherheit     →  Anomalien, fehlgeschlagene Logins         (IDS, SIEM)
```

### Was gutes Monitoring ausmacht (für Erläuterungen)
- **Schwellwerte und Alarmierung** mit klaren Eskalationsstufen – *ein Ausfall muss sichtbar sein*.
- **Heartbeat** je Gerät: Ausbleiben = Alarm (bei MQTT über **Last Will**).
- **Zentrale Protokollierung** (Syslog/SIEM) mit **synchronisierter Zeit (NTP)** – sonst sind Logs nicht korrelierbar.
- **Dashboards** je Zielgruppe: Technik (Details) vs. Management (Ampel/SLA).
- **Alarmmüdigkeit vermeiden**: nur handlungsrelevante Alarme, Gruppierung, Wartungsfenster unterdrücken Meldungen.
- **Kapazitätstrends** – Monitoring liefert die Datenbasis für Kapazitätsplanung und Wirtschaftlichkeit.

---

## 5. Fehleranalyse im laufenden Betrieb (AFB II, 3 Schritte)

1. **Erkennung und Klassifizierung** – Monitoring bzw. Alarmierung meldet die Störung; Schweregrad, betroffene Systeme und Auswirkung auf den Geschäftsprozess werden bewertet und der Vorfall priorisiert.
2. **Eindämmung / Sofortmaßnahme** – Die betroffene Komponente wird isoliert bzw. auf das Redundanzsystem umgeschaltet, um Ausbreitung und Folgeschäden zu verhindern.
3. **Fehleranalyse und Behebung** – Die Ursache (**Root Cause**) wird systematisch ermittelt und beseitigt, anschließend erfolgt der kontrollierte Wiederanlauf; abschließend Dokumentation und **Lessons Learned**.

**Systematisches Vorgehen für die Ursachenanalyse:**
- **Schichtweise** vorgehen (Kabel/Port → VLAN/IP → Routing/Firewall → Dienst → Anwendung)
- **Was hat sich geändert?** – Change-Historie prüfen (häufigste Ursache: letzte Änderung)
- **Eingrenzen durch Halbieren** – funktioniert es auf halbem Weg noch?
- **5-Why / Ishikawa** für die Root-Cause-Analyse
- **Problem-Management** (ITIL): Incident = Störung schnell beheben; **Problem** = wiederkehrende Ursache dauerhaft beseitigen

---

## 6. Fertige Prüfungsantwort

### „Erläutern Sie fünf Maßnahmen für den ausfallsicheren Betrieb der zentralen Leittechnik“ (AFB II, 10 P.)
1. **Redundante Leittechnik / Failover-Cluster** – Zwei Leitserver arbeiten im Cluster; fällt einer aus, übernimmt der zweite automatisch, ohne dass die Gebäudesteuerung unterbrochen wird.
2. **USV und Notstromversorgung** – Die unterbrechungsfreie Stromversorgung überbrückt Netzausfälle und fährt bei längeren Ausfällen die Netzersatzanlage hoch; sicherheitsrelevante Gewerke bleiben versorgt.
3. **Redundante Netzwerkpfade** – Ring- bzw. Mesh-Topologie mit alternativen Leitungswegen verhindert, dass ein Kabelbruch oder Switch-Ausfall die Leitebene vom Feld trennt.
4. **Monitoring und Alarmierung** – Kontinuierliche Überwachung von Verfügbarkeit, Latenz und Gerätestatus mit definierten Schwellwerten erkennt Störungen, bevor sie zum Ausfall führen.
5. **Backup und getestete Wiederherstellung** – Regelmäßige Sicherung von Konfiguration und Daten, deren Wiederherstellbarkeit durch periodische Restore-Tests nachgewiesen wird.
6. *(Reserve)* **Autarke lokale Regelung** – Die Feldgeräte behalten Grundfunktionen (z. B. Temperaturregelung) auch ohne Verbindung zur Zentrale.

---

## 7. Selbsttest

1. Nenne vier potenzielle Ausfallrisiken eines vernetzten Gesamtsystems.
2. Was ist der Unterschied zwischen Redundanz und Backup?
3. Nenne vier Monitoring-Kennzahlen – und ergänze eine fachliche Kennzahl für ein Logistikzentrum.
4. Was bedeutet 99,9 % Verfügbarkeit in Ausfallzeit pro Jahr, und welche Auslegung gehört dazu?
5. Erläutere die drei Schritte der Fehleranalyse im laufenden Betrieb.

<details>
<summary>Lösungen</summary>

1. Hardwareausfall (Server/Speicher) · Netzwerkausfall · Stromausfall · Softwarefehler bzw. fehlerhaftes Update · Cyberangriff (Ransomware) · menschlicher Fehler.
2. **Redundanz** hält den Betrieb bei Ausfall einer Komponente aufrecht (Verfügbarkeit, sofort wirksam), schützt aber nicht vor logischen Fehlern – gelöschte oder verschlüsselte Daten werden sofort auf alle Kopien übernommen. **Backup** ist eine zeitversetzte, getrennte Kopie und stellt einen früheren Stand wieder her (Wiederherstellbarkeit). Man braucht beides.
3. CPU-/RAM-/Speicherauslastung · Netzwerklatenz und Durchsatz · Verfügbarkeit/Uptime · Fehler- und Alarmrate. Fachlich: **Durchsatz der Förderanlage bzw. Pickrate**.
4. ~8,8 Stunden pro Jahr. Dazu gehören ein Cluster mit Failover, redundante Netzteile und Netzpfade, USV sowie Monitoring mit Rufbereitschaft.
5. **Erkennung und Klassifizierung** (Monitoring meldet, Schweregrad und Auswirkung bewerten) → **Eindämmung/Sofortmaßnahme** (Komponente isolieren bzw. umschalten) → **Fehleranalyse und Behebung** (Root Cause ermitteln, beseitigen, kontrollierter Wiederanlauf, Dokumentation und Lessons Learned).

</details>
