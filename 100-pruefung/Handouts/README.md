# Handouts · IHK Geprüfte/r Berufsspezialist/in für Systemintegration und Vernetzung

**Bachelor Professional in IT** · Prüfungsbereich „IT-Infrastrukturen planen, Systeme und Komponenten integrieren und vernetzen sowie Funktion und Betrieb sicherstellen“

Diese Handouts wurden aus folgenden Unterlagen erarbeitet:
- **IHK-Originalklausur 18.03.2026** – Situationsaufgaben Systemintegration und Vernetzung (Titanova GmbH) inkl. Lösungshinweise
- **IHK-Originalklausur 18.03.2026** – Informationssicherheit (überschneidende Themen: BSI 200-2, Notfallplan, ISMS, Zutrittskonzept, Funktionstests)
- **Probeklausur I** – PräzisionsTechnik Nord GmbH & LogiCenter Rhein-Main GmbH (+ Lösungshinweise, Taxonomie-Übersicht)
- **Probeklausur II** – CampusTech Facility GmbH & MobilPlus Verkehrsbetriebe AG (+ Lösungshinweise, Taxonomie)
- **Probeklausur III** – MediVernetz Klinikum gGmbH & StreamHub Media GmbH (+ Lösungshinweise, Taxonomie)
- **Foliensatz IoT** – Module 2 und 3 (IT ↔ OT ↔ IoT, Netzwerkdesign für IoT)

---

## 📚 Die Handouts

| Nr. | Handout | Qualifikationsschwerpunkt | Punkte-Relevanz |
|-----|---------|---------------------------|-----------------|
| **00** | [Prüfungsstrategie, Operatoren & Punktelogik](00_Pruefungsstrategie_und_Operatoren.md) | *alle* | ⭐⭐⭐ **zuerst lesen** |
| **00 A** | [**Klausurhilfe – Denkraster & Antwortmuster**](00A_Klausurhilfe_Denkraster.md) | *alle* | ⭐⭐⭐ **Notfall-Werkzeug bei Blackout** |
| **01** | [IT / OT / IoT – Konvergenz, Gateway & Zonenmodell](01_IT_OT_IoT_Konvergenz.md) | QS 1 + QS 3 | ⭐⭐⭐ |
| **02** | [Protokolle – Feldbus, Industrial Ethernet, IoT & IT](02_Protokolle.md) | QS 1 (1.4.x) | ⭐⭐⭐ |
| **03** | [Netzwerkdesign, Segmentierung & Adressierung](03_Netzwerkdesign_und_Segmentierung.md) | QS 1 (1.4.x) | ⭐⭐⭐ |
| **04** | [Ist-Analyse, Sollkonzept & Zielarchitektur](04_Ist_Analyse_und_Zielarchitektur.md) | QS 1 (1.1–1.2) | ⭐⭐⭐ **punktstärkstes Thema** |
| **05** | [Virtualisierung, Container, Orchestrierung & Storage](05_Virtualisierung_Container_Storage.md) | QS 1 (1.3, 1.7) | ⭐⭐ |
| **06** | [Ausfallsicherheit, Redundanz & Monitoring](06_Hochverfuegbarkeit_und_Monitoring.md) | QS 2 (2.1, 2.4) | ⭐⭐⭐ |
| **07** | [Business Continuity, Notfallkonzept & Wiederanlauf](07_BCM_Notfall_Wiederanlauf.md) | QS 2 (2.5) | ⭐⭐⭐ |
| **08** | [IT-Sicherheit, ISMS, Schutzbedarf & Risikomanagement](08_IT_Sicherheit_ISMS_Risikomanagement.md) | QS 3 (3.1–3.4) | ⭐⭐⭐ |
| **09** | [Incident Response & Sicherheitsvorfälle](09_Incident_Response.md) | QS 3 (3.3–3.4) | ⭐⭐⭐ |
| **10** | [Softwareverteilung, Deployment & Roll-out](10_Deployment_Rollout_Softwareverteilung.md) | QS 2 (2.3) | ⭐⭐ |
| **11** | [Testkonzept, Testarten & Abnahme](11_Testkonzept_und_Qualitaetssicherung.md) | QS 3 (3.5–3.6, 3.8) | ⭐⭐ |
| **12** | [Recht, Datenschutz, IT-Governance & Compliance](12_Recht_Datenschutz_Compliance.md) | QS 4 (4.1, 4.5) | ⭐⭐ |
| **13** | [Lizenzmodelle und Lizenzrecht](13_Lizenzmodelle.md) | QS 1 (1.6) | ⭐ |
| **14** | [Projektunterstützung, Controlling & Dokumentation](14_Projektmanagement_und_Controlling.md) | QS 5 | ⭐⭐ |
| **14 K** | [**Projektmanagement – KOMPAKT** (2-Seiten-Spickzettel)](14K_Projektmanagement_KOMPAKT.md) | QS 5 | ⭐⭐ *Kurzfassung von 14* |
| **15** | [Schulung, Roll-out-Support & Übergabe](15_Schulung_Rollout_Support_Uebergabe.md) | QS 5 (5.6) + 3.8 | ⭐⭐ |

---

## 🎯 Punkteverteilung – wo lohnt sich das Lernen?

| Qualifikationsschwerpunkt | UStd | Anteil | Punkte je Klausur | Handouts |
|---------------------------|------|--------|-------------------|----------|
| **1 · Planung, Konzeptionierung, Integration** | 130 | 32,5 % | **33** | 01 · 02 · 03 · 04 · 05 · 13 |
| **2 · Sicherstellung des laufenden Betriebs** | 90 | 22,5 % | **22** | 06 · 07 · 10 |
| **3 · Qualitätssicherung und IT-Sicherheit** | 90 | 22,5 % | **23** | 08 · 09 · 11 |
| **4 · Organisatorische und rechtliche Vorgaben** | 40 | 10,0 % | **10** | 12 |
| **5 · Projektunterstützung und -koordination** | 50 | 12,5 % | **12** | 14 · 15 |

```mermaid
pie showData
    title Punkte je Situationsaufgabe (100 P.)
    "QS1 Planung & Integration" : 33
    "QS2 Laufender Betrieb" : 22
    "QS3 QS & IT-Sicherheit" : 23
    "QS4 Recht & Organisation" : 10
    "QS5 Projektunterstützung" : 12
```

---

## 🗺️ Themen-Landkarte: Welches Handout beantwortet welche Aufgabe?

| Aufgabenstellung in der Klausur | Handout |
|--------------------------------|---------|
| „Nennen Sie n Bestandteile der Ist-Analyse / Bestandsaufnahme“ | **04** |
| „Beschreiben Sie Problemfelder der vorhandenen IT-Infrastruktur“ | **04** |
| „Erläutern Sie n Kommunikations-/Standardprotokolle mit Einsatzzweck“ | **02** |
| „Feldbusorientierte vs. internetbasierte Protokolle“ | **02** |
| „Erläutern Sie n technische Aspekte der Vernetzung von OT mit IT“ | **01** + **03** |
| „Erläutern Sie n Aspekte des Netzwerkdesigns“ | **03** |
| „Nennen Sie n Anforderungen an die Netzarchitektur“ | **03** |
| „Erläutern Sie n Vorteile von Virtualisierung und Containerisierung“ | **05** |
| „Bewerten Sie Virtualisierungs- und Speicherlösungen“ | **05** |
| „Entwickeln Sie eine Empfehlung für die Zielarchitektur (4/6 Kriterien)“ | **04** |
| „Erläutern Sie technische Aspekte der Konsolidierung“ | **05** |
| „Erläutern Sie n Kriterien der Lizenzmodellauswahl“ | **13** |
| „Nennen Sie n potenzielle Ausfallrisiken“ | **06** |
| „Erläutern Sie n Maßnahmen zur Erhöhung der Ausfallsicherheit“ | **06** |
| „Nennen Sie n Kennzahlen für das Monitoring“ | **06** |
| „Erläutern Sie n Schritte der Fehleranalyse im laufenden Betrieb“ | **06** + **09** |
| „Entwickeln Sie ein Wiederherstellungs-/Notbetriebskonzept“ | **07** |
| „Leiten Sie n BCM-Maßnahmen ab und begründen Sie“ | **07** |
| „Entwickeln Sie einen n-stufigen Wiederanlaufplan“ | **07** |
| „Erläutern Sie n Inhalte Ihres Notfallplans“ | **07** |
| „Beschreiben Sie n Schritte Ihrer Incident-Response-Strategie“ | **09** |
| „Erläutern Sie n Schritte beim Umgang mit einem Sicherheitsvorfall“ | **09** |
| „Erläutern Sie die n Schritte Ihres Risikomanagementprozesses“ | **08** |
| „Nennen Sie n Sicherheitsrisiken durch die Vernetzung“ | **08** (+ **01**) |
| „Erläutern Sie n Bestandteile eines IT-Sicherheitskonzepts (ISMS)“ | **08** |
| „Definieren Sie den Schutzbedarf (Integrität, Vertraulichkeit, Verfügbarkeit)“ | **08** |
| „Bewerten Sie n Sicherheitsmaßnahmen und begründen Sie“ | **08** |
| „Identifizieren Sie Schwachstellen und leiten Sie Gegenmaßnahmen ab“ | **08** |
| „Erläutern Sie n Maßnahmen der Datensicherheit (technisch/organisatorisch)“ | **08** |
| „Erläutern Sie n Maßnahmen eines Zutrittskonzepts“ | **08** |
| „Erläutern Sie n Deployment-Strategien“ | **10** |
| „Erläutern Sie Roll-out-Strategien / Ablaufplan Roll-out“ | **10** |
| „Erläutern Sie n Aspekte der Containerisierung und Orchestrierung“ | **05** + **10** |
| „Nennen Sie n Bestandteile eines Testkonzepts“ | **11** |
| „Erläutern Sie n Testarten vor der Inbetriebnahme“ | **11** |
| „Erläutern Sie n Funktionstests mit Ziel, Inhalt, Ergebnis“ | **11** |
| „Nennen Sie n rechtliche bzw. regulatorische Rahmenbedingungen“ | **12** |
| „Erläutern Sie IT-Governance / IT-Compliance“ | **12** |
| „Begründen Sie die Notwendigkeit regelmäßiger Audits“ | **12** |
| „Beurteilen Sie eine Rechtsfolge der Abnahme“ | **12** |
| „Erläutern Sie Aspekte des IT-Vertrags- und Claim-Managements“ | **12** |
| „Beurteilen Sie Maßnahmen zur Nachweisführung der Compliance“ | **12** |
| „Nennen Sie n Bestandteile einer Stakeholderanalyse“ | **14** |
| „Erläutern Sie n Aspekte des Projektcontrollings“ | **14** |
| „Nennen Sie n Kennzahlen für den Projektfortschritt“ | **14** |
| „Beschreiben Sie n inhaltliche Punkte eines Statusberichts“ | **14** |
| „Entwerfen Sie einen phasenorientierten Projektstrukturplan“ | **14** |
| „Erläutern Sie n Aspekte der Aufwands-/Ressourcenplanung“ | **14** |
| „Erläutern Sie n Aspekte der projektbegleitenden Dokumentation“ | **14** |
| „Leiten Sie Schulungs-/Übergabemaßnahmen ab und begründen Sie“ | **15** |
| „Stellen Sie Ihr Vorgehen zur Entwicklung eines Schulungskonzepts dar“ | **15** |
| „Erläutern Sie n fachliche Inhalte Ihres Schulungsplans“ | **15** |

---

## 🎯 Kommentierter Durchgang der echten IHK-Klausur

Ergänzend zu diesen Themen-Handouts gibt es einen **aufgabenweise kommentierten Durchgang der IHK-Originalklausur vom 18.03.2026** (Fall Titanova GmbH) mit Punkte-Dekodierung, offiziellen Lösungshinweisen, Vertiefungswissen, Skizzen, Musterantworten und typischen Fehlern:

➡️ **[../Klausur-Maerz-2026_kommentiert/README.md](../Klausur-Maerz-2026_kommentiert/README.md)**

Empfohlene Reihenfolge: Klausur schreiben → selbst korrigieren → kommentierten Durchgang lesen → Lücken über diese Handouts schließen.

---

## 📅 Lernplan (4 Wochen)

| Woche | Fokus | Handouts | Übung |
|-------|-------|----------|-------|
| **1** | Grundlagen und punktstärkstes Thema | 00 → 01 → 02 → 03 | Probeklausur I, Aufgabe 1 (PTN + LogiCenter) schriftlich lösen |
| **2** | Architektur und Betrieb | 04 → 05 → 06 → 07 | Probeklausur II, Aufgaben 1 und 2 (CampusTech + MobilPlus) |
| **3** | Sicherheit und Qualität | 08 → 09 → 11 → 10 | Probeklausur III, Aufgaben 3 und 4 (MediVernetz + StreamHub) |
| **4** | Recht, Projekt, Simulation | 12 → 13 → 14 → 15 | **IHK-Originalklausur Titanova unter Zeitbedingungen (120 min)**, danach mit den Lösungshinweisen abgleichen |

**Tägliche Kurzroutine (20 min):**
1. Ein Handout-Selbsttest ohne Blick in den Text beantworten.
2. Die Universal-Bausteine-Tabelle aus Handout 00, Abschnitt 6 aufsagen.
3. Eine Teilaufgabe aus einer Probeklausur in der geforderten Form ausformulieren.

---

## ⚡ Die 10 Sätze, die in fast jeder Klausur Punkte bringen

1. **Was man nicht patchen kann, muss man isolieren.** (Mikrosegmentierung + kompensatorische Kontrollen)
2. **Nicht jede Zone darf mit jeder Zone sprechen.** (Zonen & Conduits, IEC 62443, Default Deny)
3. **In der OT hat Verfügbarkeit Vorrang vor Vertraulichkeit – in der IT umgekehrt.**
4. **Die Empfehlung lautet fast immer: hybrid.** Zeitkritisches lokal, Analyse und Backup in der Cloud.
5. **RAID ist kein Backup, Replikation ist kein Backup, Snapshot ist kein Backup.** 3-2-1 plus offline/immutable.
6. **RTO und RPO steuern die Wiederherstellungsstrategie** und stammen aus der Business Impact Analyse.
7. **Ein ungetestetes Backup ist kein Backup** – erst der Restore-Test belegt die RTO.
8. **Betroffene Systeme isolieren – nicht neu starten.** (Beweissicherung)
9. **Systeme mit Leistungs- oder Verhaltenskontrolle brauchen eine Betriebsvereinbarung** (§ 87 Abs. 1 Nr. 6 BetrVG).
10. **Vor der Abnahme vollständig testen und dokumentieren** – danach kehrt sich die Beweislast um.

---

## ✅ Checkliste für den Prüfungstag

- [ ] Bearbeitungshinweise gelesen: **je Aufgabe neue Lösungsseite**, **nur die ersten n Antworten** zählen
- [ ] Bei jeder Teilaufgabe **Punkte ÷ Anzahl = AFB** an den Rand notiert
- [ ] Bei AFB II jede Antwort mit **1–2 erklärenden Sätzen**
- [ ] Bei AFB III jede Antwort mit **Begründung + Konsequenz für genau diesen Betrieb**
- [ ] **Firmennamen und Anlagen aus Anlage 1** in den Antworten verwendet
- [ ] Grafikaufgaben (PSP, Ablaufplan, Zonenmodell) wirklich **gezeichnet**
- [ ] Antworten **nummeriert**, Handschrift **lesbar**
- [ ] Zeitkontrolle: **1 Punkt ≈ 1 Minute**, ~17 min Reserve
