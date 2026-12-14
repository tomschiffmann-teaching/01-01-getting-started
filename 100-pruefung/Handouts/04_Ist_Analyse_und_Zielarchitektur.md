# 04 · Ist-Analyse, Sollkonzept & Zielarchitektur

> **Vorkommen in den Klausuren:** In **jeder** Situationsaufgabe. Es ist die punktstärkste Aufgabe überhaupt.
> PTN 1a (5 P.) + 1d (12 P.) · LogiCenter 1a + 1d (12 P.) · CampusTech 1a (3 P.) + 1c (**18 P.**) · MobilPlus 1a + 1c (**18 P.**) · MediVernetz 1a + 2b (12 P.) · StreamHub 1a + 1c (12 P.) · Titanova 1a/1b + 2. SA Aufg. 1 (15 P. Grobkonzept)
> **Curriculumbezug:** 1.1.1 Analyse der Systemkonfiguration · 1.2.1 Sollkonzeption · 1.1.3 Planung erforderlicher Architekturen · 1.5 Ressourcenplanung · 1.8.1 Möglichkeiten und Risiken

---

## 1. Ist-Analyse: die sieben Erfassungsbereiche

**Lerne diese sieben – sie decken jede „Nennen Sie n Bestandteile der Ist-Analyse“-Frage ab.**

| # | Bereich | Was konkret erfasst wird |
|---|---------|--------------------------|
| 1 | **Hardwareinfrastruktur** | Server, Clients, Anlagensteuerungen, Alter, Garantie/Support-Ende |
| 2 | **Netzwerkinfrastruktur** | Topologie, aktive Komponenten, Bandbreiten, Verkabelungsstandard, WLAN-Ausleuchtung |
| 3 | **Software und Betriebssysteme** | Versionen, Abhängigkeiten, Lizenzen, Support-Status |
| 4 | **Schnittstellen und Protokolle** | OT/IT-Kopplung, Datenpunkte, vorhandene Gateways |
| 5 | **Leistungs- und Kapazitätsdaten** | Auslastung (CPU/RAM/Storage/Netz), Reserven, Lastspitzen |
| 6 | **Dokumentationsstand / CMDB** | Aktualität, Vollständigkeit, Verantwortlichkeiten |
| 7 | **Sicherheitsniveau** | Segmentierung, Patchstand, Zugriffs- und Rechtekonzept, Backup-Status |

**Branchenspezifische Ergänzungen (bringen den Fallbezug-Punkt):**

| Fall | zusätzlich erfassen |
|------|---------------------|
| Gebäude (CampusTech) | vorhandene **Gewerke mit Hersteller und Baujahr**, genutzte **Bus-/Feldprotokolle** (BACnet, KNX, Modbus), verfügbare **Datenpunkte**, Wartungsstand |
| Verkehr (MobilPlus) | **Fahrzeugtypen und Bordrechner/Telematik**, Kommunikationswege (Mobilfunk, Depot-WLAN), Betriebshof- und Leitstellensysteme, **Ladeinfrastruktur** |
| Klinik (MediVernetz) | Medizingeräte mit **Hersteller, Betriebssystem und Patchstand**, Protokolle (**HL7, DICOM**), **Kritikalität und Schutzbedarf** je Gerät |
| Rechenzentrum (StreamHub) | Server-/Speicher-/Netzhardware, Anwendungen und **deren Abhängigkeiten**, Auslastung und Reserven, Standorte und Verkabelung |

---

## 2. Problemfelder benennen (Titanova, Aufg. 1a – 10 P., AFB II)

Wenn nach **Problemfeldern der vorhandenen Infrastruktur** gefragt wird, ist das eine **Erläuterung** (2 P. je Feld) – also Befund **plus** Folge:

| Problemfeld | Formulierung mit Folge |
|-------------|------------------------|
| veraltete Infrastruktur | „Die Serverinfrastruktur ist sieben Jahre alt und die Verkabelung entspricht nicht mehr dem aktuellen Standard – sie ist den gestiegenen Datenmengen nicht mehr gewachsen.“ |
| Leistungsengpass | „Die bestehende Infrastruktur ist den Anforderungen aus den neuen Fertigungsprozessen nicht mehr gewachsen; es drohen Verzögerungen im Produktionsdatenfluss.“ |
| heterogene Endgeräte | „Unterschiedliche Konfigurationsstände erschweren Wartung, Updates und Support und erhöhen die Fehleranfälligkeit.“ |
| redundante Datenstrukturen | „Getrennte Datenhaltung von Verwaltung und Produktion führt zu Dubletten, Inkonsistenzen und Mehraufwand.“ |
| lückenhafte Dokumentation | „Fehlende Dokumentation verlängert die Fehlersuche und macht das Unternehmen von einzelnen Personen abhängig.“ |
| unzureichende Sicherheit | „Firewalls sind nicht auf aktuellem Stand, Updates werden nicht konsequent eingespielt – bekannte Schwachstellen bleiben offen.“ |
| fehlendes Backup-/Notfallkonzept | „Backups erfolgen nur lokal; bei Brand oder Ransomware sind Sicherung und Produktivsystem gleichermaßen betroffen.“ |

### Warum Homogenisierung? (3 Argumente, AFB II)
1. **Komplexitätsreduktion** → geringerer Administrationsaufwand und geringere Kosten.
2. **Einheitliches Patch-/Update-Management** → Sicherheitsupdates lassen sich auf allen Systemen zeitgleich ausrollen; verbessert Sicherheit und Compliance.
3. **Skalierbarkeit** → eine schlanke, standardisierte Infrastruktur lässt sich bei Unternehmenswachstum leichter erweitern.
   *(Reserve: geringere Fehleranfälligkeit, bessere Automatisierbarkeit, einheitlicher Support.)*

---

## 3. Vom Ist zum Soll

```mermaid
flowchart LR
    A[Ist-Analyse<br/>Bestand · Auslastung · Schwachstellen] --> B[Anforderungsanalyse<br/>funktional · nicht-funktional<br/>Schutzbedarf · SLA]
    B --> C[Sollkonzept / Grobkonzept<br/>Ziele · Architektur · Komponenten]
    C --> D[Feinkonzept<br/>Dimensionierung · Migration · Test]
    D --> E["Umsetzung und Integration"]
    E --> F["Abnahme und Übergabe<br/>Doku · Schulung · Betrieb"]
```

### Inhalte eines Grobkonzepts (Titanova, 2. SA Aufg. 1 – 15 P.)
1. **Ziele und Anforderungen** – Modernisierung, Anpassung an gewachsene Anforderungen, Erhöhung der IT-Sicherheit.
2. **Datenmanagement und Organisation** – Zuständigkeiten und Verantwortlichkeiten, Budget und Zeitplan.
3. **Technische Komponenten** – neue Serverinfrastruktur, standardisierte Endgeräte, **georedundante Cloud-Backups**.
4. **Architektur** – hybride Lösung: Kombination aus On-Premise und Public Cloud.
5. **Sicherheitsaspekte** – IDS/IPS, regelmäßige Penetrationstests, **Multi-Faktor-Authentifizierung**.
   *(Reserve: Migrationsstrategie, Betriebs- und Supportmodell, Lizenzkonzept, Testkonzept.)*

---

## 4. Die Architekturentscheidung – Herzstück der AFB-III-Aufgaben

Gefragt wird nach **zwei Dimensionen**, die man nicht verwechseln darf:

| Dimension | Optionen | Frage dahinter |
|-----------|----------|----------------|
| **Topologie** | zentral · dezentral · hybrid | Wo wird **verarbeitet**? Zentral in einer Leitplattform oder verteilt nahe an der Anlage (Edge)? |
| **Betriebsmodell** | On-Premise · Public Cloud · Hybrid | Wo **stehen die Systeme** und wer betreibt sie? |

```
        ON-PREMISE ◄──────────── HYBRID ────────────► PUBLIC CLOUD
   volle Datenhoheit          Best of both            Elastizität
   niedrige Latenz            zeitkritisch lokal,     OpEx statt CapEx
   CapEx, eigenes Personal    Analyse in der Cloud    Skalierung in Minuten
   Skalierung = Beschaffung                           Abhängigkeit vom Anbieter
```

### Das Kriterienraster (jedes Kriterium = 3 Punkte)

| # | Kriterium | Argumentationsrichtung |
|---|-----------|------------------------|
| 1 | **Echtzeit / Latenz** | Zeitkritische Steuerung erfordert kurze Antwortzeiten → **dezentral / Edge / On-Premise nahe der Anlage** |
| 2 | **Verfügbarkeit / Ausfallsicherheit** | Prozess muss auch bei Internet-/WAN-Störung laufen → **kritische Funktionen lokal, autarke Grundfunktionen, lokale Redundanz** |
| 3 | **Datenschutz / Datenhoheit** | Personenbezogene oder sensible Daten (Gesundheits-, Zutritts-, Video-, Standort-, Fertigungsdaten) → **kontrollierte On-Premise- bzw. EU-Haltung**, sorgfältige Anbieterauswahl, AVV |
| 4 | **Skalierbarkeit / Elastizität** | Wachstum, Lastspitzen, rechenintensive Analyse → **Cloud** |
| 5 | **Kosten / TCO** | CapEx → OpEx, Zahlung nach Verbrauch, Konsolidierung senkt Betriebskosten über den Lebenszyklus |
| 6 | **Sicherheit / Wartbarkeit / Betreibbarkeit** | klare Segmentierung, reduzierte Herstellerabhängigkeit, vorhandenes Know-how im Team, Zertifizierungen des Anbieters |
| 7 | *(fallabhängig)* **Konnektivität / Offline-Fähigkeit** | Funklöcher, mobile Assets → **Edge-Verarbeitung mit Pufferung** |
| 8 | *(fallabhängig)* **Regulatorik** | KRITIS/NIS-2, branchenspezifische Vorgaben (B3S), Aufsichtsanforderungen |

### Die Standardempfehlung: **HYBRID**

> **In allen sechs Probeklausuren lautet die sachgerechte Empfehlung „hybrid“.** Nur bei StreamHub (reine IT, Lastspitzen) verschiebt sie sich zu „hybrid/cloud-first“.

**Fertiger Empfehlungssatz (anpassbar):**
> „**Empfehlung: hybride Architektur.** Zeitkritische und sicherheitsrelevante Steuerungsfunktionen werden dezentral bzw. on-premise nahe der Anlage betrieben – das sichert Echtzeitfähigkeit und einen autarken Notbetrieb bei Ausfall der Anbindung. Datenintensive Auswertung, Reporting und Backup werden in die Cloud ausgelagert und dort elastisch und wirtschaftlich skaliert. Personenbezogene und besonders sensible Daten verbleiben in kontrollierter Haltung innerhalb der EU. Damit werden Echtzeitfähigkeit, Verfügbarkeit, Datenschutz und Wirtschaftlichkeit gleichzeitig erfüllt.“

### Branchenspezifische Zuspitzung

| Fall | Was zwingend lokal bleibt | Was in die Cloud darf |
|------|---------------------------|------------------------|
| PTN (Maschinenbau) | zeitkritische Anlagensteuerung | Datenanalyse, Backup |
| LogiCenter | Lagersteuerung, FTS-Koordination | Reporting, Langzeitarchiv |
| CampusTech | Zutritt, Laborklima (Personenschutz!) | Energieauswertung über alle Gebäude |
| MobilPlus | Edge im Fahrzeug/Depot (Funklöcher), Lademanagement-Grundfunktion | Telematik-Backend, Flottenanalyse |
| MediVernetz | patientennahe Systeme, Medizingeräte-Anbindung | Analyse, Langzeitarchiv (Art. 9 DSGVO beachten!) |
| StreamHub | Kern-/Abrechnungsdaten kontrolliert | Streaming-Last, CDN/Edge-Auslieferung, Autoscaling |

---

## 5. Cloud: Pro & Contra (IHK Informationssicherheit, 2. SA Aufg. 2 – 18 P.)

| **Für den Umstieg** | **Gegen den Umstieg** |
|---------------------|------------------------|
| Investitionskostenersparnis – keine eigene Hardware (CapEx → OpEx) | **Vendor Lock-in**: proprietäre Technologien, nicht standardisierte APIs, proprietäre Datenformate; Wechsel komplex und teuer |
| Verbesserte Flexibilität bei Kapazitätsschwankungen | Störungen beim Anbieter oder Internet-Ausfälle legen kritische Prozesse lahm |
| Vereinfachte Skalierbarkeit (Minuten statt Beschaffungszyklen) | Starke Abhängigkeit vom Anbieter, Preisänderungen schwer verhandelbar |
| Zusätzliche Sicherheitsmaßnahmen des Anbieters (Redundanz, Verschlüsselung, ISO-/BSI-Zertifizierungen) | Potenzielle Zugriffe Dritter oder Behörden (**Cloud Act**), Drittstaatentransfer |
| Unterstützung regulatorischer Anforderungen (DSGVO-Werkzeuge, BSI C5) | Zusätzliche Latenz, Bandbreitenkosten, laufende Betriebskosten über Jahre oft höher |

**Gegenmaßnahmen gegen Lock-in (AFB III):** Konfigurationen vollständig dokumentiert im eigenen Besitz · **vertragliche Exit-Klauseln** (Datenportabilität, Know-how-Transfer, Übergabeprozesse) · **offene Standards** (S3-API, Standard-Hypervisoren, offene Protokolle) · regelmäßige Know-how-Übergabe an interne Teams · Benchmarking · Verzicht auf proprietäre Speziallösungen, wenn offene Alternativen funktional gleichwertig sind · SLA mit Vertragsstrafen.

---

## 6. Datenmigration – Risiken & Gegenmaßnahmen (Titanova 2b/2c)

| Risiko | Erläuterung | Gegenmaßnahme |
|--------|-------------|---------------|
| **Datenverlust / Beschädigung** | Daten werden unvollständig übertragen oder beschädigt (fehlerhafte Skripte, Prozessunterbrechung) → Betriebsstörungen | Übertragung zunächst in eine **Sandbox/Testumgebung**, Integritätsprüfung über **Prüfsummen/Hashes**, Korrektur vor dem Produktivlauf |
| **Inkompatibilität** | Quell- und Zielsystem nutzen unterschiedliche Datenformate, Schnittstellen oder Protokolle → Integrationsprobleme | Übertragung in ein **von Export- und Importsystem unterstütztes Zwischenformat**, vorherige Schnittstellenanalyse und Testmigration |
| **Sicherheitsrisiko** | Unzureichende Verschlüsselung oder fehlende Zugriffskontrollen bei sensiblen Daten → Datenschutzverletzung, Compliance-Verstoß | geeignete **Schutzmethoden und -protokolle (TLS/VPN)**, Zugriffsbeschränkung, **ständige Überwachung** des Übertragungsprozesses |
| *(Reserve)* Ausfallzeit / Downtime | Migrationsfenster überschreitet das tolerierbare Maß | Migration in ein Wartungsfenster, **Parallelbetrieb**, Rückfallplan (Rollback) |
| *(Reserve)* Datenqualität | Dubletten und Altlasten werden mitgeschleppt | **Bereinigung vor der Migration**, Mapping- und Qualitätsregeln, Abnahmekriterien |

**Migrationsstrategien (Stichworte für 2 P.):** *Rehost* („Lift & Shift“, unverändert verschieben) · *Replatform* (leichte Anpassung, z. B. Managed Database) · *Refactor* (Neuentwicklung cloud-nativ) · *Big Bang vs. gestaffelt* · *Parallelbetrieb mit Abgleich*.

---

## 7. Fertige Prüfungsantworten

### „Nennen Sie fünf Bestandteile der Analyse der bestehenden Systemkonfiguration“ (AFB I, 5 P.)
- vorhandene Hardwareinfrastruktur (Server, Clients, Anlagensteuerungen)
- vorhandene Netzwerkinfrastruktur (Topologie, aktive Komponenten, Bandbreiten)
- vorhandene Software und Betriebssysteme (Versionen, Abhängigkeiten)
- vorhandene Schnittstellen und Protokolle (OT/IT-Kopplung)
- Leistungs- und Kapazitätsdaten (Auslastung, Reserven)
- *(Reserve: Dokumentationsstand/CMDB, bestehendes Sicherheitsniveau)*

### „Entwickeln Sie eine Empfehlung für die Zielarchitektur und begründen Sie anhand von sechs Kriterien“ (AFB III, 18 P.)
Aufbau: **6 × [Kriterium → Bewertung → Begründung am Fall]** + Schlusssatz mit der Empfehlung.
1. **Echtzeit/Latenz** – zeitkritische Steuerung (Klima, Zutritt) erfordert lokale bzw. dezentrale Verarbeitung nahe den Anlagen, da Cloud-Round-Trips die Reaktionszeiten nicht garantieren.
2. **Verfügbarkeit** – sicherheitsrelevante Gewerke müssen auch bei Ausfall der Zentrale autark weiterlaufen; deshalb lokale Redundanz und Autonomiefunktionen der Feldgeräte.
3. **Datenschutz/Datenhoheit** – Zutritts- und Videodaten sind personenbezogen und besonders sensibel; kontrollierte On-Premise-Haltung reduziert das Risiko und erleichtert die Rechenschaftspflicht.
4. **Skalierbarkeit/Analyse** – Energieauswertung und Reporting über viele Gebäude lassen sich in der Cloud wirtschaftlich und elastisch abbilden.
5. **Kosten/TCO** – Konsolidierung und nutzungsabhängige Cloud-Ressourcen senken die Betriebskosten über den Lebenszyklus.
6. **Sicherheit/Wartbarkeit** – klare Zonentrennung und reduzierte Herstellerabhängigkeit erhöhen die Beherrschbarkeit im laufenden Betrieb.
> **Empfehlung: Hybrid** – zeitkritische Steuerung dezentral/on-premise, Auswertung und Optimierung in der Cloud.

---

## 8. Selbsttest

1. Nenne die sieben Erfassungsbereiche einer Ist-Analyse aus dem Kopf.
2. Worin unterscheidet sich die Frage „zentral/dezentral/hybrid“ von der Frage „Cloud/On-Premise/hybrid“?
3. Welche vier Kriterien nutzt du mindestens für eine Architekturempfehlung, und in welche Richtung argumentiert jedes?
4. Nenne drei Risiken der Datenmigration mit je einer Gegenmaßnahme.
5. Ein Kunde möchte „alles in die Cloud“. Nenne drei Gegenargumente und eine Absicherungsmaßnahme.

<details>
<summary>Lösungen</summary>

1. Hardware · Netzwerk · Software/OS · Schnittstellen und Protokolle · Kapazität und Auslastung · Dokumentationsstand/CMDB · Sicherheitsniveau.
2. **Topologie** = wo verarbeitet wird (zentrale Leitplattform vs. verteilte Edge-Verarbeitung). **Betriebsmodell** = wo die Systeme stehen und wer sie betreibt (eigenes RZ vs. Anbieter). Beides ist kombinierbar: z. B. dezentrale Edge-Verarbeitung **und** zentrales Cloud-Backend.
3. Echtzeit/Latenz → lokal · Verfügbarkeit → lokale Redundanz und Autarkie · Datenschutz/Datenhoheit → kontrollierte Haltung, EU · Skalierbarkeit und Kosten/TCO → Cloud für Analyse, Archiv und Lastspitzen.
4. Datenverlust → Sandbox + Prüfsummen; Inkompatibilität → gemeinsames Übertragungsformat + Testmigration; Sicherheitsrisiko → Verschlüsselung (TLS/VPN), Zugriffskontrolle, Überwachung des Übertragungsprozesses.
5. Vendor Lock-in · Abhängigkeit von Internet-/Anbieterverfügbarkeit für kritische Prozesse · Zugriff Dritter/Behörden (Cloud Act) und Drittstaatentransfer. Absicherung: **vertragliche Exit-Klauseln mit Datenportabilität und Know-how-Transfer**, offene Standards und vollständige Dokumentation im eigenen Besitz.

</details>
