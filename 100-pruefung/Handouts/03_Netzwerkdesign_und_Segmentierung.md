# 03 · Netzwerkdesign, Segmentierung & Adressierung

> **Vorkommen in den Klausuren:**
> Probeklausur I – LogiCenter Aufg. 1a (5 P. Anforderungen) und 1b (10 P. Netzwerkdesign-Aspekte) · Probeklausur II – CampusTech/MobilPlus Aufg. 1b · IHK Informationssicherheit Aufg. 5 (Funktionstests der Infrastruktur)
> **Curriculumbezug:** 1.4.4–1.4.6 Netzwerkdesign für Maschinenkommunikation, Echtzeitüberwachung · 1.1.3 Architekturen

---

## 1. Die vier Anforderungen an ein IoT-/OT-Netz

```
┌─────────────────┬─────────────────┬─────────────────┬──────────────────┐
│  Verfügbarkeit  │   Integrität    │    Sicherheit   │  Skalierbarkeit  │
│  (Availability) │   (Integrity)   │    (Security)   │   (Scalability)  │
├─────────────────┼─────────────────┼─────────────────┼──────────────────┤
│ erreichbar &    │ Daten nicht     │ Zugriff         │ 5 → 500 Geräte   │
│ verlässlich     │ manipuliert     │ kontrolliert    │ ohne Chaos       │
├─────────────────┼─────────────────┼─────────────────┼──────────────────┤
│ Redundanz, USV, │ TLS/Signaturen, │ Segmentierung,  │ Adressplan,      │
│ Monitoring,     │ Plausibilitäts- │ ACLs, Firewalls,│ VLAN-Konzept,    │
│ Heartbeat       │ prüfungen       │ 802.1X, NAC     │ Namenskonzept    │
└─────────────────┴─────────────────┴─────────────────┴──────────────────┘
```

**Merksatz:** *In IoT und Industrie gilt: Netzwerkprobleme = Produktionsprobleme.*

### Was bei Netzproblemen konkret passiert (gute AFB-II-Begründungen)
| Störung | Folge im Betrieb |
|---------|------------------|
| Grenzwertmeldung kommt zu spät | Schaden an Anlage oder Produkt |
| Steuerbefehl kommt nicht an | Stillstand der Linie |
| Überlast / Broadcast-Sturm | verzögerte Daten, Timeouts bei Feldgeräten |
| Security Incident | Abschottung ganzer Segmente, Notbetrieb |

### Warum IoT-Geräte „anders“ sind als PCs
- Wenig CPU/RAM → **empfindlich bei Timeouts**
- „Immer da“ → **dauerhafte Verbindungen** statt kurzer Sessions
- **Kein Nutzer klickt „Reconnect“** → Selbstheilung muss automatisch laufen
- Lange Feldlaufzeit → selten patchbar

> **Kernsatz:** *IoT-Geräte müssen Netzwerkprobleme selbst heilen können – Auto-Reconnect, Puffern am Edge, Retained States/Heartbeats und Monitoring sind Pflicht.*

---

## 2. Segmentierung – das Kernprinzip

**Segmentierung** = Aufteilung des Netzwerks in **logische Bereiche mit klaren Grenzen und kontrollierten Übergängen**.

| Werkzeug | Wirkung |
|----------|---------|
| **VLAN** (802.1Q) | logische Trennung auf Layer 2, begrenzt Broadcast-Domänen |
| **Subnetze / Routing** | Trennung auf Layer 3, Übergänge nur über Router/Firewall |
| **Firewall (Default Deny)** | explizite Freigaben, alles andere verboten |
| **ACLs auf Switches** | feingranulare Filter nahe am Gerät |
| **Mikrosegmentierung** | Isolation bis auf Einzelgerät-/Workload-Ebene (z. B. je Medizingerätetyp) |
| **DMZ** | Pufferzone für Systeme, die von beiden Seiten erreichbar sein müssen |
| **802.1X / NAC** | nur authentifizierte Geräte bekommen überhaupt einen Port |

**Grundsatz: Least Privilege im Netzwerk – so viel wie nötig, so wenig wie möglich.**
**Merksatz: Nicht alles darf mit allem reden.**

### Warum Segmentierung im IoT unverzichtbar ist
- IoT bringt **viele neue Geräte** ins Netz. Jedes Gerät ist ein **potenzieller Angriffsvektor** und **zusätzliche Last**.
- Ohne Segmentierung: schwer wartbar, unsicher, unübersichtlich.
- **Ein flaches Netz skaliert nicht** – weder technisch noch organisatorisch.

### Referenzsegmentierung
```
  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
  │ OT-Netz  │───►│ IoT-Netz │───►│   DMZ    │───►│ IT-Netz  │
  │ SPS, HMI │    │ Sensoren │    │ Broker,  │    │ Server,  │
  │ Steuerung│    │ Gateways │    │ Reverse  │    │ Clients, │
  │          │    │          │    │ Proxy    │    │ ERP/DMS  │
  └──────────┘    └──────────┘    └──────────┘    └──────────┘
       ▲               ▲               ▲               ▲
   kein direkter   nur definierte   Logging &    keine direkte
   IT-Zugriff      Protokolle       Monitoring   Route zur OT

  Zusätzlich getrennt: Management-Netz · Gäste-WLAN · Backup-Netz · VoIP
```

**Weitere Segmente, die in Antworten Punkte bringen:** dediziertes **Management-Netz** (Switch-/Firewall-Administration, nie aus dem Office-Netz erreichbar), **Backup-Netz**, **Gäste-WLAN**, **VoIP-VLAN**, bei Kliniken ein **Medical-IoT-VLAN**, bei Logistik ein **FTS-WLAN**.

---

## 3. Die fünf/sechs Netzwerkdesign-Aspekte (Standardantwort, 10–12 P.)

1. **Netzsegmentierung / VLANs** – Trennung von Steuerungs- (OT), Office- (IT) und Gastverkehr; begrenzt Störungen und Angriffsflächen und verhindert laterale Ausbreitung.
2. **Redundante Topologie** – Ring- oder Mesh-Strukturen mit schnellem Failover (RSTP/MRP, Link Aggregation, redundante Uplinks) sichern die Verfügbarkeit der Anlagenkommunikation.
3. **Echtzeit / QoS** – Priorisierung des zeitkritischen Steuerungsverkehrs (FTS, Förderanlagen) gegenüber unkritischem Datenverkehr über DSCP/802.1p-Klassifizierung.
4. **Netzwerksicherheit** – Firewalls mit Default Deny, IDS/IPS, 802.1X-Portauthentifizierung und Verschlüsselung schützen Integrität und Vertraulichkeit.
5. **Monitoring und Management** – kontinuierliche Überwachung von Auslastung, Latenz, Paketverlust und Fehlern (SNMP, NetFlow, Syslog) zur frühzeitigen Störungserkennung.
6. **Drahtlose Anbindung** – WLAN mit **unterbrechungsfreiem Roaming** (802.11r/k/v, überlappende Ausleuchtung) für mobile Systeme wie FTS oder Handscanner; separate SSIDs je Zone.

*Weitere mögliche Aspekte:* Bandbreiten-/Kapazitätsplanung, strukturierte Verkabelung nach aktuellem Standard (Cat 6A/Glasfaser), PoE-Versorgung, Adress- und Namenskonzept, Zeitsynchronisation (NTP/PTP), Interoperabilität der Komponenten.

---

## 4. Verfügbarkeit im Netz: typische Fehlerquellen

```mermaid
flowchart TD
    A[Typische Ausfallursachen im IoT-Netz]
    A --> B[Switch-Reboot / Loop /<br/>STP-Rekonvergenz]
    A --> C["Kabel und Stecker<br/>Industrieumgebung, Vibration"]
    A --> D[WLAN instabil /<br/>Roaming-Abbrüche]
    A --> E[Firewall-Regel falsch /<br/>NAT / TLS-Inspection]
```

### Resilienz-Bausteine, die gute Designs einbauen
| Baustein | Wirkung |
|----------|---------|
| **Auto-Reconnect** | Gerät stellt die Verbindung ohne Nutzereingriff wieder her |
| **Puffern am Edge** | Gateway speichert Messwerte, bis das Backend wieder erreichbar ist – **keine Datenlücke** |
| **Retained States / Heartbeats** | aktueller Zustand sofort verfügbar; Ausbleiben des Heartbeats = Alarm |
| **Monitoring + Alarmierung** | Ausfall wird sichtbar, statt still zu bleiben |
| **Redundante Pfade / USV** | Einzelfehler führt nicht zum Totalausfall |

**Single Point of Failure erkennen:** Switch? Access Point? Broker? Firewall? Uplink? Stromkreis?
> *Beispiel für die Klausur:* „MQTT-Broker 30 Sekunden weg → 300 Geräte betroffen.“ → Broker redundant auslegen (Cluster) und Edge-Pufferung aktivieren.

---

## 5. IP-Adressierung: statisch, DHCP oder Reservation?

**Leitfrage:** *Muss ich dieses Gerät im Fehlerfall, Betrieb oder Monitoring eindeutig wiederfinden können?*
→ **Ja: IP muss stabil sein.** → **Nein: IP darf dynamisch sein.**

| Verfahren | Vorteile | Nachteile | Typische Geräte |
|-----------|----------|-----------|-----------------|
| **Statisch** (am Gerät konfiguriert) | immer erreichbar, referenzierbar in Firewall-Regeln | manueller Aufwand, fehleranfällig (doppelte IPs, Tippfehler), schlechte Skalierung | MQTT-Broker, Datenbank, zentrale Server, Firewalls |
| **DHCP** | automatische Vergabe, weniger Tippfehler, sehr gut skalierbar, schneller Geräteaustausch | IP kann sich ändern → Problem für Monitoring, Logs und Firewall-Regeln | Sensoren, Aktoren, einfache IoT-Devices, Testgeräte |
| **DHCP-Reservation** ⭐ | feste IP **wie statisch**, aber **zentral verwaltet** (MAC → IP), keine Konfiguration am Gerät, sehr gut skalierbar | DHCP-Server wird kritisch (redundant auslegen!) | **Gateways**, wichtige Sensoren, alles mit Monitoring/Alarmen/Dokumentation |

**Empfehlungstabelle (auswendig lernen):**

| Gerätetyp | Empfehlung |
|-----------|-----------|
| MQTT-Broker | statische IP |
| Datenbank / zentraler Server | statische IP |
| **Gateway** | **DHCP-Reservation** |
| Sensor | DHCP |
| Aktor | DHCP |
| Testgerät | DHCP |

> **Merksatz:** *Alles, worauf andere zeigen, braucht eine feste Adresse.* Und: *DHCP-Reservations sind im IoT meist die beste Lösung – feste IP wie statisch, zentrale Verwaltung wie DHCP.*
> **Merksatz 2:** *IP-Chaos = Betriebshölle. Wer die IP nicht kennt, findet den Fehler nicht.*

---

## 6. Namenskonzept – Debugging beginnt beim Namen

**Naming ist Betrieb, nicht Kosmetik.** Logs, Monitoring und Support brauchen wiedererkennbare Bezeichner.

**Schema:** `<funktion>-<typ>-<ort>-<nummer>`
```
iot-gw-line1-01        → IoT-Gateway, Linie 1, Gerät 1
sensor-temp-halle2-03  → Temperatursensor, Halle 2, Gerät 3
srv-mqtt-dmz-01        → MQTT-Broker in der DMZ
```

**Wo der Name durchgängig hinterlegt wird:**
```mermaid
flowchart LR
    A[Hostname<br/>auf dem Gerät] --> B[DHCP-Reservation<br/>mit Name]
    B --> C[DNS-Eintrag]
    C --> D[Anwendung/Monitoring<br/>nutzt den Namen konsequent]
```

**Vorteile:** schnellere Fehlersuche, saubere Skalierung, eindeutige Alarme, weniger Tickets.

---

## 7. Office-Netz vs. IoT-Netz – warum keine Mischung

| | Office-Netz | IoT-/OT-Netz |
|---|-------------|--------------|
| Teilnehmer | viele Clients, Drucker, Gäste | wenige, aber dauerhaft verbundene Geräte |
| Verkehr | stoßweise, viel Broadcast | stetig, planbar, kleinvolumig |
| Toleranz | Nutzer klickt neu | Gerät verliert Daten oder stoppt |
| Änderungen | häufig | selten, geplant |

> *Beispiel für die Klausur:* Ein Broadcast-Sturm durch ein defektes Druckerinterface lässt IoT-Clients ihre Broker-Verbindung verlieren – im Office fällt das kaum auf, in der Produktion bedeutet es Datenlücken und Alarme.

---

## 8. Sicherheits-Mindestset im Netzwerkdesign

1. **Segmentierung + Firewall mit Default Deny**
2. **Separate WLANs/SSIDs je Zone**, WPA3-Enterprise mit 802.1X statt Pre-Shared Key
3. **Monitoring** – Anomalien sichtbar machen (IDS, NetFlow, Syslog/SIEM)
4. **Asset-Übersicht** – *„Was hängt überhaupt im Netz?“* (Inventar/CMDB, Discovery)
5. **Sichere Fernwartung** – Jumphost/VPN mit MFA statt offener Portfreigabe
6. **Management-Netz getrennt**, Standardpasswörter geändert, Firmware gepflegt

> Regulatorischer Aufhänger: **NIS-2** hebt die Anforderungen an Cybersicherheit in kritischen Sektoren an; das BSI beschreibt weiterhin eine angespannte Bedrohungslage. **Segmentierung ist Standardmaßnahme, kein Luxus.**

### Die vier typischen Fehler
| Fehler | Warum er schmerzt |
|--------|-------------------|
| „Gateway einfach ins LAN“ | hebt die Zonentrennung auf; der Übergabepunkt wird zum Einfallstor |
| „Ist doch nur ein Sensor“ | jedes Gerät ist Angriffsvektor und Last; 500 „nur Sensoren“ sind ein Netz |
| „Firewall machen wir später“ | Nachrüsten im Produktivbetrieb erfordert Wartungsfenster und ist teuer |
| „Broadcast stört nicht“ | in flachen Netzen genau die Ursache sporadischer Verbindungsabbrüche |

**Merkkette: Planen → Dokumentieren → Trennen → Überwachen.**

---

## 9. Funktionstests der Netzinfrastruktur (Integration eines neuen Standorts)

Aus der IHK-Klausur Informationssicherheit, Aufgabe 5 – jeweils **Ziel · Inhalte · erwartetes Ergebnis**:

| Test | Ziel | Inhalte | Erwartetes Ergebnis |
|------|------|---------|---------------------|
| **Konnektivitätstest (L2/L3)** | Standort korrekt angebunden | Ping zu zentralen Systemen, Traceroute/Routing, VLAN-Zuweisungen, MTU-Test | logisch erreichbar, keine Paketverluste, korrekte Segmentierung |
| **VPN-/WAN-Tunnel-Test** | gesicherte Standortkopplung | Tunnelaufbau, Verschlüsselungsparameter, Failover auf Backup-Leitung | Tunnel stabil, Failover < definierter Zeit |
| **Authentifizierung/Berechtigung** | Anmeldung funktioniert | AD/LDAP/RADIUS-Anbindung, Gruppenrechte, 802.1X | Anmeldung nur mit korrekten Rechten, Fehlversuche protokolliert |
| **DHCP-/DNS-Funktionsprüfung** | Adress- und Namensauflösung | Lease-Vergabe, Reservations, Forward-/Reverse-Auflösung | Geräte erhalten korrekte Adressen und sind per Name erreichbar |
| **Firewall-/Segmentierungsprüfung** | Regelwerk wirkt | erlaubte Verbindungen prüfen, **verbotene explizit testen** | erlaubte Ports offen, alle anderen geblockt und geloggt |
| **Applikations-/Service-Test** | Fachanwendungen laufen | Zugriff auf ERP/DMS/Leitsystem, Schnittstellen | Dienste funktional, Antwortzeiten im SLA |
| **Security-/Compliance-Test** | Sicherheitsniveau nachgewiesen | Schwachstellenscan, Penetrationstest, Härtungsprüfung | keine kritischen Findings, Abweichungen dokumentiert |
| **Backup-/Recovery-Test** | Wiederherstellbarkeit belegt | Restore einer Referenzsicherung | RTO/RPO eingehalten, Daten vollständig |
| **Last-/Stresstest** | Kapazität ausreichend | Lastspitzen simulieren | keine Paketverluste, Latenz stabil |

---

## 10. Case Study: Produktionshalle mit 3 Linien à 5 Maschinen

| Variante | Design | Bewertung |
|----------|--------|-----------|
| ❌ Schlecht | alles in einem flachen Netz | unübersichtlich, riskant, jede Störung wirkt überall, keine Fehlereingrenzung |
| ✅ Gut | **IoT-VLAN + je Linie ein Gateway + zentraler Broker in der DMZ + definierte Übergänge** | stabil, wartbar, skalierbar; Ausfall eines Gateways trifft nur eine Linie |

---

## 11. Selbsttest

1. Nenne fünf Anforderungen an die Netzarchitektur eines automatisierten Logistikzentrums.
2. Welche IP-Vergabe wählst du für Gateway, MQTT-Broker und Temperatursensor – jeweils mit Begründung?
3. Was ist ein Conduit, und welche konkrete Firewall-Regel formulierst du zwischen IoT-Zone und DMZ?
4. Warum reicht es nicht, den Steuerungsverkehr nur zu segmentieren – welche zweite Maßnahme braucht ein FTS-Netz?
5. Ein Sensor ist im Monitoring „unbekanntes Gerät 10.20.1.87“. Welche zwei Konzepte hättest du vorher gebraucht?

<details>
<summary>Lösungen</summary>

1. Hohe Verfügbarkeit/Redundanz · Echtzeitfähigkeit und geringe Latenz (FTS, Steuerung) · Segmentierung (OT/IT/Gast) · Skalierbarkeit für wachsende Anlagen · Sicherheit (Zugriffskontrolle, Verschlüsselung) · ausreichende Bandbreite · Interoperabilität.
2. **Broker: statisch** – zentraler Dienst, auf den alle zeigen und der in Firewall-Regeln referenziert wird. **Gateway: DHCP-Reservation** – feste, wiedererkennbare Adresse für Monitoring und Alarme, aber zentral verwaltbar und ohne Konfiguration am Gerät. **Sensor: DHCP** – viele Geräte, häufiger Austausch, keine Admin-GUI.
3. Ein **Conduit** ist der kontrollierte Übergang zwischen zwei Zonen. Regel: *„IoT-Zone → DMZ: erlaubt TCP 8883 (MQTT über TLS) zum Broker; alles andere verboten und geloggt. Kein Rückkanal DMZ → OT.“*
4. Zusätzlich **QoS/Priorisierung** des zeitkritischen Steuerungsverkehrs sowie **unterbrechungsfreies WLAN-Roaming** (802.11r) mit überlappender Ausleuchtung – Segmentierung allein verhindert keine Latenzspitzen und keine Roaming-Abbrüche.
5. Ein **Adress-/IP-Konzept mit DHCP-Reservation** und ein **Namenskonzept**, das über Hostname → DHCP-Reservation → DNS → Monitoring durchgezogen wird. Ergänzend eine gepflegte **Asset-Übersicht/CMDB**.

</details>
