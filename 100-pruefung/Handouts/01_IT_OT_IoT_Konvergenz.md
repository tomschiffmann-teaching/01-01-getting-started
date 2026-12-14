# 01 · IT / OT / IoT – Konvergenz, Gateway & Zonenmodell

> **Vorkommen in den Klausuren:**
> Probeklausur I – PTN (Aufg. 1a–d, 3a–d) · Probeklausur II – CampusTech (Aufg. 1b) & MobilPlus (Aufg. 1b) · Probeklausur III – MediVernetz (Aufg. 1a–c) · IHK 18.03.2026 Titanova (2. Situationsaufgabe, Aufg. 3)
> **Curriculumbezug:** 1.1.1 Analyse der Systemkonfiguration · 1.1.3 Planung erforderlicher Architekturen · 1.3.1–1.3.2 Kopplung der Komponenten · 1.8.1 Möglichkeiten und Risiken

---

## 1. Die drei Welten

```mermaid
flowchart LR
    subgraph OT["OT – Operational Technology"]
        O1[SPS / PLC]
        O2[SCADA / HMI]
        O3[Feldbus, Antriebe, Sensorik]
    end
    subgraph IOT["IoT – Vermittlungsschicht"]
        G[Gateway / Edge Device]
        B[(MQTT-Broker)]
    end
    subgraph IT["IT – Information Technology"]
        I1[Server, Clients, AD]
        I2[ERP / MES / DMS]
        I3[Datenbanken, Cloud]
    end
    O1 --- G
    O2 --- G
    O3 --- G
    G -->|nur definierte Protokolle| B
    B --> I2
    B --> I3
```

**Merksatz für die Klausur:** *IoT ersetzt nichts – IoT ergänzt. Es sitzt zwischen OT und IT, liest aus der OT und liefert an die IT, ohne beide direkt zu koppeln.*

---

## 2. IT vs. OT – der Prioritätenkonflikt

| Dimension | **IT** | **OT** |
|-----------|--------|--------|
| Oberstes Schutzziel | **Vertraulichkeit** (C-I-A) | **Verfügbarkeit** (A-I-C) |
| Lebenszyklus | 3–5 Jahre | **10–30 Jahre** |
| Updates | häufig, geplant, automatisiert | selten, riskant, oft herstellerfreigabepflichtig |
| Protokolle | Standard (TCP/IP, HTTP, LDAP) | herstellerspezifisch, Feldbusse, oft ohne Auth/Krypto |
| Änderung | Normalfall (Change-Prozess) | Ausnahmefall („never touch a running system“) |
| Ausfallfolge | Webserver 10 min offline = ärgerlich | **SPS offline = Produktionsstopp** |
| Dokumentation | vorhanden, gepflegt | häufig „läuft doch“ |

### Der klassische Konflikt (Prüfungsklassiker)
> *Der IT-Admin will patchen. Der OT-Techniker sagt: „Die Maschine läuft seit 12 Jahren – Finger weg.“*

**Beide haben recht:**
- IT-Sicht: ungepatchte Systeme sind Einfallstore, Sicherheitslücken bleiben offen.
- OT-Sicht: jede Änderung ist ein Risiko für den laufenden Betrieb; Kompatibilität ist nicht garantiert, ggf. **Garantie-/Zertifizierungsverlust** (bei Medizingeräten sogar Zulassungsverlust nach MDR).

**Die Prüfungsantwort ist immer die dritte Option:**
> **Entkopplung statt Direktzugriff.** Netzsegmentierung (OT-Netz / IoT-Netz / IT-Netz), ein Gateway als kontrollierter Übergabepunkt, Updates nur auf IoT-/IT-Ebene, kompensatorische Kontrollen (Monitoring, IDS) dort, wo nicht gepatcht werden kann.

**Zwei Merksätze, die fast jede OT-Sicherheitsfrage beantworten:**
- *„Alles, was funkt, gehört nicht ins LAN.“*
- *„Was man nicht patchen kann, muss man isolieren.“*

---

## 3. Warum man Maschinen nicht direkt ans Netz hängt

| Ursache am Gerät | Typische Folge |
|------------------|----------------|
| alte Steuerungen, keine Security-Funktionen | Angriffsfläche ohne Schutz |
| keine Authentifizierung / Klartextprotokolle | Mitlesen & Manipulation von Steuerbefehlen |
| keine Updates möglich / nicht freigegeben | dauerhaft offene Schwachstellen |
| nicht für parallele Anfragen ausgelegt | **Stillstand** durch Überlast eines Auslese-Skripts |
| Herstellerfreigabe an Konfiguration gebunden | **Garantie-/Gewährleistungsverlust** |

> **AFB-III-Argument (3 Punkte wert):** „Ein Direktzugriff per Skript blockiert die Maschinensteuerung, weil viele Anlagen nicht für gleichzeitige Verbindungen ausgelegt sind; ein Gateway entkoppelt die Zugriffe, puffert sie und begrenzt sie auf ein definiertes Protokoll – der Produktionsbetrieb bleibt dadurch unbeeinflusst.“

---

## 4. Das Gateway / Edge Device

**Definition:** Ein Gateway ist ein **Netzwerkknoten zwischen zwei Zonen** – kein Kabeladapter. Es kennt beide Seiten und kontrolliert den Datenfluss.

### Vier Kernaufgaben

```mermaid
flowchart LR
    A[Datenerfassung<br/>Sensorwerte lesen] --> B[Vorverarbeitung<br/>glätten, aggregieren,<br/>Ereignisse erkennen]
    B --> C[Protokollübersetzung<br/>seriell → IP<br/>Feldbus → MQTT<br/>Binär → JSON]
    C --> D[Entkopplung<br/>Puffern, Security-Grenze,<br/>definierte Ports]
```

| Aufgabe | Konkret | Prüfungsformulierung |
|---------|---------|----------------------|
| **Datenerfassung** | Sensorwerte, Zählerstände, Zustände lesen | „erfasst Prozess- und Sensordaten aus der Anlage“ |
| **Vorverarbeitung** | 100 Messwerte/s → Zustand „Maschine läuft“ | „reduziert Datenvolumen und Netzlast durch Aggregation am Edge“ |
| **Protokollübersetzung** | Modbus/BACnet/KNX/Profibus → OPC UA oder MQTT/JSON | „übersetzt heterogene Feldprotokolle in ein einheitliches Protokoll“ |
| **Entkopplung** | Puffert, wenn das IT-Netz 10 s weg ist; erlaubt nur TCP 8883 (MQTT über TLS) Richtung DMZ | „bildet die Security-Grenze und puffert bei Netzausfall“ |

**Typische Hardware:** Raspberry Pi (Kleinstanwendung), Industrie-PC, dediziertes IoT-Gateway, SPS mit OPC-UA-Server.

### Was passiert, wenn das Gateway ausfällt?
| Ebene | Reaktion |
|-------|----------|
| Maschine / OT | **läuft weiter** (autarke lokale Regelung) |
| IT | sieht keine Daten mehr |
| Monitoring | schlägt Alarm (Heartbeat fehlt) |

> Das ist genau das gewünschte Verhalten und ein starkes AFB-III-Argument: **Der Ausfall der Vernetzung darf den Produktionsprozess nicht stoppen.**

---

## 5. Zonenmodell nach IEC 62443 (Zonen & Conduits)

**IEC 62443** ist die Normenreihe für IT-Sicherheit in der industriellen Automatisierung. Kerndenkmodell:

- **Zone** = Bereich mit **ähnlichem Schutzbedarf** (gleiche Asset-Gruppe, gleicher Zweck, gleiches Risiko), mit eigenen Regeln.
- **Conduit** = **kontrollierte Verbindung** zwischen zwei Zonen. Nur dort findet Kommunikation statt – mit Firewall-Regeln, Portfreigaben und Protokollbeschränkungen.

```
┌────────────┐   ┌────────────┐   ┌────────────┐   ┌────────────┐
│  OT-Zone   │   │  IoT-Zone  │   │    DMZ     │   │   IT-Zone  │
│ SPS · HMI  │◄─►│ Sensoren   │◄─►│  Broker    │◄─►│ Server     │
│ Steuerung  │ C │ Gateways   │ C │ Datendreh- │ C │ Clients    │
│            │   │            │   │ scheibe    │   │ ERP/MES    │
└────────────┘   └────────────┘   └────────────┘   └────────────┘
        C = Conduit: Firewall, definierte Ports, Protokoll-Whitelist

  Beispielregel IoT → DMZ:  erlaubt: MQTT/TLS (TCP 8883)   verboten: alles andere
  Beispielregel DMZ → IT:   erlaubt: Weiterverarbeitung    verboten: Rückkanal zur OT
```

**Merksatz:** *Nicht jede Zone darf mit jeder Zone sprechen.* Grundsatz: **Default Deny + Least Privilege.**

### Warum der Broker in die DMZ gehört
- Viele Geräte sprechen **mit ihm**, viele Systeme lesen **von ihm** → zentrale Rolle, hoher Wert für Angreifer.
- Er hat klar definierte Ports → gut per Firewall kontrollierbar.
- Logging und Monitoring lassen sich an einer Stelle zentralisieren.

**Typische Missverständnisse zur DMZ (gern als Falle gefragt):**
| ❌ Falsch | ✔ Richtig |
|-----------|-----------|
| „Einfach ein weiteres VLAN“ | Kontrollierte Zone mit eigenem Regelwerk |
| „Da darf alles rein“ | Strenge, explizite Regeln in beide Richtungen |
| „Braucht keine Firewall“ | Monitoring und Firewall sind **Pflicht** |

---

## 6. Zuordnungsübung (Klassiker)

| System | IT | OT | IoT |
|--------|:--:|:--:|:---:|
| Active Directory | ✔ | | |
| SPS | | ✔ | |
| Raspberry Pi mit Sensor | | | ✔ |
| SCADA-System | | ✔ *(überwacht OT)* | |
| MQTT-Broker | | | ✔ *(Vermittlungsschicht zu IT und OT)* |
| CNC-Fräsmaschine | | ✔ | |
| Patientenmonitor mit Netzwerkanschluss | | ✔ | ✔ *(Medical IoT)* |
| ERP / DMS | ✔ | | |

---

## 7. Branchenvarianten – dieselbe Logik, andere Vokabeln

Die Prüfung tauscht nur die Kulisse. Lerne das Muster, nicht die Branche.

| Fall | „OT“ ist hier | Typische Feldprotokolle | Besonderer Kipppunkt |
|------|---------------|--------------------------|----------------------|
| **Maschinenbau** (PTN, Titanova) | CNC, Roboterzellen, Prüfstände | PROFINET, PROFIBUS, Modbus, OPC UA | Echtzeit, Maschinenrichtlinie/CE |
| **Logistik** (LogiCenter) | Förderanlagen, Hochregallager, FTS | PROFINET, Modbus, WLAN-Roaming | FTS brauchen unterbrechungsfreies Roaming |
| **Gebäude** (CampusTech) | HLK, Zutritt, Beleuchtung, Aufzüge | **BACnet, KNX, Modbus** | Zutritts-/Videodaten = personenbezogen; Laborklima = Personenschutz |
| **Verkehr** (MobilPlus) | Bordrechner, Telematik, Ladesäulen | **ITxPT, VDV-Schnittstellen**, OCPP, Mobilfunk | Funklöcher → Offline-Fähigkeit/Puffer nötig |
| **Klinik** (MediVernetz) | Patientenmonitore, Infusionspumpen, Bildgebung | **HL7, DICOM**, proprietär | Geräte **nicht patchbar** (Zulassung), KRITIS |
| **Streaming** (StreamHub) | – (reine IT) | – | Container-Sicherheit statt OT |

---

## 8. Fertige Prüfungsantworten

### „Erläutern Sie sechs technische Aspekte der Vernetzung von OT mit der zentralen IT“ (AFB II, 12 P.)
1. **Protokollintegration / Gateways** – Heterogene Feldprotokolle (z. B. BACnet, KNX, Modbus) werden über Gateways auf ein einheitliches Protokoll (OPC UA bzw. MQTT) abgebildet, damit die zentrale Plattform alle Gewerke einheitlich verarbeiten kann.
2. **Netzsegmentierung** – Trennung der OT von der Office-IT über VLANs und Firewalls; begrenzt die Angriffsfläche und verhindert laterale Ausbreitung.
3. **Schnittstellen- und Datenpunkt-Mapping** – Einheitliche Benennung und Semantik der Datenpunkte, damit Messwerte zentral vergleichbar und auswertbar sind.
4. **Skalierbarkeit** – Die Architektur muss die große Zahl an Sensoren und künftige Erweiterungen tragen (Adressplan, Broker-Kapazität).
5. **Echtzeitfähigkeit und Bandbreite** – Zeitkritische Steuerbefehle werden per QoS priorisiert; unkritische Massendaten werden am Edge aggregiert.
6. **Verfügbarkeit / Redundanz** – Sicherheitskritische Gewerke müssen bei Ausfall der Zentrale autark weiterlaufen (lokale Autonomiefunktion).
   *(Reserve: Informationssicherheit – Verschlüsselung, Authentifizierung, Zugriffskontrolle; zentrale Leitplattform/Virtualisierung)*

### „Nennen Sie fünf Sicherheitsrisiken, die durch die OT/IT-Vernetzung entstehen“ (AFB I, 5 P.)
- veraltete, nicht patchbare Maschinen-/Gerätesteuerungen
- fehlende Netzsegmentierung zwischen OT und IT (laterale Ausbreitung)
- unverschlüsselte oder veraltete Kommunikationsprotokolle
- Fernwartungszugänge mit Standardpasswörtern
- USB-/Wechselmedien und physischer Zugriff auf Feldgeräte
- *(Reserve: Ransomware/Malware, DoS gegen die Leittechnik, unzureichende Rechtevergabe)*

---

## 9. Selbsttest

1. Nenne drei Gründe (je einer Kategorie zugeordnet), warum ein Gateway besser ist als ein Skript, das die Maschine direkt ausliest.
2. Was ist der Unterschied zwischen einer Zone und einem Conduit nach IEC 62443?
3. Warum steht der MQTT-Broker typischerweise in der DMZ und nicht im IT-Netz?
4. Ein Medizingerät darf herstellerseitig nicht gepatcht werden. Welche zwei kompensatorischen Maßnahmen nennst du – und wie begründest du sie?

<details>
<summary>Lösungen</summary>

1. **Sicherheit:** Schadhafter Code im Skript könnte die Maschine beeinträchtigen; das Gateway beschränkt den Zugriff auf definierte Protokolle. **Stabilität:** Maschinen sind oft nicht für parallele Anfragen ausgelegt – ein hängendes Skript blockiert die Steuerung. **Betrieb:** Das Gateway ist überwachbar und loggt, wer wann auf welche Maschine zugreift. **Wartbarkeit:** Updates betreffen das Gateway, nicht die Maschine.
2. Eine **Zone** bündelt Assets mit gleichem Schutzbedarf und eigenem Regelwerk; ein **Conduit** ist der einzige, kontrollierte Übergang zwischen zwei Zonen, an dem Firewall-Regeln, Portfreigaben und Protokollbeschränkungen greifen.
3. Weil er zentraler Sammelpunkt vieler Geräte **und** Datenquelle vieler IT-Systeme ist. In der DMZ ist er von beiden Seiten nur über definierte Ports erreichbar, ohne dass IoT-Geräte direkt ins IT-Netz sprechen; Logging und Monitoring sind dort zentralisierbar.
4. **Mikrosegmentierung / dediziertes VLAN** – begründet: die Schwachstelle bleibt am Gerät bestehen, die Isolation verhindert aber, dass ein kompromittiertes Gerät sich auf das KIS ausbreitet. **Netzbasierte Anomalieerkennung (IDS)** – begründet: erkennt auffälliges Verhalten dort, wo das Gerät selbst nicht abgesichert werden kann; kompensiert die fehlende Patchbarkeit.

</details>
