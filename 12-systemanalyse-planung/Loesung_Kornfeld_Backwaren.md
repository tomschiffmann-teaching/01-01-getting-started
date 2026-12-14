# Lösung: Soll-Ist-Analyse – Kornfeld Backwaren GmbH

> Zur Aufgabe: [Aufgabe_Kornfeld_Backwaren.md](./Aufgabe_Kornfeld_Backwaren.md)
>
> Das ist eine **Musterlösung**. Bei Aufgabe 2, 4, 6 und 7 sind auch andere Antworten richtig, wenn sie
> sauber am Fall begründet sind. Bei Aufgabe 1c und 3 zählt der **Rechenweg** mit.

---

## Aufgabe 1 – Ist-Analyse (18 P.)

### a) Zuordnung zu den fünf Bereichen (10 P.)

| Bereich | Befunde (Quelle) |
|---|---|
| **Hardware** | 3 ESXi-Hosts von 2016, Support abgelaufen (A3) · SAN nur 8 TB, **86 % belegt**, RAID 5 (A3/A4) · Backup-NAS **im selben Raum** wie die Server (A2/A3) · Serverraum im **Keller**, Hochwassergefahr (A2) · USV nur 15 min, **kein Notstrom** (A3) · RAM-Spitzen 94 %, CPU 91 % (A4) |
| **Software** | Windows Server 2012 R2, SQL Server 2014, Exchange 2016, ESXi 6.7: alle **ohne Support** (A3) · Leitstand-PC mit **Windows 7** (A3) · 90 Clients mit Windows 10 (Support abgelaufen) · Firmware der Ofen-SPS unbekannt · Bestellungen per **Excel + Mail** (A2) |
| **Netzwerk** | **Flaches Netz ohne VLANs**, Produktion und Büro im selben Netz (A2/A5) · **ein Provider**, 100/40 Mbit/s, Download-Spitze 92 % (A3/A4) · Filialen DSL 16/**2** Mbit/s ohne Backup (A3) · Fernwartung per **TeamViewer ohne Kontrolle** (A2) · Firewall-Support endet 07/2026 |
| **Prozesse** | Bestellungen werden **manuell abgetippt**, oft erst 19:30 fertig (A2) · HACCP auf **Papier** (A2) · **Restore seit 2 Jahren nicht getestet** (A2) · Notfallprozess beim WaWi-Ausfall: Telefon (A2) · Kein geregelter Zugriff auf Rezepturen (A2) |
| **Dokumentation** | Anbindung der Ofensteuerung **nur im Kopf des IT-Leiters** (A2) · Firmware-Stände unbekannt · Keine Notfallhandbücher erkennbar · Netzplan nur grob |

> Bewertung: 2 P. pro Bereich bei mindestens zwei passenden Befunden.

### b) Werkzeuge (3 P.)

| Bereich | Werkzeug | Begründung |
|---|---|---|
| Hardware | **Lansweeper** (oder Matrix42, OCS Inventory NG) | Inventarisiert automatisch Server, Clients und Garantie-/Support-Daten. Die Liste in A3 stammt schon daher, sie muss aber um die Produktion (SPS) ergänzt werden. |
| Software | **Microsoft Intune** bzw. **Baramundi** (oder GLPI + FusionInventory) | Zeigt OS-Versionen und Patchstand aller Clients. Damit lassen sich Windows 10 und Windows 7 finden und später auch automatisch aktualisieren. |
| Netzwerk | **Zabbix** (läuft schon) + **Nmap** / **Wireshark** | Zabbix liefert die Auslastung. Mit Nmap findet man unbekannte Geräte im flachen Netz (z. B. SPS, TeamViewer-Ports), Wireshark zeigt, wer mit den Öfen spricht. |

### c) Verfügbarkeit der WaWi (5 P.)

```
Stunden pro Jahr:     365 × 24                     = 8.760 h
Ausfall:                                           =     9 h
Verfügbarkeit:        (8.760 − 9) : 8.760          = 0,99897  → 99,897 %

Erlaubter Ausfall bei 99,9 %:
                      8.760 h × (1 − 0,999)        = 8,76 h  ≈ 8 h 46 min
```

➡ **99,897 % < 99,9 %.** Das SLA wäre (knapp) **nicht erfüllt**.
Viel wichtiger ist aber, **wann** der Ausfall passiert: 9 Stunden ab 18:00 treffen genau die
Bestell- und Planungsphase. Ein Ausfall von 9 h an einem Sonntagvormittag wäre fast egal.
**Die Prozentzahl allein sagt wenig. Entscheidend ist das Zeitfenster des kritischen Prozesses.**

---

## Aufgabe 2 – Soll-Konzept und Gap-Analyse (16 P.)

### a) Anforderungen (8 P.)

**Funktional** (*was* das System können soll):

1. Filialen bestellen **digital über eine App**, die Bestellungen landen ohne Abtippen in der WaWi.
2. Die WaWi erzeugt die **Produktionspläne automatisch bis 21:30** und überträgt die Ofenprogramme an die SPS.
3. Die **Kühltemperaturen** werden alle 5 min automatisch erfasst, bei Überschreitung gibt es einen **Alarm**.
4. Die **Kasse** arbeitet cloudbasiert und kann bei Internetausfall **offline** verkaufen und später synchronisieren.
5. *(weitere)* Click & Collect-Bestellungen fließen in die Produktionsplanung ein · M365 für Mail/Teams/Dateien.

**Nicht-funktional** (*wie gut* das System sein soll):

1. **Verfügbarkeit:** WaWi im Zeitfenster 16:00–05:00 hochverfügbar (RTO ≤ 1 h, siehe Aufgabe 5).
2. **Skalierbarkeit:** +15 Filialen ohne Umbau, Planungshorizont 5 Jahre.
3. **Sicherheit / Vertraulichkeit:** Rezepturen nur für berechtigte Personen, Produktion vom Büro getrennt.
4. **Revisionssicherheit:** HACCP-Daten 2 Jahre lückenlos und unveränderbar aufbewahren.
5. *(weitere)* **Wartbarkeit:** Betrieb muss auch von 2 Admins oder einer Vertretung leistbar sein (Doku, Automatisierung) · **Performance:** Produktionsplanung ohne CPU-Engpass.

### b) Gap-Tabelle (8 P.)

| Thema | Ist | Soll | Gap |
|---|---|---|---|
| Bestellprozess | Excel per Mail, manuell abgetippt, bis 19:30 | Bestell-App mit WaWi-Schnittstelle, 18:00 fertig | App + Schnittstelle + Schulung der Filialen |
| Server-Hardware | 2016, kein Support, CPU 91 %, RAM 94 % | aktuelle Hosts mit Reserve, Support 5 Jahre | Neubeschaffung Virtualisierungs-Cluster |
| Speicher | 8 TB, 86 % voll, RAID 5 | ≥ 24,8 TB netto (Aufg. 3a), RAID 6 | neues Storage |
| Software | Server 2012 R2, SQL 2014, Exchange 2016, Win 7/10 | unterstützte Versionen, Exchange Online (M365) | Migration + Upgrade aller Systeme |
| Internet Zentrale | 100/40 Mbit/s, 1 Provider | ≥ 351 Mbit/s symmetrisch, 2 Provider (Aufg. 3b) | Glasfaser + Zweitleitung |
| Netzsegmentierung | flaches Netz, TeamViewer bei Öfen | VLANs/Zonen: Server, Büro, Produktion (OT), Gäste; kontrollierter Fernwartungszugang | VLAN-Konzept, Firewall-Regeln, Jump-Host |
| Backup | NAS im selben Raum, Restore ungetestet | 3-2-1, Kopie außer Haus/Cloud, regelmäßiger Restore-Test | Offsite-Backup + Testprozess |
| Serverraum / Strom | Keller, USV 15 min, kein Notstrom | hochwassersicher (OG oder Colocation), USV + Notstrom | Umzug/Colocation, Notstromaggregat |
| HACCP | Papierliste, 2 × täglich | Sensoren alle 5 min, Alarm, 2 Jahre Archiv | Sensoren + Gateway + Plattform |
| Kasse Filiale | lokal, Upload 20:00 | Cloud-Kasse, offline-fähig | Kassensystem + LTE-/5G-Backup |
| Dokumentation | im Kopf des IT-Leiters | Wiki/Confluence, Betriebshandbuch, IaC | Doku-Projekt, Doku-Pflicht |
| Rezepturen | Word-Dateien, jeder hat Zugriff | Rechtekonzept, Verschlüsselung, Protokollierung | Berechtigungskonzept |

---

## Aufgabe 3 – Grobschätzung (24 P.)

Schema aus den Folien: **aktueller Bedarf → + Wachstumsquote → + Puffer**

### a) Speicher (7 P.)

```
Aktuell belegt:                                     6,9 TB
Wachstum aus Monitoring: 150 GB × 60 Monate       = 9,0 TB
Bedarf nach 5 Jahren (Trend):  6,9 + 9,0          = 15,9 TB

+ Wachstumsquote 20 % (Filialen, HACCP, Bestellungen):
                               15,9 × 1,20        = 19,08 TB
+ Puffer 30 %:                 19,08 × 1,30       ≈ 24,8 TB netto
```

**RAID 6 aus 8 × 4 TB:** Bei RAID 6 gehen **2 Platten** für die Parität weg.

```
(8 − 2) × 4 TB = 24 TB netto   <   24,8 TB benötigt   →  reicht NICHT
```

**Vorschläge (einer reicht):**

| Variante | Netto | Bewertung |
|---|---|---|
| RAID 6 aus **8 × 6 TB** | (8 − 2) × 6 = **36 TB** | ✔ ausreichend, Reserve für Snapshots |
| RAID 6 aus **10 × 4 TB** | (10 − 2) × 4 = **32 TB** | ✔ ausreichend, mehr Spindeln = mehr Leistung |

> **Diskussionspunkt (Zusatz):** Durch den Umstieg auf M365 wandern Postfächer (Exchange) und Teile des
> Fileservers (SharePoint/OneDrive) in die Cloud. Der lokale Bedarf sinkt dann. In der Grobschätzung
> rechnet man trotzdem mit dem höheren Wert, also **lieber zu viel als zu wenig**.

### b) Internetanschluss Zentrale, tagsüber (6 P.)

```
Verwaltung:  120 MA × 50 % gleichzeitig × 3 Mbit/s     = 180 Mbit/s
Filialen:     45 Filialen × 1 Mbit/s                   =  45 Mbit/s
Webshop:      extern gehostet                          =   0 Mbit/s  (Falle!)
─────────────────────────────────────────────────────────────────────
Aktueller Bedarf:                                        225 Mbit/s

+ Wachstumsquote 20 %:   225 × 1,20                    = 270 Mbit/s
+ Puffer 30 %:           270 × 1,30                    ≈ 351 Mbit/s
```

**Bewertung des Ist-Anschlusses (100/40 Mbit/s):**

- Download: 351 Mbit/s nötig, 100 vorhanden → **3,5-mal zu klein**
- Upload: Teams-Video ist **symmetrisch**, also auch ~351 Mbit/s Upload nötig, 40 vorhanden → **fast 9-mal zu klein**
- Schon heute liegt die Spitze bei 92 Mbit/s, also **92 % Auslastung**, und das noch **ohne** M365

➡ **Soll:** Glasfaser **500 Mbit/s symmetrisch** (oder 1 Gbit/s) + **zweiter Provider** (z. B. zweite
Glasfaser oder 5G-Router). Grund: Nach dem Umstieg auf M365 und Cloud-Kasse hängt die ganze Firma am Internet.

### c) Offsite-Backup, nachts (5 P.)

```
Datenmenge:   250 GB × 8                          = 2.000 Gbit
Zeitfenster:  00:00–05:00 = 5 h × 3.600           = 18.000 s

Mit aktuellem Upload (40 Mbit/s = 0,04 Gbit/s):
              2.000 Gbit : 0,04 Gbit/s            = 50.000 s  ≈ 13,9 h (bei 100 %)
              13,9 h : 0,7                        ≈ 19,8 h    (realistisch)
              → passt NICHT ins 5-h-Fenster ✗

Benötigter Upload:
              2.000 Gbit : 18.000 s               ≈ 0,111 Gbit/s = 111 Mbit/s (bei 100 %)
              111 Mbit/s : 0,7                    ≈ 159 Mbit/s  (realistisch)

Gegenprobe mit Soll-Anschluss 500 Mbit/s symmetrisch:
              2.000 Gbit : 0,5 Gbit/s             = 4.000 s ≈ 67 min
              67 min : 0,7                        ≈ 95 min ✔
```

➡ Mit dem Soll-Anschluss aus 3b ist das Offsite-Backup **in rund 1,5 h** erledigt. Damit bleibt
genug Reserve, falls an einem Tag mehr Änderungen anfallen.

### d) Filialen (6 P.)

**Nächtlicher Download:**

```
1,5 GB × 8                          = 12 Gbit
12 Gbit : 0,016 Gbit/s              = 750 s  = 12,5 min (bei 100 %)
12,5 min : 0,7                      ≈ 17,9 min           (realistisch)
→ deutlich unter 60 min ✔
```

**HACCP-Datenmenge (nach Expansion, 2 Jahre):**

```
Messungen pro Sensor/Tag:   24 h × 60 min : 5 min        = 288
Sensoren:                   60 Filialen × 3              = 180
Messungen pro Tag:          180 × 288                    = 51.840
Datenmenge pro Tag:         51.840 × 200 Byte            = 10.368.000 Byte ≈ 10,4 MB
Aufbewahrung 2 Jahre:       10,4 MB × 730 Tage           ≈ 7,6 GB
```

**Folgerung:**

- Die **Bandbreite** der Filialen reicht. Das Problem ist **nicht die Leitung, sondern die Verfügbarkeit**:
  Es gibt nur eine DSL-Leitung, und die Cloud-Kasse braucht Internet.
  → **Offline-fähige Kasse** + **LTE/5G-Backup-Router** pro Filiale.
- HACCP sind **sehr kleine Daten** (~7,6 GB). Der Speicher ist nicht das Problem, aber die Daten müssen
  **lückenlos** und **revisionssicher** sein (Lebensmittelkontrolle!). Deshalb sollte das Sensor-Gateway
  in der Filiale bei Internetausfall **puffern (Store & Forward)** und später nachliefern.
- Ähnlich wie beim Windpark (Team 2): **kleine Datenmengen, aber hohe Anforderungen an Zuverlässigkeit.**

---

## Aufgabe 4 – Architektur (12 P.)

### a) Entscheidung: **Hybrid** (8 P.)

| Kriterium | Bewertung am Fall | Richtung |
|---|---|---|
| **Echtzeit / Latenz** | Die Ofen-SPS müssen in der Nacht unabhängig vom Internet laufen. Ein Cloud-Round-Trip darf die Produktion nicht stoppen. | **lokal (On-Premise)** |
| **Verfügbarkeit** | Die WaWi ist im Fenster 18:00–22:00 geschäftskritisch (105.000 € pro Nacht). Sie muss lokal laufen und darf nicht von einem einzigen Provider abhängen. Kassen und HACCP müssen in der Filiale autark weiterarbeiten. | **lokal + Edge in der Filiale** |
| **Datenschutz / Geheimhaltung** | Rezepturen sind Betriebsgeheimnis. Sie sollen in kontrollierter Haltung bleiben (eigene Systeme bzw. EU-Rechenzentrum). Kassendaten enthalten ggf. Zahlungsdaten. | **lokal / EU-Cloud** |
| **Skalierbarkeit** | +15 Filialen, Webshop mit Lastspitzen (z. B. Ostern). Kasse, Webshop und HACCP-Plattform lassen sich in der Cloud ohne neue Hardware erweitern. | **Cloud** |
| **Personal / Wartbarkeit** | Nur 2 Admins: Mail, Office, Kasse und Webshop als SaaS entlasten das Team. Patchen und Betrieb übernimmt der Anbieter. | **Cloud (SaaS)** |
| **Kosten** | CapEx für Server nur dort, wo nötig (WaWi, Produktion); Rest als OpEx. | **gemischt** |

➡ **Empfehlung Hybrid:** Produktionskritische Systeme (WaWi, Produktionsplanung, Ofensteuerung) bleiben
**zentral on-premise**, aber hochverfügbar und hochwassersicher. Standardanwendungen (M365, Kasse,
Webshop, HACCP-Plattform) laufen als **Cloud/SaaS**. In den Filialen sorgen **Edge-Funktionen**
(Offline-Kasse, Sensor-Puffer) für Autarkie.

> Begriffe auseinanderhalten: **zentral/dezentral/hybrid** = *wo verarbeitet wird*.
> **On-Premise/Cloud/Hybrid** = *wo die Systeme stehen und wer sie betreibt*.

### b) Betriebsort je System (4 P.)

| System | Betriebsort | Begründung |
|---|---|---|
| WaWi / Produktionsplanung | **On-Premise** (Cluster, ggf. 2. Brandabschnitt) | geschäftskritisch, muss auch ohne Internet laufen |
| Ofensteuerung (SPS + Leitstand) | **On-Premise, eigenes OT-Segment** | Echtzeit, Sicherheit, Herstellerabhängigkeit |
| Mail / Office | **Cloud (M365)** | entlastet Admins, Exchange 2016 ohne Support |
| Kasse | **Cloud mit Offline-Modus in der Filiale** | Vorgabe GF, skaliert mit neuen Filialen |
| HACCP-Daten | **Cloud-Plattform + Puffer im Filial-Gateway** | kleine Daten, Alarmierung, Archiv |
| Webshop | **Cloud (extern)** | Vorgabe, Lastspitzen |
| Backup | **lokal + Cloud/zweiter Standort** | 3-2-1-Regel |
| Rezepturen | **On-Premise**, verschlüsselt, Rechtekonzept | Betriebsgeheimnis, Schutz vor Spionage |

---

## Aufgabe 5 – Disaster Recovery (18 P.)

### a) RPO und RTO (4 P.)

| Begriff | Bedeutung | Beispiel Kornfeld |
|---|---|---|
| **RPO** (*Recovery Point Objective*) | Wie viele Daten dürfen **maximal verloren** gehen? (Zeitraum zwischen letzter Sicherung und Ausfall) | Fällt die WaWi um 18:15 aus, dürfen **keine Bestellungen** des Tages verloren gehen. Sonst wird falsch produziert. → RPO ≤ 15 min, besser fast 0 |
| **RTO** (*Recovery Time Objective*) | Wie lange darf es **maximal dauern**, bis das System wieder läuft? | Die Pläne müssen bis 21:30 stehen, die Planung braucht ca. 1 h → WaWi muss spätestens um **ca. 20:30** wieder laufen → RTO ≤ 1–2 h |

> **Merke:** RPO schaut **zurück** (Datenverlust), RTO schaut **nach vorne** (Ausfallzeit).

### b) DR-Tabelle (10 P.)

| Szenario | Auswirkung | Maßnahme | RPO / RTO |
|---|---|---|---|
| **1. Stromausfall 3 h** ab 20:00 | USV hält nur 15 min → Server gehen hart aus, **Produktionsplanung um 21:30 nicht fertig**, Öfen starten nicht → Schaden ~105.000 € | **Notstromaggregat** für Serverraum **und** Produktion, USV überbrückt bis zum Anlauf (< 1 min); Server fahren bei längerem Ausfall kontrolliert herunter | RPO 0 / RTO < 5 min (mit Notstrom) |
| **2. DB-/Storage-Ausfall** 18:15 | Bestellungen des Tages weg oder nicht erreichbar → keine Planung | **SQL-Hochverfügbarkeit** (z. B. Always On / Replikation auf zweiten Host), Transaktionslog-Backup alle 15 min, Storage mit RAID 6 + Hersteller-Support | RPO ≤ 15 min (mit Replikation ~0) / RTO ≤ 1 h |
| **3. ISP-Ausfall Zentrale** | Ohne Internet kein M365, keine Filial-Bestellungen per VPN, keine Kassen-Synchronisation | **Zweiter Provider** (andere Technik/Trasse, z. B. Glasfaser + 5G), automatisches Failover an der Firewall | RPO 0 / RTO < 5 min |
| **4. Wassereinbruch Serverraum** | Server, SAN **und** Backup-NAS gleichzeitig zerstört → **Totalverlust**, mehrere Tage keine Produktion | Serverraum **aus dem Keller verlegen** (OG) oder **Colocation**; Backup **außer Haus/Cloud**; Wassermelder mit Alarm; Wiederanlauf-Plan | RPO 24 h (Offsite-Backup) bzw. ≤ 15 min mit Replikation / RTO ≤ 24 h |
| **5. Internetausfall Filiale** | Cloud-Kasse ohne Verbindung, Bestellung nicht möglich, HACCP-Werte kommen nicht an | **Offline-Modus der Kasse**, **LTE/5G-Backup-Router**, Sensor-Gateway puffert, Notfall: Bestellung per Telefon | RPO 0 (wird nachgeliefert) / RTO < 5 min (LTE) |

### c) Backup nach 3-2-1-Regel (4 P.)

**3-2-1:** **3** Kopien der Daten · auf **2** verschiedenen Medien · **1** Kopie außer Haus (Offsite).

| Regel | Ist | erfüllt? |
|---|---|---|
| 3 Kopien | Original + NAS = 2 | ✗ |
| 2 Medien | SAN + NAS (Festplatten) – grenzwertig | ~ |
| 1 außer Haus | NAS steht **im selben Raum** | ✗ |
| *Zusatz:* Restore getestet | seit 2 Jahren nicht | ✗ |

**Verbesserung:**

- Zusätzliche Kopie in die **Cloud** bzw. in ein zweites Rechenzentrum (machbar mit Upload aus Aufg. 3c)
- **Unveränderbares Backup** (Immutable/WORM) gegen Ransomware
- **Regelmäßige Restore-Tests** (z. B. quartalsweise) mit Protokoll
- Backup-NAS in einen **anderen Brandabschnitt** und **nicht in den Keller**
- *(Erweitert: 3-2-1-1-0: + 1 Kopie offline/immutable, 0 Fehler beim Restore-Test)*

---

## Aufgabe 6 – Sicherheit und Monitoring (8 P.)

### a) Bedrohungen und Maßnahmen (6 P.)

| Bedrohung | Bezug zum Fall | Schutzmaßnahme |
|---|---|---|
| **Wirtschaftsspionage** | Rezepturen als Word-Dateien, jeder hat Zugriff | Berechtigungskonzept (Need-to-know), Verschlüsselung, Zugriffsprotokollierung, ggf. DLP |
| **Sabotage der Produktion** | Ofen-SPS im Büronetz, Hersteller per TeamViewer jederzeit drin | **OT-Segment** mit Firewall, Fernwartung nur über **Jump-Host mit MFA** und Freigabe, Protokollierung |
| **Ransomware** | Veraltete Systeme ohne Patches, Backup im selben Netz/Raum | Patch-Management (Intune), Upgrade der Altsysteme, Immutable Backup offsite, MFA |
| *(weitere)* **Wissensverlust / Personalausfall** | Ofen-Anbindung nur im Kopf des IT-Leiters | Doku-Pflicht (Wiki), IaC, Vertretungsregel |
| *(weitere)* **Elementarschaden** | Serverraum im Keller, Starkregen 2021 | Standortwechsel, Wassermelder, Offsite-Backup |

### b) Monitoring-Werte (2 P.)

| Wert | Schwellwert (Beispiel) |
|---|---|
| Auslastung Internet Zentrale (beide Provider) | Warnung > 70 %, kritisch > 85 % |
| Status Backup-Jobs + letzter Restore-Test | jeder fehlgeschlagene Job = Alarm |
| Belegung Storage | Warnung > 75 %, kritisch > 85 % |
| Kühltemperatur je Sensor (HACCP) | Alarm > 7 °C für länger als 15 min |
| Laufzeit Produktionsplanung | Alarm, wenn um 21:15 nicht fertig |
| Replikationsverzögerung SQL | Alarm > 5 min |
| Erreichbarkeit Filial-Router / LTE-Failover aktiv | Alarm bei Failover > 30 min |

---

## Aufgabe 7 – Maßnahmenplan (4 P.)

| Prio | Maßnahme | Warum jetzt? |
|---|---|---|
| **1 – sofort** | **Offsite-Backup + Restore-Test**, Segmentierung der Produktion (OT-VLAN), TeamViewer ersetzen, Wassermelder, **Doku der Ofen-Anbindung** | Schützt vor **Totalverlust** (Wasser, Ransomware) und Sabotage. Günstig und schnell umsetzbar, **Voraussetzung** für alle weiteren Migrationen (ohne funktionierendes Backup keine Migration!) |
| **2 – kurzfristig (≤ 6 Monate)** | Glasfaser + Zweitprovider, neues Cluster + Storage (36 TB) an hochwassersicherem Ort, Notstrom, Upgrade WaWi/SQL/Server, M365-Migration | Behebt **Engpässe und fehlenden Support**, schafft Basis für Cloud-Dienste |
| **3 – mittelfristig (≤ 2 Jahre)** | Bestell-App, Cloud-Kasse + LTE-Backup, HACCP-Sensorik, Webshop, Rollout neue Filialen per IaC | Ändert die **Geschäftsprozesse**. Braucht stabile Basis aus Prio 1 und 2 |

**Begründung Priorität 1:** Das größte Risiko ist nicht die Performance, sondern der **Totalverlust**:
Server **und** Backup stehen im hochwassergefährdeten Keller, der Restore ist ungetestet und die
Produktion ist ungeschützt im Büronetz. Ein einziger Vorfall kostet **mindestens 105.000 € pro Nacht**,
bei Totalverlust ein Vielfaches. Diese Maßnahmen sind vergleichsweise **billig und schnell**.

---

## Bonus – Terraform (+4 P.)

| Begriff | Bedeutung bei Kornfeld |
|---|---|
| **IST** | Was tatsächlich in der Cloud existiert, festgehalten im **`terraform.tfstate`** (z. B. VPN-Gateways der 45 bestehenden Filialen) |
| **SOLL** | Was in den **`.tf`-Dateien** beschrieben ist, z. B. ein Modul `filiale` mit `count = 60` bzw. eine Liste aller 60 Filialen |
| **`terraform plan`** | Vergleicht SOLL mit IST und zeigt die Differenz = **Gap-Analyse**: „15 to add, 0 to change, 0 to destroy“ |
| **`terraform apply`** | Setzt die Differenz um = **Maßnahme**: legt die 15 neuen Filialen an, bis IST = SOLL |

**Warum das das Personalproblem entschärft:**

- Die Infrastruktur ist **als Code dokumentiert**. Das Wissen steckt nicht mehr im Kopf des IT-Leiters, sondern im Git-Repository.
- Eine neue Filiale = **eine Zeile mehr** statt einen Tag Klickarbeit, und jede Filiale ist **identisch** konfiguriert.
- Änderungen sind über Git **nachvollziehbar** (wer, wann, warum) und lassen sich per Code-Review prüfen.
- Eine Vertretung oder ein neuer Admin kann mit `terraform plan` sofort sehen, ob die Umgebung dem dokumentierten Stand entspricht (**Drift-Erkennung**).

---

## Punkteübersicht

| Aufgabe | Thema | Punkte |
|---|---|---|
| 1 | Ist-Analyse | 18 |
| 2 | Soll-Konzept & Gap | 16 |
| 3 | Grobschätzung | 24 |
| 4 | Architektur | 12 |
| 5 | Disaster Recovery | 18 |
| 6 | Sicherheit & Monitoring | 8 |
| 7 | Maßnahmenplan | 4 |
| **Summe** | | **100** (+4 Bonus) |

## Die wichtigsten Zahlen auf einen Blick

| Wert | Ergebnis |
|---|---|
| Verfügbarkeit WaWi | 99,897 % → 99,9 %-SLA knapp verfehlt (erlaubt: 8,76 h) |
| Speicherbedarf in 5 Jahren | ≈ 24,8 TB netto → RAID 6 8 × 4 TB (24 TB) reicht **nicht** |
| Internet Zentrale | ≈ 351 Mbit/s symmetrisch → Ist 100/40 viel zu klein |
| Offsite-Backup | Ist ≈ 19,8 h ✗ · nötig ≥ 159 Mbit/s Upload · Soll ≈ 95 min ✔ |
| Filiale Download 1,5 GB | ≈ 18 min ✔ |
| HACCP 60 Filialen, 2 Jahre | ≈ 7,6 GB (klein, aber muss lückenlos sein) |
| Schaden pro ausgefallener Nacht | ≈ 105.000 € |
