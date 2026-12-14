# 02 · Protokolle – Feldbus, Industrial Ethernet, IoT & IT

> **Vorkommen in den Klausuren:**
> IHK 18.03.2026 Titanova, 2. Situationsaufgabe Aufg. 3a (10 P.): *„Nennen Sie je zwei Beispiele für feldbusorientierte und internetbasierte Protokolle … beschreiben Sie Einsatzbereich, Kommunikationsrichtung, Kopplung an Hardware bzw. Hersteller.“*
> Probeklausur I – PTN Aufg. 1b (10 P.): *„Erläutern Sie fünf Kommunikations- bzw. Standardprotokolle … und geben Sie jeweils deren Einsatzzweck an.“*
> **Curriculumbezug:** 1.4.1–1.4.6 Standard- und Kommunikationsprotokolle, Netzwerkdesign für Maschinenkommunikation, Echtzeitüberwachung

---

## 1. Die Automatisierungspyramide – wo welches Protokoll sitzt

```
        ┌──────────────────────────────────────────────┐
Ebene 4 │  ERP / Unternehmensebene                     │  HTTP(S)/REST, AMQP,
        │  SAP, DMS, Cloud                             │  SQL, EDI
        ├──────────────────────────────────────────────┤
Ebene 3 │  MES / Leitebene                             │  OPC UA, MQTT,
        │  Fertigungssteuerung, SCADA, Historian       │  HTTP(S), SNMP
        ├──────────────────────────────────────────────┤
Ebene 2 │  Steuerungsebene (SPS/PLC)                   │  PROFINET, EtherNet/IP,
        │                                              │  EtherCAT, Modbus TCP
        ├──────────────────────────────────────────────┤
Ebene 1 │  Feldebene (Sensoren, Aktoren, Antriebe)     │  PROFIBUS, Modbus RTU,
        │                                              │  IO-Link, AS-i, CAN
        ├──────────────────────────────────────────────┤
Ebene 0 │  Prozessebene (physischer Prozess)           │  4–20 mA, digital I/O
        └──────────────────────────────────────────────┘

     ▲ nach oben: mehr Standard, mehr IT, mehr Ereignis-/Nachrichtenorientierung
     ▼ nach unten: mehr Echtzeit, mehr Herstellerbindung, mehr Zyklik
```

**Merksatz:** *Je tiefer in der Pyramide, desto echtzeitfähiger und herstellergebundener. Je höher, desto offener, IP-basierter und ereignisorientierter.*

---

## 2. Die zentrale Prüfungstabelle: Feldbus vs. IP-/Internetbasiert

Genau diese drei Vergleichsdimensionen wurden 2026 abgefragt:

| Dimension | **Feldbusorientiert** (PROFIBUS, PROFINET, Modbus RTU, CAN, KNX, BACnet MS/TP) | **IP-/internetbasiert** (OPC UA, MQTT, HTTP/REST, AMQP) |
|-----------|---------------------------------|---------------------------------|
| **Typischer Einsatzbereich** | nahe an der Maschine: Feld- und Steuerungsebene; Kopplung von Sensoren/Aktoren, SPS, Antrieben | höhere Ebenen: Leitsysteme, SCADA, MES, ERP, Cloud-Anbindung, standortübergreifende Kommunikation |
| **Kommunikationsrichtung / -art** | häufig **zyklisch** (regelmäßiger Prozessdatenaustausch); **Master/Slave** bzw. Controller/Device; zusätzlich azyklische Dienste für Diagnose und Parametrierung | **Client/Server** (OPC UA, HTTP) oder **Publisher/Subscriber** (MQTT, OPC UA Pub/Sub); stark **ereignis-/nachrichtenorientiert**, unregelmäßig und bedarfsgerecht |
| **Kopplung an Hardware / Hersteller** | oft **herstellerspezifisch**, proprietäre Profile, starke Bindung an einen Steuerungshersteller; teils spezielle Bushardware, Kabel und Steckverbinder | basiert auf **Standard-Ethernet und TCP/IP**; grundsätzlich herstellerübergreifend und offen spezifiziert; leichte Integration in Switches, Router, Firewalls |
| **Echtzeit** | hart/isochron möglich (PROFINET IRT, EtherCAT) | weich bis nicht echtzeitfähig (Ausnahme: TSN, OPC UA Pub/Sub over TSN) |
| **Sicherheit** | historisch **ohne Authentifizierung und Verschlüsselung** | TLS, Zertifikate, Authentifizierung nativ vorgesehen |

> 💡 **Antwortmuster für 10 Punkte (Titanova 3a):** 2 Feldbusprotokolle (je 1 P.) + 2 IP-Protokolle (je 1 P.) + je Protokollart die drei Beschreibungspunkte (je 1 P.) = 4 + 6 = 10.

---

## 3. Steckbriefe – Feldbus & Industrial Ethernet

### PROFIBUS (Process Field Bus)
- **Klassischer serieller Feldbus** (RS-485), Master/Slave, zyklischer Prozessdatenaustausch.
- Varianten: **DP** (Decentralized Peripherals, Fertigung), **PA** (Process Automation, eigensicher für Chemie/Prozesstechnik).
- Herstellergeprägt (Siemens-Umfeld), eigene Bushardware und Steckverbinder.
- **Einsatzzweck-Satz:** *„Serieller Feldbus zur zyklischen Kopplung von Sensoren, Aktoren und Antrieben an eine SPS auf der Feldebene.“*

### PROFINET
- **Echtzeitfähiges Industrial-Ethernet-Protokoll** für die Feld- und Automatisierungsebene (Steuerung von CNC-Maschinen und Robotern).
- Drei Leistungsklassen: **RT** (Real-Time, ~1–10 ms, weiche Echtzeit), **IRT** (Isochronous Real-Time, < 1 ms, taktsynchron für Motion Control), sowie TCP/IP für unkritische Daten auf demselben Kabel.
- Läuft auf Standard-Ethernet-Hardware, ist aber im PROFINET-Umfeld stark auf zertifizierte Komponenten angewiesen.
- **Einsatzzweck-Satz:** *„Echtzeitfähiges Industrial-Ethernet-Protokoll für die deterministische Steuerung von CNC-Maschinen und Roboterzellen auf der Feld- und Automatisierungsebene.“*

### Modbus (RTU / TCP)
- Sehr einfaches, **offenes** Master/Slave-Protokoll; Registerzugriff (Coils, Holding Register).
- **Modbus RTU** seriell (RS-485), **Modbus TCP** über Ethernet/Port 502.
- Praktisch **überall** anzutreffen (Gebäudetechnik, Energiezähler, Wechselrichter, Altanlagen).
- ⚠️ **Keine Authentifizierung, keine Verschlüsselung** – Prüfungsargument für Segmentierung und Gateway.

### EtherCAT / EtherNet/IP / Sercos
- Weitere Industrial-Ethernet-Varianten. EtherCAT: extrem kurze Zykluszeiten (Motion Control). EtherNet/IP: CIP-basiert, Rockwell-Umfeld.
- Für die Prüfung reicht: „weitere echtzeitfähige Industrial-Ethernet-Protokolle der Steuerungsebene“.

### BACnet (Building Automation and Control Networks)
- **Gebäudeautomation** (ISO 16484-5): HLK, Beleuchtung, Zähler.
- Varianten: **BACnet/IP** (UDP 47808) und **BACnet MS/TP** (seriell).
- Objektorientiert: Geräte stellen „Objekte“ mit „Properties“ bereit → gute Grundlage für Datenpunkt-Mapping.
- **Einsatzzweck-Satz:** *„Herstellerübergreifendes Protokoll der Gebäudeautomation zur Erfassung und Steuerung von HLK-, Beleuchtungs- und Zählerdatenpunkten.“*

### KNX
- **Feldbus der Gebäudetechnik** (EN 50090): Licht, Verschattung, Heizung, Präsenz.
- Medien: **KNX TP** (Twisted Pair, Bus mit Spannungsversorgung), KNX RF, KNX IP.
- Dezentral: Aktoren und Sensoren kommunizieren direkt über Gruppenadressen, keine zentrale Steuerung nötig → **autarker Weiterbetrieb bei Ausfall der Leitzentrale** (starkes AFB-III-Argument bei CampusTech!).
- ⚠️ KNX TP ist standardmäßig unverschlüsselt (KNX Secure ist optional und neuer).

### M-Bus / OPC DA (Altlasten)
- M-Bus: Zählerauslesung (Wärme, Wasser, Strom). OPC DA: alte Windows/DCOM-Variante von OPC – **nicht firewallfreundlich**, Vorgänger von OPC UA.

---

## 4. Steckbriefe – IoT- & IT-Protokolle

### OPC UA (Open Platform Communications Unified Architecture)
**Das wichtigste Protokoll dieser Prüfung.** Wenn eine Aufgabe nach OT/IT-Kopplung fragt, gehört OPC UA in die Antwort.

| Eigenschaft | Ausprägung |
|-------------|-----------|
| Standard | IEC 62541, **plattform- und herstellerunabhängig** |
| Modelle | **Client/Server** (Abfrage, Methoden) und **Pub/Sub** (Broadcast, auch über MQTT-Transport oder TSN) |
| Besonderheit | **Semantisches Informationsmodell** – Daten kommen mit Bedeutung, Einheit, Typ und Struktur (Companion Specifications, z. B. Umati für Werkzeugmaschinen) |
| Sicherheit | **integriert**: Zertifikate, Authentifizierung, Signierung und Verschlüsselung (Security Policies), definierte Ports → firewallfreundlich |
| Ebene | Steuerungs- bis Leitebene, klassische OT→IT-Brücke |

- **Einsatzzweck-Satz:** *„Herstellerübergreifende, sichere und semantische Maschinen-/Anlagenkommunikation; geeignet für die durchgängige OT/IT-Vernetzung.“*

### MQTT (Message Queuing Telemetry Transport)
| Eigenschaft | Ausprägung |
|-------------|-----------|
| Muster | **Publish/Subscribe** über einen zentralen **Broker**; Sender (Publisher) und Empfänger (Subscriber) kennen sich nicht → maximale Entkopplung |
| Adressierung | **Topics**, hierarchisch: `werk1/linie2/maschine3/temperatur` |
| Ports | **1883** (unverschlüsselt) / **8883** (MQTT über TLS) |
| Leichtgewicht | minimaler Header (ab 2 Byte) → ideal für schmalbandige, instabile Verbindungen und leistungsschwache Geräte |
| **QoS-Stufen** | **0** „at most once“ (fire & forget) · **1** „at least once“ (Bestätigung, Duplikate möglich) · **2** „exactly once“ (zweiphasiger Handshake) |
| Robustheit | **Retained Message** (letzter bekannter Wert für neue Subscriber), **Last Will and Testament (LWT)** – der Broker meldet automatisch, wenn ein Gerät die Verbindung unerwartet verliert, **Persistent Session** |

- **Einsatzzweck-Satz:** *„Leichtgewichtiges Publish-/Subscribe-Protokoll für die Übertragung von Sensor- und Prozessdaten (IoT), auch bei instabilen Verbindungen.“*
- **Prüfungs-Goldnugget:** *Last Will* + *Retained State* + *Auto-Reconnect* + *Puffern am Edge* sind die vier Resilienz-Bausteine eines IoT-Designs.

```mermaid
flowchart LR
    S1[Sensor Halle 1] -- publish<br/>halle1/temp --> B[(MQTT-Broker<br/>in der DMZ)]
    S2[Sensor Halle 2] -- publish<br/>halle2/temp --> B
    G[Gateway Linie 3] -- publish --> B
    B -- subscribe halle+/temp --> D[Dashboard]
    B -- "subscribe alle Topics" --> H[(Historian / DB)]
    B -- subscribe --> A[Alarmierung]
```

### AMQP (Advanced Message Queuing Protocol)
- **Zuverlässiges Messaging mit Warteschlangen (Queues)**, Routing, Transaktionen und Bestätigungen; Port 5672.
- Schwergewichtiger als MQTT, dafür **garantierte Zustellung und Reihenfolge** → gut für Auftrags-, Buchungs- und Abrechnungsdaten zwischen Backend-Systemen.
- **Einsatzzweck-Satz:** *„Zuverlässiges Messaging mit Warteschlangen für die entkoppelte, garantierte Datenübertragung zwischen Anwendungen.“*
- **Abgrenzung MQTT ↔ AMQP:** MQTT = viele kleine Telemetriedaten von vielen Geräten. AMQP = wenige, geschäftskritische Nachrichten zwischen Systemen, die nicht verloren gehen dürfen.

### HTTP / HTTPS & REST
- Request/Response, Client/Server, zustandslos; Ports 80/443.
- **REST-APIs** sind der Standard für die Anbindung von Web-, ERP- und Cloud-Diensten.
- HTTPS = HTTP über **TLS**: Verschlüsselung, Integrität, Server-Authentifizierung per Zertifikat.
- **Einsatzzweck-Satz:** *„Standardprotokoll für Web- und API-Kommunikation; über TLS abgesichert für die Anbindung von Cloud- und Verwaltungsdiensten.“*

### CoAP, LoRaWAN, NB-IoT (Randwissen)
- **CoAP**: HTTP-ähnlich, aber über UDP, für sehr kleine Geräte.
- **LoRaWAN / NB-IoT / LTE-M**: Funktechnologien für batteriebetriebene Sensoren über große Distanzen bei geringer Datenrate. Relevant, wenn eine Aufgabe „weitläufiges Areal / Campus / Fahrzeuge“ nennt.

---

## 5. Die IT-Basisprotokolle (Backup-Antworten, die immer gehen)

| Protokoll | Schicht | Funktion | Einsatzzweck-Satz für die Klausur |
|-----------|---------|----------|-----------------------------------|
| **TCP/IP** | Transport / Vermittlung | verbindungsorientiert, Handshake, Reihenfolge- und Fehlersicherung, Flusskontrolle | „Verbindungsorientiertes Basisprotokoll des IT-Netzes für die zuverlässige Datenübertragung.“ |
| **UDP** | Transport | verbindungslos, kein Handshake, keine Wiederholung → minimale Latenz | „Verbindungsloses, latenzarmes Protokoll für zeitkritische Datenströme (Echtzeit, Streaming, Telemetrie).“ |
| **HTTP(S)** | Anwendung | Web- und API-Kommunikation, über TLS abgesichert | s. o. |
| **DNS** | Anwendung | Auflösung von Namen in IP-Adressen (UDP/TCP 53) | „Übersetzt Hostnamen in IP-Adressen; Grundlage für ein tragfähiges Namenskonzept und damit für Monitoring und Fehlersuche.“ |
| **DHCP** | Anwendung | automatische Vergabe von IP, Gateway, DNS (UDP 67/68) | „Automatisiert die Adressvergabe; per Reservation lässt sich eine feste IP zentral verwalten.“ |
| **ICMP** | Vermittlung | Diagnose- und Fehlermeldungen (ping, traceroute, „destination unreachable“, MTU-Discovery) | „Diagnoseprotokoll zur Erreichbarkeits- und Laufzeitprüfung im Rahmen der Fehleranalyse.“ |
| **SNMP** | Anwendung | Überwachung und Management von Netzkomponenten (UDP 161, Traps 162); **v3 = mit Authentifizierung und Verschlüsselung** | „Überwachung und Management von Netzwerk- und Gerätezuständen; Grundlage für Monitoring-Kennzahlen.“ |
| **NTP / PTP** | Anwendung | Zeitsynchronisation; **PTP (IEEE 1588)** mit µs-Genauigkeit für Automatisierung | „Sichert einheitliche Zeitstempel – Voraussetzung für auswertbare Logs und beweissichere Dokumentation.“ |
| **TLS** | Transport-Sicherung | Verschlüsselung, Integrität, Authentifizierung per Zertifikat | „Sichert Vertraulichkeit und Integrität der Übertragung (z. B. MQTT über TLS auf Port 8883).“ |
| **VPN (IPsec/WireGuard)** | Tunnel | verschlüsselter Tunnel über unsichere Netze | „Sichert die Fernwartung und die Standortkopplung über öffentliche Netze ab.“ |
| **802.1X / RADIUS** | Zugang | portbasierte Netzzugangskontrolle | „Erlaubt nur authentifizierten Geräten den Netzzugang – wirksam gegen unbefugt angeschlossene Geräte.“ |

### TCP vs. UDP – der Klassiker
| | TCP | UDP |
|---|-----|-----|
| Verbindung | verbindungsorientiert (3-Way-Handshake) | verbindungslos |
| Zustellgarantie | ja (ACK, Retransmit) | nein |
| Reihenfolge | garantiert | nicht garantiert |
| Overhead | höher (20 Byte Header) | gering (8 Byte Header) |
| Latenz | höher, schwankend bei Verlust | konstant niedrig |
| Typisch für | HTTP, MQTT, OPC UA, Modbus TCP, Dateiübertragung | Streaming, VoIP, DNS-Anfragen, SNMP, BACnet/IP, Telemetrie |

---

## 6. Branchenprotokolle – Spezialfälle der Probeklausuren

| Branche | Protokoll | Kurzbeschreibung |
|---------|-----------|------------------|
| **Klinik** | **HL7** (v2 / FHIR) | Austausch **administrativer und klinischer Daten** zwischen KIS, Laborsystem, elektronischer Patientenakte (Aufnahme, Befunde, Aufträge). FHIR = moderne REST/JSON-Variante. |
| **Klinik** | **DICOM** | Speicherung und Übertragung **medizinischer Bilddaten** (CT, MRT, Röntgen) inkl. Metadaten; Kopplung Modalität ↔ PACS. |
| **Verkehr/ÖPNV** | **ITxPT** | Herstellerübergreifende IT-Architektur für Fahrzeugsysteme (Bordrechner, Fahrgastinformation). |
| **Verkehr/ÖPNV** | **VDV-Schnittstellen** (VDV 301/453/454) | Standardisierte Schnittstellen für Fahrgastinformation und Echtzeit-Datenaustausch zwischen Leitstelle und Systemen. |
| **E-Mobilität** | **OCPP** (Open Charge Point Protocol) | Kommunikation zwischen Ladepunkt und Lademanagement-Backend (Ladefreigabe, Lastmanagement, Abrechnung). |
| **Energie** | IEC 61850 / IEC 60870-5-104 | Leittechnik in Umspannwerken und Netzleitstellen. |

---

## 7. Sicherheitsbewertung der Protokolle (AFB-III-Munition)

| Protokoll | Sicherheit ab Werk | Prüfungsargument |
|-----------|--------------------|------------------|
| Modbus RTU/TCP | ❌ keine Auth, kein Krypto | „muss zwingend segmentiert und über ein Gateway gekapselt werden“ |
| PROFIBUS / PROFINET | ❌ ohne Zusatzmaßnahmen | „Sicherheit wird über Netzwerkdesign hergestellt, nicht über das Protokoll“ |
| KNX TP / BACnet MS-TP | ❌ (KNX Secure/BACnet SC optional) | „physischer Zugriff auf den Bus genügt zur Manipulation“ |
| MQTT ohne TLS (1883) | ❌ Klartext, oft ohne Auth | „nur MQTT über TLS auf 8883, mit Client-Zertifikaten und Topic-ACLs“ |
| **OPC UA** | ✅ Zertifikate, Signierung, Verschlüsselung | „Security Policies aktivieren – nicht im Modus `None` betreiben“ |
| **HTTPS / AMQP over TLS** | ✅ | Standard |
| SNMP v1/v2c | ❌ Community-String im Klartext | „auf SNMPv3 umstellen“ |

> **Kernaussage für jede Sicherheitsaufgabe:** *In der OT stellt nicht das Protokoll die Sicherheit her, sondern das Netzwerkdesign – Segmentierung, Gateway, Conduit-Regeln und Verschlüsselung an der Zonengrenze.*

---

## 8. Fertige Prüfungsantwort

### „Erläutern Sie fünf Kommunikations- bzw. Standardprotokolle und geben Sie jeweils deren Einsatzzweck an“ (AFB II, 5 × 2 = 10 P.)

1. **OPC UA** – Herstellerübergreifende, sichere und semantische Maschinen- und Anlagenkommunikation mit integrierter Verschlüsselung und Authentifizierung; geeignet als durchgängige Brücke von der Steuerungsebene in die IT.
2. **PROFINET** – Echtzeitfähiges Industrial-Ethernet-Protokoll der Feld- und Automatisierungsebene; steuert deterministisch CNC-Maschinen und Roboterzellen.
3. **MQTT** – Leichtgewichtiges Publish-/Subscribe-Protokoll über einen Broker; überträgt Sensor- und Prozessdaten auch bei instabilen oder schmalbandigen Verbindungen.
4. **TCP/IP** – Verbindungsorientiertes Basisprotokoll des IT-Netzes; sichert durch Handshake, Quittungen und Reihenfolgesicherung die zuverlässige Datenübertragung.
5. **UDP** – Verbindungsloses, latenzarmes Protokoll ohne Quittierung; geeignet für zeitkritische Datenströme wie Echtzeittelemetrie oder Streaming.

*Reserve:* **AMQP** (zuverlässiges Messaging mit Warteschlangen für die entkoppelte Übertragung) · **SNMP** (Überwachung und Management von Netzwerk- und Gerätezuständen) · **HTTPS/REST** (API-Anbindung von Cloud- und Verwaltungsdiensten).

---

## 9. Portliste zum Auswendiglernen

| Port | Protokoll | | Port | Protokoll |
|------|-----------|---|------|-----------|
| 20/21 | FTP | | 502 | Modbus TCP |
| 22 | SSH / SFTP | | 636 | LDAPS |
| 53 | DNS | | 1883 | MQTT (Klartext) |
| 67/68 | DHCP | | 3389 | RDP |
| 80 | HTTP | | 4840 | OPC UA |
| 123 | NTP | | 5672 | AMQP |
| 161/162 | SNMP / Traps | | 8883 | **MQTT über TLS** |
| 389 | LDAP | | 47808 | BACnet/IP |
| 443 | HTTPS | | 44818 | EtherNet/IP |

---

## 10. Selbsttest

1. Nenne je zwei feldbusorientierte und zwei internetbasierte Protokolle und ordne sie einer Ebene der Automatisierungspyramide zu.
2. Worin unterscheiden sich MQTT und OPC UA hinsichtlich Kommunikationsmuster und Informationsmodell?
3. Was bewirken „Retained Message“ und „Last Will and Testament“ bei MQTT – und warum sind sie ein Verfügbarkeitsargument?
4. Warum ist Modbus TCP ein Sicherheitsrisiko, und welche Maßnahme leitest du daraus ab?
5. Ein Kunde will Zutrittskontrolle (KNX), Klimatechnik (BACnet) und Zähler (Modbus) auf einer Plattform auswerten. Wie lautet dein Architekturvorschlag in einem Satz?

<details>
<summary>Lösungen</summary>

1. **Feldbus:** PROFIBUS (Feldebene), PROFINET (Steuerungsebene, Industrial Ethernet); **internetbasiert:** OPC UA (Steuerungs-/Leitebene), MQTT (Leit-/Unternehmensebene, IoT).
2. **MQTT:** Publish/Subscribe über einen Broker, sehr leichtgewichtig, aber **ohne Semantik** – die Bedeutung eines Topics muss man kennen. **OPC UA:** Client/Server (und Pub/Sub) mit **semantischem Informationsmodell** (Typ, Einheit, Struktur) und integrierter Sicherheit. Häufig kombiniert: OPC UA an der Maschine, MQTT als Transport in die Cloud.
3. **Retained Message:** Der Broker speichert den letzten Wert je Topic; ein neu verbundener Subscriber bekommt sofort den aktuellen Zustand, statt auf den nächsten Sendezyklus zu warten. **LWT:** Ein beim Verbindungsaufbau hinterlegtes Testament, das der Broker automatisch publiziert, wenn die Verbindung unerwartet abbricht – der Ausfall eines Geräts wird dadurch **sofort sichtbar** und alarmierbar.
4. Modbus kennt weder Authentifizierung noch Verschlüsselung: Jeder, der das Netzsegment erreicht, kann Register lesen **und schreiben**, also Steuerbefehle absetzen. Maßnahme: **Segmentierung in eine eigene OT-Zone**, Zugriff ausschließlich über ein Gateway mit Protokoll-Whitelist und Firewall-Conduit; nach oben nur OPC UA bzw. MQTT über TLS.
5. „Die drei Feldprotokolle werden über **Gateways** an ein einheitliches Protokoll (**OPC UA bzw. MQTT über TLS**) angebunden; die Gewerke liegen in einer eigenen **OT-/IoT-Zone**, der **Broker steht in der DMZ**, und die zentrale Leitplattform greift ausschließlich über definierte Conduits darauf zu.“

</details>
