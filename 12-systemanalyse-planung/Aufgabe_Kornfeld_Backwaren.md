# Übungsaufgabe: Soll-Ist-Analyse – Kornfeld Backwaren GmbH

> **Bearbeitungszeit:** 90 Minuten · **Punkte:** 100 · **Hilfsmittel:** Taschenrechner, Folien
>
> Anders als bei den Team-Unternehmen 1–4 sind hier **alle Werte gegeben**. Die Informationen stecken
> verteilt in den Anlagen (Profil, Interview, Inventarliste, Monitoring, Netzplan, Vorgaben). Ihr müsst sie
> selbst herausziehen und zuordnen, so wie bei einer echten Ist-Aufnahme.
>
> Lösung: [Loesung_Kornfeld_Backwaren.md](./Loesung_Kornfeld_Backwaren.md). Erst selbst bearbeiten!

---

## Ausgangssituation

Ihr arbeitet als Systemintegrator:in bei einem IT-Dienstleister. Die **Kornfeld Backwaren GmbH**, eine
Großbäckerei mit Filialnetz, hat euch beauftragt. Die Geschäftsführung will expandieren und die IT
modernisieren. Bevor ein Angebot erstellt wird, sollt ihr eine **Soll-Ist-Analyse** durchführen.

---

## Anlagen

### Anlage 1 – Unternehmensprofil

| | |
|---|---|
| Sitz | Zentrale mit Großbäckerei, Verwaltung und Lager an **einem** Standort |
| Mitarbeitende | 380 gesamt: **120 Verwaltung/Vertrieb**, 95 Produktion (3 Schichten), 165 in den Filialen |
| Filialen | **45 Filialen** im Umkreis von 80 km, **+15 Filialen in den nächsten 2 Jahren** geplant |
| Umsatz | 38 Mio. €/Jahr → ca. **105.000 € pro Tag** |
| IT-Personal | **2 Administratoren + 1 Auszubildender** |

**Tagesablauf (kritischer Prozess):**

```
bis 18:00  Filialen schicken ihre Bestellungen für den nächsten Tag
bis 21:30  Warenwirtschaft (WaWi) erzeugt die Produktionspläne (Teigmengen, Ofenprogramme)
22:00      Produktion startet (Öfen werden von SPS gesteuert)
04:30      Auslieferung an die Filialen
06:00      Filialen öffnen
```

> Fällt eine Nacht Produktion aus, liegen am nächsten Morgen keine Waren in den Filialen.
> Schaden: **ca. 105.000 € Umsatz pro ausgefallener Nacht** plus Imageschaden.

---

### Anlage 2 – Auszug aus dem Interview mit dem IT-Leiter

> „Wir sind zu zweit plus Azubi. Wenn ich im Urlaub bin, weiß keiner so richtig, wie die Ofensteuerung
> angebunden ist. Das steht nirgends, das weiß nur ich.“

> „Die Filialen bestellen mit einer Excel-Datei, die sie per Mail schicken. Eine Kollegin im Innendienst
> tippt das in die WaWi ab. Manchmal ist sie erst um halb acht fertig.“

> „Unser Serverraum ist im Keller. 2021 hatten wir Starkregen, da stand das Wasser fünf Zentimeter unter
> dem Doppelboden.“

> „Backup läuft jede Nacht aufs NAS. Das steht im selben Raum. Ob ein Restore funktioniert? Ehrlich
> gesagt, getestet haben wir das seit zwei Jahren nicht.“

> „Letzten März ist der SQL-Server der WaWi **9 Stunden** ausgefallen, der RAID-Controller war defekt.
> Wir haben bis 3 Uhr nachts Bestellungen telefonisch aufgenommen und die Produktion lief verspätet an.“

> „Die Öfen hängen im selben Netz wie die Büro-PCs. Der Ofenhersteller wartet die Steuerung per
> TeamViewer, wann immer er will.“

> „Die Kassen in den Filialen arbeiten lokal. Um 20 Uhr schicken sie den Tagesabschluss per VPN zur
> Zentrale. Die Kühltheken lesen die Mitarbeiter morgens und abends am Thermometer ab und tragen den Wert
> in eine Papierliste ein (HACCP).“

> „Die Rezepturen liegen als Word-Dateien auf dem Fileserver. Darauf hat eigentlich jeder Zugriff.“

---

### Anlage 3 – Inventarliste (Export aus Lansweeper)

| Asset | Anzahl | Modell / Typ | Version | Baujahr | Hersteller-Support bis |
|---|---|---|---|---|---|
| Virtualisierungs-Host | 3 | Rack-Server, 2 × 10 Kerne, 256 GB RAM | VMware ESXi 6.7 | 2016 | **abgelaufen** |
| SAN-Storage | 1 | iSCSI, **8 TB netto**, RAID 5 | – | 2017 | **abgelaufen** |
| Backup-NAS | 1 | 12 TB, im Serverraum | – | 2018 | 2025 |
| VM Domain Controller | 1 | | Windows Server 2012 R2 | | **abgelaufen** |
| VM WaWi-Datenbank | 1 | | SQL Server 2014 auf Windows Server 2012 R2 | | **abgelaufen** |
| VM Mailserver | 1 | | Exchange 2016 | | **abgelaufen** |
| VM Fileserver | 1 | | Windows Server 2016 | | 01/2027 |
| Clients Verwaltung | 140 | Desktop/Notebook | 90 × Windows 10, 50 × Windows 11 | 2017–2024 | Win 10: **abgelaufen** |
| Leitstand-PC Produktion | 1 | Industrie-PC | **Windows 7** | 2012 | **abgelaufen** |
| Ofen-SPS | 4 | Steuerungen | Firmware unbekannt | 2015 | unbekannt |
| Core-Switch | 1 | 48 × 1 GbE, managed | keine VLANs konfiguriert | 2016 | abgelaufen |
| Firewall | 1 | UTM-Appliance | | 2018 | 07/2026 |
| Internetanschluss Zentrale | 1 | Kabel **100 Mbit/s Down / 40 Mbit/s Up**, ein Provider | | | |
| USV Serverraum | 1 | 3 kVA, **Laufzeit 15 min** | | 2016 | |
| Notstromaggregat | 0 | | | | |
| **Pro Filiale** | | 2 Kassen (Windows 10 IoT), 1 DSL-Router **16 Mbit/s Down / 2 Mbit/s Up**, 1 Backstation-Ofen, 2 Kühltheken mit Thermometer | | | |

---

### Anlage 4 – Monitoring-Auszug (Zabbix, letzte 12 Monate)

| Messwert | Durchschnitt | Spitze | Bemerkung |
|---|---|---|---|
| Internet Zentrale Download | 41 Mbit/s | 92 Mbit/s | Spitze montags 08:30 |
| Internet Zentrale Upload | 18 Mbit/s | 39 Mbit/s | Spitze 20:00 (Filial-Tagesabschlüsse) |
| SAN belegt | **6,9 TB von 8 TB** | – | **Wachstum Ø 150 GB pro Monat** |
| CPU Virtualisierungs-Cluster | 55 % | 91 % | Spitze 21:00 (Produktionsplanung) |
| RAM Virtualisierungs-Cluster | 78 % | 94 % | |
| Nächtliches Backup-Volumen (Änderungen) | 250 GB | – | Backup-Fenster 00:00–05:00 |
| Verfügbarkeit WaWi | – | – | 9 h Ausfall in 12 Monaten |

---

### Anlage 5 – Netzplan (Ist)

```
                    Internet (1 Provider, 100/40 Mbit/s)
                               │
                        ┌──────┴──────┐
                        │  Firewall   │◄──── VPN ──── 45 Filialen (DSL 16/2)
                        └──────┬──────┘
                               │
                     ┌─────────┴─────────┐
                     │   Core-Switch     │   ← ein flaches Netz, keine VLANs
                     └─┬──────┬──────┬───┘
                       │      │      │
             ┌─────────┘      │      └──────────────┐
             │                │                     │
     ┌───────┴──────┐  ┌──────┴───────┐     ┌───────┴────────┐
     │ 3 ESXi-Hosts │  │ 140 Clients  │     │ Produktion     │
     │ + SAN + NAS  │  │ Verwaltung   │     │ 4 Ofen-SPS     │
     │ (Keller)     │  └──────────────┘     │ Leitstand Win7 │
     └──────────────┘                       │ TeamViewer     │
                                            └────────────────┘
```

---

### Anlage 6 – Vorgaben der Geschäftsführung (Soll)

1. Die Filialen bestellen **direkt digital** über eine Bestell-App. Bestellschluss bleibt 18:00, die
   Produktionspläne müssen **spätestens um 21:30** fertig sein.
2. Die Verwaltung wechselt zu **Microsoft 365** (Exchange Online, Teams, SharePoint).
3. In allen Filialen wird ein **Cloud-Kassensystem** eingeführt. Die Kasse muss bei Internetausfall
   **mindestens einen Tag offline** weiterverkaufen können.
4. **HACCP:** Die Kühltemperaturen werden automatisch alle **5 Minuten** gemessen und
   **2 Jahre** aufbewahrt (3 Sensoren pro Filiale).
5. Es gibt einen **Click & Collect-Webshop**. Er wird bei einem externen Anbieter gehostet.
6. Die **Rezepturen** sind das wichtigste Betriebsgeheimnis und müssen besonders geschützt werden.
7. **Planungshorizont: 5 Jahre.**

**Annahmen für die Berechnungen (vom Kunden bestätigt):**

| Wert | Annahme |
|---|---|
| Gleichzeitig aktive Verwaltungs-MA (nach M365-Umstieg) | 50 % |
| Bandbreite pro aktivem Verwaltungs-MA (Teams-Video, M365) | 3 Mbit/s (symmetrisch) |
| Bandbreite pro Filiale zur Zentrale (Bestell-App, VPN, Kasse) | 1 Mbit/s |
| Wachstumsquote Bandbreite (Expansion) | 20 % |
| Wachstumsquote Speicher (neue Filialen, HACCP, Bestelldaten) | 20 % |
| Puffer (Speicher und Bandbreite) | 30 % |
| Nutzbarer Anteil einer Leitung | 70 % |
| Nächtlicher Download pro Filiale (Ofenprogramme, Preise, Werbebildschirme) | 1,5 GB zwischen 04:00 und 05:00 |
| HACCP-Messwert | 200 Byte pro Messung |

---

## Aufgaben

### Aufgabe 1 – Ist-Analyse (18 Punkte)

**a)** Ordnet die Informationen aus den Anlagen den **fünf Bereichen der Ist-Analyse** aus den Folien zu
(Hardware, Software, Netzwerk, Prozesse, Dokumentation). Nennt je Bereich mindestens **zwei** konkrete
Befunde. *(10 P.)*

**b)** Nennt für die Bereiche **Hardware, Software und Netzwerk** je **ein Werkzeug** aus den Folien, mit
dem ihr die Ist-Aufnahme durchführen bzw. überprüfen würdet. Begründet kurz. *(3 P.)*

**c)** Berechnet die **Verfügbarkeit der WaWi** im letzten Jahr (365 Tage) in Prozent. Würde sie ein
SLA mit **99,9 %** erfüllen? Wie viele Stunden Ausfall erlaubt ein SLA von 99,9 % pro Jahr? *(5 P.)*

---

### Aufgabe 2 – Soll-Konzept und Gap-Analyse (16 Punkte)

**a)** Leitet aus Anlage 6 und dem Interview **vier funktionale** und **vier nicht-funktionale**
Anforderungen ab. *(8 P.)*

**b)** Erstellt eine **Gap-Tabelle** (Thema | Ist | Soll | Gap) mit mindestens **acht** Zeilen. *(8 P.)*

---

### Aufgabe 3 – Grobschätzung (24 Punkte)

Rechnet nach dem Schema aus den Folien: **aktueller Bedarf + Wachstumsquote + Puffer**.
Rechenweg angeben!

**a) Speicher:** Wie viel **Netto-Speicher** braucht die neue Storage-Lösung am Ende des
Planungshorizonts? Reicht ein **RAID 6 aus 8 Platten à 4 TB**? Falls nicht: Macht einen Vorschlag. *(7 P.)*

**b) Internetanschluss Zentrale (tagsüber):** Berechnet die benötigte Bandbreite nach dem M365-Umstieg
und der Expansion. Bewertet den aktuellen Anschluss. *(6 P.)*

**c) Offsite-Backup (nachts):** Das nächtliche Backup (250 GB) soll künftig **zusätzlich in die Cloud**
gesichert werden (Backup-Fenster 00:00–05:00). Reicht der **aktuelle Upload**? Welchen Upload braucht
man mindestens? *(5 P.)*

**d) Filialen:** Reicht die DSL-Leitung (16/2 Mbit/s) für den nächtlichen Download von 1,5 GB im
Zeitfenster 04:00–05:00? Berechnet außerdem die **HACCP-Datenmenge** für alle Filialen nach der
Expansion über 2 Jahre. Was folgt daraus? *(6 P.)*

---

### Aufgabe 4 – Architektur (12 Punkte)

**a)** Entscheidet euch für eine Architektur (**zentral, dezentral oder hybrid**) und begründet die
Entscheidung anhand von **vier Kriterien** (z. B. Echtzeit, Verfügbarkeit, Datenschutz, Skalierbarkeit,
Kosten, Personal). *(8 P.)*

**b)** Legt für die folgenden Systeme fest, ob sie **On-Premise, in der Cloud oder lokal in der Filiale**
betrieben werden sollen: WaWi/Produktionsplanung, Ofensteuerung, Mail/Office, Kasse, HACCP-Daten,
Webshop, Backup, Rezepturen. *(4 P.)*

---

### Aufgabe 5 – Disaster Recovery (18 Punkte)

**a)** Erklärt die Begriffe **RPO** und **RTO** an einem Beispiel aus dem Fall. *(4 P.)*

**b)** Füllt die DR-Tabelle aus (Auswirkung, Maßnahme, RPO/RTO) für die Szenarien:
1. 3 Stunden **Stromausfall** in der Zentrale, Beginn 20:00 Uhr
2. **Datenbank-/Storage-Ausfall** der WaWi um 18:15 Uhr
3. **ISP-Ausfall** der Zentrale
4. **Wassereinbruch** im Serverraum
5. **Internetausfall in einer Filiale** *(10 P.)*

**c)** Bewertet das aktuelle Backup-Konzept anhand der **3-2-1-Regel** und macht einen Verbesserungsvorschlag. *(4 P.)*

---

### Aufgabe 6 – Sicherheit und Monitoring (8 Punkte)

**a)** Nennt drei **Bedrohungen** für Kornfeld (z. B. Sabotage, Wirtschaftsspionage) mit jeweils einer
konkreten Schutzmaßnahme. *(6 P.)*

**b)** Nennt vier **Monitoring-Werte**, die nach der Umsetzung überwacht werden sollen, mit Schwellwert. *(2 P.)*

---

### Aufgabe 7 – Maßnahmenplan (4 Punkte)

Bringt die Maßnahmen in eine sinnvolle **Reihenfolge (Priorität 1–3)** und begründet die Priorität 1.

---

### Bonus – Bezug zu Terraform (+4 Punkte)

Die 15 neuen Filialen sollen ihre Cloud-Ressourcen (VPN-Gateway, Kassen-Mandant, Sensor-Anbindung) per
Terraform bekommen. Erklärt, was bei Terraform **IST** und **SOLL** ist, was `terraform plan` und
`terraform apply` im Sinne der Soll-Ist-Analyse tun und warum IaC das **Personalproblem** von Kornfeld entschärft.
