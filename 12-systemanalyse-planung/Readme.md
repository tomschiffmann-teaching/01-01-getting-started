# Systemanalyse, Planung & Architekturen – Soll-Ist-Analyse

Beispielhafte Soll-Ist-Analysen für die Projekt-Unternehmen **Team 1–4** aus den Folien
(*Geprüfte Berufsspezialisten für Systemintegration und Vernetzung – Planung, Architekturen*).

> **Hinweis:** Die Folien liefern nur die Eckdaten der Unternehmen. Alles, was mit
> *(Annahme)* markiert ist, wurde ergänzt, damit man durchrechnen kann. In einer echten
> Analyse werden diese Werte in der Ist-Aufnahme (Interviews, Inventarisierung, Monitoring) erhoben.

> **Übungsaufgabe mit vollständigem Fall:** [Kornfeld Backwaren GmbH – Aufgabe](./Aufgabe_Kornfeld_Backwaren.md)
> · [Lösung](./Loesung_Kornfeld_Backwaren.md)

---

## Vorgehen (Schema für jedes Unternehmen)

```
1. Ist-Analyse        → Was ist da? (Hardware, Software, Netzwerk, Prozesse, Doku)
2. Soll-Konzept       → Was wird gebraucht? (Anforderungen, Architektur, RPO/RTO)
3. Gap-Analyse        → Differenz Soll – Ist
4. Grobschätzung      → Aktueller Bedarf + Wachstumsquote + Puffer
5. Maßnahmen          → Wie kommen wir vom Ist zum Soll? (Priorisiert)
```

### Werkzeuge für die Ist-Aufnahme (aus den Folien)

| Bereich | Werkzeuge |
|---|---|
| Hardware | Lansweeper, Matrix42, OCS Inventory NG, Hypervisor-/Container-/Orchestrierungs-Tools |
| Software | Microsoft Endpoint Manager (Intune), Baramundi, GLPI + FusionInventory, ServiceNow SAM, Flexera One |
| Netzwerk | Nagios, Zabbix, SolarWinds, ICMP, Nmap, Wireshark, Portscanner |
| Prozesse | Beobachten, Mitmachen, Fragen, Auditberichte, ITIL/CMDB |
| Dokumentation | Visio, draw.io, Lucidchart (Topologie); Confluence, Wiki, Notion (Wissen) |

### Bezug zu Terraform (letzte Folie)

Das Soll-Ist-Prinzip findet sich 1:1 in Infrastructure as Code wieder:

| Begriff | Bedeutung |
|---|---|
| **IST** | was tatsächlich in der Cloud läuft (`terraform.tfstate`) |
| **SOLL** | was in den `.tf`-Dateien definiert ist |
| `terraform plan` | zeigt die Abweichung (= Gap-Analyse) |
| `terraform apply` | bringt IST auf SOLL (= Maßnahme umsetzen) |

---

## Team 1 – Trockner GmbH

**Eckdaten (Folie):** 1.500 Mitarbeiter, alle hybrid · Sales/Außendienst selten in der Firma ·
IT wird zentral verwaltet · Admins unterbesetzt · hohe Fluktuation in der IT

### Ist-Analyse

| Bereich | Ist-Zustand |
|---|---|
| Hardware | Server im Rechenzentrum der Zentrale, gemischte Notebook-Flotte *(Annahme)* |
| Software | Clients werden teilweise manuell installiert, kein einheitliches Patch-Management *(Annahme)* |
| Netzwerk | Zugriff von außen per klassischem VPN-Konzentrator, 1 Gbit/s Internet *(Annahme)* |
| Prozesse | Kein ITIL, Wissen steckt in Köpfen → geht bei Fluktuation verloren |
| Doku | Lückenhaft/veraltet, kein zentrales Wiki *(Annahme)* |
| Personal | 6 Admins für 1.500 MA *(Annahme)* → 1 : 250 |

### Soll-Konzept

- **Ortsunabhängiges Arbeiten:** Zero-Trust / SASE statt reinem VPN, SaaS (z. B. M365) wo sinnvoll
- **Automatisierung statt Personal:** Endpoint-Management (Intune/Baramundi), Autopilot-Rollout, automatisches Patchen
- **Wissenssicherung:** Confluence/Wiki, Betriebshandbücher, Infrastruktur als Code (Terraform) → neue Admins können übernehmen
- **Prozesse:** ITIL-Light (Incident, Change), Ticketsystem mit Self-Service-Portal
- **Betreuungsschlüssel:** Richtwert 1 Admin : 100–150 MA

### Gap-Analyse

| Thema | Ist | Soll | Gap |
|---|---|---|---|
| Remote-Zugriff | VPN, 1 Gbit/s | Zero Trust / SASE, ausreichend Bandbreite | Bandbreite + Sicherheitskonzept |
| Client-Management | manuell | vollautomatisch | Tool + Prozesse fehlen |
| Admins | 6 | 10–15 bzw. Entlastung durch Automatisierung | 4–9 FTE oder Automatisierung/MSP |
| Doku | lückenhaft | vollständig, zentral | Wiki + IaC + Doku-Pflicht |

### Grobschätzung VPN-Bandbreite

```
Gleichzeitig remote:   60 % von 1.500         =   900 Nutzer
Bandbreite pro Nutzer: 2 Mbit/s                 (Office, Teams-Audio)
Aktueller Bedarf:      900 × 2 Mbit/s         = 1.800 Mbit/s
Wachstum 10 %:         1.800 × 1,10           = 1.980 Mbit/s
Puffer 30 %:           1.980 × 1,30           ≈ 2.574 Mbit/s  → ~2,6 Gbit/s
```
➡ Die angenommene 1-Gbit-Leitung reicht **nicht**. Soll: 2 × 10 Gbit/s (redundant, zwei Provider)
oder Verkehr per SaaS/Split-Tunneling direkt ins Internet lenken.

### Architektur

**Zentral** (bzw. Cloud-zentral) – passt, weil IT zentral verwaltet wird und wenig Personal da ist.
Single Point of Failure wird durch zwei Internet-Provider und Cloud-Dienste in georedundanten Regionen abgefangen.

### Disaster Recovery

| Szenario | Auswirkung | Maßnahme | RPO / RTO |
|---|---|---|---|
| 3 h Stromausfall Zentrale | Hybrid-MA können nicht auf zentrale Systeme zugreifen | USV + Notstromaggregat, kritische Dienste in der Cloud | RPO 0 / RTO < 15 min |
| DB-/Storage-Ausfall | ERP/Fileserver weg | Snapshots stündlich, Replikation | RPO 1 h / RTO 4 h |
| ISP-Ausfall | VPN tot, alle 1.500 MA offline | Zweiter Provider (BGP/Dual-WAN), SaaS unabhängig vom Standort | RPO 0 / RTO < 5 min |

**Monitoring-Werte:** VPN-Sessions, Bandbreite der Uplinks, Patch-Stand der Clients, Ticket-Anzahl/-Laufzeit.

---

## Team 2 – Windpark e.V.

**Eckdaten (Folie):** 360 Windturbinen · Nordsee, hartes Wetter · kleine Datenmengen
(produzierter Strom) in **Echtzeit** · Analyse- und Produktionsdaten **verzögert**

### Ist-Analyse

| Bereich | Ist-Zustand |
|---|---|
| Hardware | SCADA-Steuerung je Turbine, Umspannplattform offshore *(Annahme)* |
| Software | Herstellerspezifische SCADA-Software, Analyse in der Leitwarte an Land *(Annahme)* |
| Netzwerk | Glasfaser im Seekabel zur Küste, **keine** zweite Verbindung *(Annahme)* |
| Prozesse | Wartungseinsätze wetterabhängig, Störungen nur per Alarm |
| Doku | Pläne beim Hersteller, intern unvollständig *(Annahme)* |

### Soll-Konzept

- **Zwei Datenströme trennen:** Echtzeit-Telemetrie (priorisiert, QoS) und Bulk-Analysedaten (nachts/verzögert)
- **Edge-Computing** auf der Umspannplattform: Daten puffern (Store & Forward), vorverarbeiten
- **Redundante Anbindung:** Seekabel + Richtfunk/Satellit (z. B. LEO) als Backup
- **OT-Sicherheit:** Netzsegmentierung (IEC 62443), Firewall zwischen OT und IT – kritische Infrastruktur (KRITIS) → Schutz gegen **Sabotage**
- **Robuste Hardware:** Industrie-Komponenten (Salzwasser, Vibration, Temperatur)

### Gap-Analyse

| Thema | Ist | Soll | Gap |
|---|---|---|---|
| Anbindung | 1 Seekabel | Seekabel + Funk/Satellit | Backup-Leitung fehlt |
| Datenpuffer | keiner | mehrere Tage Pufferspeicher offshore | Edge-Storage fehlt |
| Priorisierung | alles gleich | Echtzeit vor Bulk (QoS) | QoS-Konzept |
| Sicherheit | flaches Netz | segmentiert, KRITIS-konform | Segmentierung + Audit |

### Grobschätzung

```
Echtzeit:  360 Turbinen × 1 Nachricht/s × 1 KB = 360 KB/s ≈ 2,9 Mbit/s
           → auch über Satellit-Backup problemlos übertragbar

Analyse:   2 GB pro Turbine/Tag (Annahme)
           360 × 2 GB = 720 GB/Tag
           720 GB × 8 = 5.760 Gbit
           5.760 Gbit : 86.400 s = ~67 Mbit/s Dauerlast (über 24 h verteilt)

Puffer für 3 Tage Leitungsausfall (Sturm, keine Reparatur möglich):
           720 GB × 3 = 2.160 GB + 50 % Puffer ≈ 3,2 TB → 4 TB Edge-Storage (RAID)
```

### Architektur

**Dezentral / hybrid:** Edge-Knoten offshore (Pufferung, Vorverarbeitung) + zentrale Analyse an Land/Cloud.
Grund: Netzabhängigkeit muss reduziert werden – die Turbinen müssen auch ohne Verbindung sicher weiterlaufen.

### Disaster Recovery

| Szenario | Auswirkung | Maßnahme | RPO / RTO |
|---|---|---|---|
| 3 h Stromausfall (Netz/Plattform) | Turbinen stehen, Kommunikation weg | USV/Batterie für Steuerung + Kommunikationstechnik | Telemetrie RPO 0 (gepuffert) / RTO < 5 min |
| DB-/Storage-Ausfall an Land | keine Auswertung | Daten bleiben im Edge-Puffer, DB-Replikation | RPO 0 / RTO 4 h |
| ISP-/Seekabel-Ausfall | Keine Echtzeitdaten | Satellit-Backup nur für Echtzeit, Bulk wird gepuffert | Echtzeit RTO < 1 min, Analyse nachgeliefert |

**Monitoring-Werte:** Latenz/Paketverlust der Echtzeit-Strecke, Füllstand Edge-Puffer, Status Backup-Link, Turbinen-Alarme.

---

## Team 3 – Money LLC

**Eckdaten (Folie):** 12 Erdölförderanlagen + 3 Minen (weltweit) = **15 Standorte** ·
Internet auf **20 Mbit/s pro Anlage** begrenzt · **50 GB Produktionsdaten pro Anlage** ·
Zentrale braucht Förderinformationen, die mit **hoher Rechenleistung** aus Produktionsdaten erzeugt werden

### Ist-Analyse

| Bereich | Ist-Zustand |
|---|---|
| Hardware | Sensorik + lokaler Server je Anlage, keine nennenswerte Rechenleistung *(Annahme)* |
| Software | Rohdaten werden komplett zur Zentrale geschickt und dort berechnet *(Annahme)* |
| Netzwerk | 20 Mbit/s (Satellit/Richtfunk) pro Standort |
| Prozesse | Förderberichte kommen verspätet in der Zentrale an *(Annahme)* |
| Doku | Jede Anlage dokumentiert anders *(Annahme)* |

### Soll-Konzept

- **Rechnen dort, wo die Daten entstehen (Edge Computing):** Leistungsfähige Edge-Server/Mini-Cluster auf jeder Anlage
- Zur Zentrale werden nur **Ergebnisse** (Förderinformationen, wenige MB) übertragen, Rohdaten bleiben lokal
- Einheitliche Infrastruktur auf allen 15 Standorten → per **Terraform/Ansible** reproduzierbar ausrollen
- Schutz gegen **Wirtschaftsspionage** (Förderdaten = sensibel): Verschlüsselung, VPN, Zugriffskontrolle

### Gap-Analyse

| Thema | Ist | Soll | Gap |
|---|---|---|---|
| Datenübertragung | 50 GB Rohdaten | nur Ergebnisse (MB) | Edge-Verarbeitung fehlt |
| Rechenleistung | zentral | dezentral an jeder Anlage | 15 × Edge-Server |
| Standardisierung | jede Anlage individuell | identische Konfiguration (IaC) | Templates/Automatisierung |
| Sicherheit | unklar | verschlüsselt, segmentiert | Sicherheitskonzept |

### Grobschätzung – lohnt sich die Übertragung der Rohdaten?

```
50 GB × 8                  = 400 Gbit
400 Gbit : 0,02 Gbit/s     = 20.000 Sekunden
20.000 s : 3.600           ≈ 5,56 Stunden   (bei 100 % Leitungsauslastung!)

Realistisch 70 % nutzbar:  5,56 h : 0,7 ≈ 7,9 Stunden pro Anlage
```
➡ Bei 50 GB **pro Tag** ist die Leitung ~8 h am Tag komplett belegt – kein Platz für VoIP,
Mails, Fernwartung. Bei 50 GB **pro Stunde** wäre es schlicht unmöglich.
**Ergebnis:** Rohdaten nicht übertragen → Edge-Computing ist zwingend.

```
Ergebnisdaten: 500 MB/Tag (Annahme) × 8 = 4 Gbit : 0,02 Gbit/s = 200 s ≈ 3,3 min ✔
```

### Architektur

**Dezentral** (Edge) für die Berechnung, **zentral** für Reporting/Auswertung in der Zentrale.
Vorteil: Ausfallsicherheit, geringe Netzabhängigkeit. Nachteil: höherer Verwaltungsaufwand →
wird durch Standardisierung und IaC abgefangen.

### Disaster Recovery

| Szenario | Auswirkung | Maßnahme | RPO / RTO |
|---|---|---|---|
| 3 h Stromausfall Anlage | Förderung + Berechnung steht | USV + Generator (auf Anlagen meist vorhanden) | RPO 0 / RTO < 15 min |
| Edge-Server-/Storage-Ausfall | keine Förderinfos dieser Anlage | Zweiter Knoten (Cluster), RAID, lokales Backup | RPO 1 h / RTO 2 h |
| ISP-Ausfall | Zentrale bekommt keine Daten | Ergebnisse lokal puffern, zweiter Link (z. B. LEO-Satellit) | RPO 0 (nachgeliefert) / RTO je nach Link |

**Monitoring-Werte:** Leitungsauslastung (20 Mbit/s!), CPU/RAM/GPU der Edge-Server, Laufzeit der Berechnungsjobs, freier Speicher.

---

## Team 4 – Worldwide Ltd

**Eckdaten (Folie):** Hauptsitz Köln · Produktion in **Brasilien und Marokko** · Verkauf in
**Europa und Japan** · Waren müssen während des Transports permanent überwacht werden
(Sensoren, Festplatten) · **Weitergabe der Daten pro Hafen beachten**

### Ist-Analyse

| Bereich | Ist-Zustand |
|---|---|
| Hardware | RZ in Köln, je Werk eigener Server *(Annahme)* |
| Software | ERP zentral in Köln, Sensordaten werden per Datenlogger erst am Ziel ausgelesen *(Annahme)* |
| Netzwerk | MPLS/VPN zwischen Köln und Werken, hohe Latenz nach Brasilien/Japan *(Annahme)* |
| Prozesse | Keine einheitliche Regelung, welche Daten in welchem Hafen weitergegeben werden dürfen |
| Doku | Datenflüsse nicht dokumentiert *(Annahme)* |

### Soll-Konzept

- **Transport-Monitoring:** Sensoren (Temperatur, Erschütterung, Feuchte, GPS) in Containern, Daten auf Festplatte/Logger
  gespeichert und **in jedem Hafen hochgeladen** (auf See meist keine Verbindung)
- **Datenschutz/Compliance je Land:** DSGVO (EU), LGPD (Brasilien), Gesetz 09-08 (Marokko), APPI (Japan) →
  festlegen, welche Daten in welchem Hafen/Land gespeichert und weitergegeben werden dürfen
- **Hybrid-Cloud mit Regionen:** EU (Frankfurt), Südamerika (São Paulo), Asien (Tokio) → Daten nah am Nutzer und rechtskonform
- **Georedundanz** für ERP und Tracking-Plattform
- Schutz gegen **Wirtschaftsspionage** (Lieferketten, Kunden): Verschlüsselung der Datenträger und Übertragung

### Gap-Analyse

| Thema | Ist | Soll | Gap |
|---|---|---|---|
| Transportdaten | erst am Ziel ausgelesen | Upload in jedem Hafen | Hafen-Upload-Prozess + Infrastruktur |
| Compliance | unklar | Datenklassifizierung je Land | Rechtliche Prüfung, Doku |
| Standorte | alles über Köln | regionale Cloud-Regionen | Hybrid-Architektur |
| Ausfallsicherheit | ein RZ | georedundant | zweites RZ/Cloud-Region |

### Grobschätzung – Datenmenge pro Hafen

```
Messintervall:       1 Messung/min × 1 KB (Annahme)
Pro Container/Tag:   1.440 Messungen × 1 KB         ≈ 1,4 MB
Überfahrt 30 Tage:   1,4 MB × 30                     ≈ 43 MB pro Container
Schiff mit 500 Containern der Firma: 43 MB × 500    ≈ 21,6 GB pro Hafen

Upload über 100 Mbit/s Hafen-Anschluss:
21,6 GB × 8 = 172,8 Gbit : 0,1 Gbit/s = 1.728 s ≈ 29 min   ✔ (während Liegezeit machbar)

Speicher (Wachstum 15 %/Jahr, 2 Schiffe/Woche, Annahme):
21,6 GB × 2 × 52 ≈ 2,25 TB/Jahr → × 1,15 Wachstum × 1,3 Puffer ≈ 3,4 TB/Jahr
```

### Architektur

**Hybrid:** zentrale Verwaltung (ERP, Identitäten) in Köln/EU-Cloud, **dezentrale** Datenhaltung
in den Regionen (Compliance + Latenz). Loadbalancing über Regionen, zweite EU-Region für Georedundanz.

### Disaster Recovery

| Szenario | Auswirkung | Maßnahme | RPO / RTO |
|---|---|---|---|
| 3 h Stromausfall Köln | ERP weg → kein Verkauf, keine Produktion | ERP in Cloud bzw. georedundant, USV/Notstrom | RPO 15 min / RTO 1 h |
| DB-/Storage-Ausfall | Aufträge/Tracking-Daten verloren | Synchrone Replikation, PITR-Backups | RPO < 15 min / RTO 1 h |
| ISP-Ausfall (Werk oder Hafen) | Daten kommen nicht an | Lokales Puffern auf Logger/Edge, Upload im nächsten Hafen; zweiter Provider im Werk | RPO 0 (Daten bleiben auf Datenträger) / RTO nächster Hafen |

**Monitoring-Werte:** Upload-Status pro Hafen/Schiff, Sensor-Grenzwerte (Temperatur, Erschütterung), Latenz zwischen Regionen, Replikationsverzögerung der DB.

---

## Vergleich der vier Unternehmen

| | Trockner GmbH | Windpark e.V. | Money LLC | Worldwide Ltd |
|---|---|---|---|---|
| Hauptproblem | Personal & Remote-Zugriff | Hartes Umfeld, Echtzeit | Bandbreite 20 Mbit/s | Internationale Daten & Compliance |
| Architektur | Zentral (Cloud) | Dezentral/Edge + Zentrale | Dezentral/Edge | Hybrid, mehrere Regionen |
| Kernmaßnahme | Automatisierung + Doku | Store & Forward, Backup-Link | Rechnen vor Ort | Hafen-Upload + Regionen |
| Kritischer Wert | VPN-Bandbreite ~2,6 Gbit/s | Puffer ~4 TB | 5,56 h Übertragung → zu lang | ~29 min Upload pro Hafen |
| Größtes Risiko | Wissensverlust (Fluktuation) | Sabotage / Leitungsausfall | Wirtschaftsspionage | Datenschutzverstöße |
