# 14 · Projektunterstützung, Controlling & Dokumentation

> **Vorkommen in den Klausuren:** Aufgabe 5 in jeder Situationsaufgabe (12–21 P.).
> PTN 5a (Stakeholderanalyse) + 5b (Controlling) · LogiCenter 5a (Aufwandsanalyse) + 5b (Doku/Kundenberatung) · CampusTech 5a · MobilPlus 5a · MediVernetz 5b · StreamHub 5b · **Titanova 1. SA Aufg. 5 (20 P. phasenorientierter Projektstrukturplan)** und 2. SA Aufg. 5a (12 P. Kennzahlen) + 5b (10 P. Statusbericht)
> **Curriculumbezug:** 5.1.3 Projektumfeldanalyse · 5.2.2 projektbegleitende Dokumentation · 5.3.1–5.3.3 Ressourcenbedarf, Aufwandsanalyse, Projektkalkulation · 5.4.1–5.4.2 Kundenberatung und Roll-out-Unterstützung · 5.5.1–5.5.3 Projektcontrolling

---

## 1. Projektumfeld- und Stakeholderanalyse

**Die vier Bestandteile (AFB I, 3–4 P.):**
1. **Identifikation der Stakeholder** – wer ist beteiligt oder betroffen (intern, extern)
2. **Interesse bzw. Erwartung** je Stakeholder
3. **Einfluss / Betroffenheit** – bewertet in der **Macht-Interesse-Matrix**
4. **Kommunikations- bzw. Einbindungsstrategie**

```
                 hoch  ┌──────────────────┬──────────────────┐
                       │   ZUFRIEDEN      │   ENG EINBINDEN  │
                       │   HALTEN         │   (Key Player)   │
        M              │  Betriebsrat,    │  Geschäfts-      │
        a              │  Datenschutz     │  führung, IT-    │
        c              │                  │  Leitung, OT     │
        h    ─────────►├──────────────────┼──────────────────┤
        t              │   BEOBACHTEN     │   INFORMIEREN    │
                       │   (minimal)      │                  │
                       │  Nachbarabtei-   │  Anwender,       │
                 gering│  lungen          │  Facility-Team   │
                       └──────────────────┴──────────────────┘
                        gering        Interesse         hoch
```

**Umfeldkategorien (aus der IHK-Klausur Informationssicherheit, Aufg. 1a – 5 Kategorien):**
| Kategorie | Beispielaspekte |
|-----------|-----------------|
| **Wirtschaftlich** | Liquidität und Bonität, Preissteigerungsrisiko, Projektbudget |
| **Organisatorisch** | Anzahl benötigter Mitarbeitender, Stellenprofile, Arbeitsorganisation |
| **Technisch** | Schutzklassen, Zugangsmanagement, Verfügbarkeit/Up-Time, Energieversorgung, Digitalisierungsgrad |
| **Rechtlich** | DSGVO/BDSG, Umweltrecht, Mitbestimmung |
| **Ökologisch** | Klimaneutralität, Green-IT-Komponenten, Energieeffizienz |
| *(ergänzend)* **Sozial/Personell** | Akzeptanz, Qualifikation, Betriebsklima |

---

## 2. Der Projektstrukturplan (PSP) – 20-Punkte-Aufgabe

**Aufgabe (Titanova):** *„Entwerfen Sie einen phasenorientierten Projektstrukturplan mit fünf Phasen und jeweils drei Arbeitspaketen pro Phase.“*
→ **Wirklich zeichnen.** 5 Phasen × 3 Arbeitspakete + Struktur = 20 Punkte. Fließtext verschenkt Punkte.

```
                    ┌────────────────────────────────────────┐
                    │  Teilprojekt „Aktualisierung der       │
                    │   Nutzer-Hardware“                     │
                    └────────────────────┬───────────────────┘
        ┌──────────────┬─────────────────┼─────────────────┬──────────────┐
        ▼              ▼                 ▼                 ▼              ▼
  1 Initiierung   2 Planung        3 Beschaffung     4 Realisierung   5 Abschluss
  ┌───────────┐   ┌────────────┐   ┌─────────────┐   ┌────────────┐  ┌────────────┐
  │1.1 Ist-   │   │2.1 Soll-   │   │3.1 Ausschr./│   │4.1 Imaging │  │5.1 Abnahme │
  │ Analyse   │   │ Konzept    │   │ Angebots-   │   │ & Konfig.  │  │ & Doku     │
  │ Endgeräte │   │ Hardware-  │   │ vergleich   │   │            │  │            │
  │           │   │ standard   │   │             │   │            │  │            │
  ├───────────┤   ├────────────┤   ├─────────────┤   ├────────────┤  ├────────────┤
  │1.2 Anfor- │   │2.2 Zeit- & │   │3.2 Bestell. │   │4.2 Roll-out│  │5.2 Über-   │
  │ derungen &│   │ Ressourcen-│   │ & Lieferung │   │ in Wellen  │  │ gabe an    │
  │ Stakeholder│  │ planung    │   │             │   │ + Migration│  │ den Betrieb│
  ├───────────┤   ├────────────┤   ├─────────────┤   ├────────────┤  ├────────────┤
  │1.3 Projekt│   │2.3 Risiko- │   │3.3 Wareein- │   │4.3 Schulung│  │5.3 Alt-    │
  │ auftrag & │   │ analyse &  │   │ gangsprüfung│   │ & Hypercare│  │ geräte-    │
  │ Kick-off  │   │ Testkonzept│   │ & Inventar  │   │            │  │ entsorgung │
  └───────────┘   └────────────┘   └─────────────┘   └────────────┘  │ + Lessons  │
                                                                      │ Learned    │
                                                                      └────────────┘
```

**Gliederungsarten des PSP:**
| Art | Gliederung nach | Wann |
|-----|-----------------|------|
| **phasenorientiert** | zeitlichen Projektphasen | **hier gefordert** – klassische Projekte |
| objektorientiert | Teilprodukten/Komponenten | Produktentwicklung |
| funktionsorientiert | Fachfunktionen/Abteilungen | organisationsübergreifend |
| gemischt | Kombination | große Projekte |

> **Formregeln:** Jedes Arbeitspaket ist ein **Substantiv-Ergebnis** („Ist-Analyse Endgeräte“), nicht ein Verb-Satz. Nummerierung durchgängig (1, 1.1, 1.2 …). Die unterste Ebene ist das Arbeitspaket – ihm werden Verantwortlicher, Aufwand und Termin zugeordnet.

---

## 3. Aufwandsanalyse und Ressourcenplanung

**Die vier Aspekte (AFB I/II):**
1. **Personalbedarf und Qualifikation** – welche Kompetenzen und Kapazitäten werden für Integration und Betrieb benötigt; interne vs. externe Ressourcen.
2. **Sachmittel** – Hardware, Gateways, Server/Leitplattform, **Lizenzen**, Netzkomponenten, Werkzeuge.
3. **Zeit- und Terminplanung** – Arbeitspakete, **Abhängigkeiten** und Meilensteine inklusive Puffer.
4. **Budget / Kosten** – Kalkulation nach Kostenarten und Berücksichtigung einer **Risikoreserve**.

**Schätzverfahren (Zusatzwissen für 2 Punkte):**
| Verfahren | Prinzip |
|-----------|---------|
| **Analogieschätzung** | Vergleich mit abgeschlossenen, ähnlichen Projekten |
| **Expertenschätzung / Delphi** | mehrere Experten schätzen unabhängig, Konsolidierung |
| **Drei-Punkt-Schätzung (PERT)** | (optimistisch + 4 × wahrscheinlich + pessimistisch) ÷ 6 |
| **Bottom-up** | Aufwand je Arbeitspaket summieren – genau, aber aufwendig |
| **Parametrisch** | Kennzahlen × Menge (z. B. Minuten je Arbeitsplatz × 500) |

**Kostenarten:** Personalkosten (intern/extern) · Sachkosten (Hardware, Lizenzen) · Dienstleistungen · Schulung · Betriebskosten nach Go-Live · **Risikoreserve** (typisch 10–20 %).

---

## 4. Projektcontrolling

**Die drei Standardaspekte (AFB II, 6 P.):**
1. **Soll-Ist-Vergleich** – laufender Abgleich von **Terminen, Kosten und Leistung** zur Erkennung von Abweichungen.
2. **Kennzahlen und Meilensteintrendanalyse** – Fortschritts- und Trendverfolgung als Basis für Steuerungsentscheidungen.
3. **Statusberichte und Aufgabenverfolgung** – regelmäßige, verdichtete Berichterstattung sowie Nachverfolgung offener Punkte und Risiken.

### Das magische Dreieck
```
              Leistung / Qualität
                     ▲
                    ╱ ╲
                   ╱   ╲
                  ╱     ╲
                 ╱       ╲
          Zeit ◄───────────► Kosten
   Eine Ecke ändern heißt: mindestens eine andere zieht nach.
```

### Meilensteintrendanalyse (MTA)
```
 geplanter
 Endtermin
   KW 40 ┤                            ● ← Trend: Verzug
   KW 38 ┤                    ●───────
   KW 36 ┤            ●───────
   KW 34 ┤    ●───────                    waagerecht = im Plan
         └────┴───────┴───────┴───────┴─  steigend   = Verzug
           KW30    KW32    KW34    KW36   fallend    = Vorsprung
                   Berichtszeitpunkt
```

---

## 5. Kennzahlen zur Projektbeurteilung (12 P., AFB II)

**Muster: Kennzahl benennen + erläutern, was sie aussagt und welche Steuerungsinformation sie liefert.**

| Kennzahl | Erläuterung |
|----------|-------------|
| **Kostentreue** | Evaluiert, ob das Projekt innerhalb des geplanten Budgets liegt. Eine Überschreitung des kalkulierten Budgets kann auf Fehler in der Projektarbeit oder eine unrealistische Vorkalkulation hinweisen. Ist die Überschreitung nachweislich auf ein einzelnes Ereignis zurückzuführen (z. B. Mehrkosten für Nutzerhardware), ist dies zu vermerken. |
| **Termintreue** | Verhältnis erreichter zu geplanten Meilensteinterminen; zeigt Verzögerungen und deren Ursachen. |
| **Kapazitätsauslastung** | Verhältnis eingeplanter zu verfügbarer Personalkapazität; deckt Über- oder Unterlast im Team auf. |
| **Change-Request-Rate** | Anzahl und Umfang von Änderungsanträgen; hohe Werte deuten auf unklare Anforderungen zu Projektbeginn hin. |
| **Earned-Value-Kennzahlen** | **EV** (Fertigstellungswert), **CPI** = EV/AC (Kosteneffizienz), **SPI** = EV/PV (Termineffizienz). Werte < 1 zeigen Kosten- bzw. Terminüberschreitung. |
| *(weitere)* **Fertigstellungsgrad**, Fehler-/Mängelquote, Risikoanzahl, offene Punkte | |

### Earned Value – die Kurzformel
```
PV (Planned Value)  = geplanter Wert zum Stichtag
EV (Earned Value)   = Wert der tatsächlich erbrachten Leistung
AC (Actual Cost)    = tatsächlich angefallene Kosten

CPI = EV / AC     < 1 → teurer als geplant
SPI = EV / PV     < 1 → langsamer als geplant
```

---

## 6. Der Statusbericht – inhaltliche Punkte (10 P.)

Neben den Kennzahlen gehören in einen Statusbericht:

1. **Meilensteine** – Beschreibung des aktuell bearbeiteten Meilensteins bzw. Bericht zum zuletzt abgeschlossenen Meilenstein und **Ausblick auf den nächsten**.
2. **Projektrisiken im Berichtszeitraum** – eingetretene, abgewehrte und mögliche Risiken.
3. **Offene Fragen und Entscheidungen**, die getroffen bzw. geklärt werden müssen.
4. **Ressourcenstatus** – Verfügbarkeit von Personal, Sachmitteln und Budget.
5. **Stakeholder-Feedback**.
6. **Ausblick auf den weiteren Projektverlauf**.
   *(Ergänzend: Ampelstatus je Dimension, Änderungsanträge, Qualitätsstatus/Testfortschritt.)*

**Formregeln:** empfängerorientiert (Management = Ampel und Entscheidungsbedarf; Fachteam = Details), regelmäßiger Rhythmus, **immer dieselbe Struktur**, Abweichungen mit Maßnahme und Verantwortlichem.

---

## 7. Projektbegleitende Dokumentation und Kundenberatung

**Die drei Standardaspekte (AFB II, 6 P.):**
1. **PM-Handbuch und Statusberichte** – einheitliche, empfängerorientierte projektbegleitende Dokumentation für unterschiedliche Adressaten.
2. **Anwender- und Betriebsdokumentation** – nachvollziehbare Unterlagen für Betrieb und Wartung der Systeme (Netzpläne, Konfigurationen, Runbooks, Notfallhandbuch, Ansprechpartner).
3. **Regelmäßige Kundenberatung** – Anforderungsklärung, Abstimmung und Feedback im Projektverlauf; bei MobilPlus konkret mit Fahrbetrieb, Werkstatt und Datenschutz.

| Dokumentart | Zielgruppe | Inhalt |
|-------------|-----------|--------|
| **Projekthandbuch** | Projektbeteiligte | Ziele, Organisation, Rollen, Prozesse, Vorlagen |
| **Statusbericht** | Auftraggeber, Lenkungskreis | Fortschritt, Kennzahlen, Risiken, Entscheidungsbedarf |
| **Betriebsdokumentation** | IT-Betrieb | Architektur, Netzplan, Konfigurationen, Runbooks, Wiederanlaufpläne |
| **Anwenderdokumentation** | Endnutzer | Kurzanleitungen, FAQ, Schulungsunterlagen |
| **Abnahmeprotokoll** | beide Vertragsparteien | Ergebnis, Restpunkte, Termine, Unterschriften |
| **Lessons Learned / Abschlussbericht** | Organisation | Erkenntnisse für Folgeprojekte |

> **Prinzip:** *Dokumentation entsteht **projektbegleitend**, nicht am Ende.* Nachträglich erstellte Dokumentation ist unvollständig und bindet Ressourcen nach dem Go-Live.

---

## 8. Projektrisiken (typisch Infrastrukturprojekt)

| Risiko | Ursache | Auswirkung | Gegenmaßnahme |
|--------|---------|------------|---------------|
| **Lieferverzögerung bei Hardware** | Engpässe in der Lieferkette | Verzögerung des Inbetriebnahmeplans, Verschiebung von Abnahmetests, mögliche **Vertragsstrafen** | frühzeitige Bestellung mit Puffer, **Rahmenverträge** mit garantierten Lieferzeiten, **Zweitlieferantenstrategie**, Lagerhaltung von Standardkomponenten, Lieferstatus-Tracking |
| **Unzureichende Standortanbindung / WAN** | Netzanbindung nicht rechtzeitig verfügbar oder mit Performanceproblemen | Systeme können nicht produktiv gehen, Testbetrieb verzögert sich, Notbetrieb erforderlich | frühzeitige Beauftragung der Leitungsprovider, **redundante Anbindung** (Glasfaser + LTE/5G-Backup), Vorab-Performancetests, permanentes Monitoring (Latenz, Jitter, Paketverlust), Fallback-Szenarien |
| **Verspätete Vorleistungen anderer Teilprojekte** | Bau, Elektro, Sicherheitstechnik oder OT liefern nicht rechtzeitig oder nicht spezifikationskonform | Installation kann nicht beginnen, Ressourcen stehen still, Kosten steigen | verbindliche **Schnittstellen- und Abhängigkeitsmatrix**, wöchentliche Koordinationsmeetings, klare Definition der Vorleistungen, **Eskalationsmechanismus**, gemeinsamer Projektkalender |
| **Sicherheits- und Compliance-Risiken** | Sicherheitsanforderungen nicht vollständig erfüllt | Nachbesserungen, Audits, Verzögerung der Freigabe, Reputationsrisiko | **Informationssicherheit (CISO/ISB) bereits in der Planungsphase** einbinden, Schutzbedarfsfeststellung, BSI-konforme Maßnahmen, Penetrationstests vor Inbetriebnahme, dokumentierte Abnahmeprozesse |
| **Abhängigkeit vom Dienstleister (Vendor Lock-in)** | Kapazitäts- oder Qualitätsmängel beim Dienstleister | erhöhte Kosten, Zeitverzögerung | vollständige Dokumentation im eigenen Besitz, **vertragliche Exit-Klauseln**, offene Standards, regelmäßige Know-how-Übergaben, Benchmarking, **SLA mit Vertragsstrafen** |

---

## 9. Selbsttest

1. Nenne drei Bestandteile einer Projektumfeld- bzw. Stakeholderanalyse.
2. Erläutere drei Aspekte des Projektcontrollings.
3. Nenne vier Kennzahlen zur Beurteilung des Projektfortschritts und erläutere zwei davon.
4. Welche fünf inhaltlichen Punkte gehören neben Kennzahlen in einen Statusbericht?
5. Skizziere einen phasenorientierten PSP mit fünf Phasen für ein Hardware-Roll-out-Projekt.
6. Nenne ein typisches Projektrisiko mit Ursache, Auswirkung und zwei Gegenmaßnahmen.

<details>
<summary>Lösungen</summary>

1. Identifikation der Stakeholder · Interesse bzw. Erwartung je Stakeholder · Einfluss/Betroffenheit (Macht-Interesse-Matrix) · Kommunikations- und Einbindungsstrategie.
2. **Soll-Ist-Vergleich** (laufender Abgleich von Terminen, Kosten und Leistung zur Erkennung von Abweichungen) · **Kennzahlen und Meilensteintrendanalyse** (Fortschritts- und Trendverfolgung als Grundlage von Steuerungsentscheidungen) · **Statusberichte und Aufgabenverfolgung** (verdichtete Berichterstattung, Nachverfolgung offener Punkte und Risiken).
3. Kostentreue · Termintreue · Kapazitätsauslastung · Change-Request-Rate · Earned-Value-Kennzahlen (EV, CPI, SPI). Erläuterung z. B.: **Kostentreue** zeigt, ob das Projekt im Budget liegt; Abweichungen weisen auf Fehler in der Projektarbeit oder eine unrealistische Vorkalkulation hin. **SPI** = EV/PV; ein Wert unter 1 bedeutet, dass weniger Leistung erbracht wurde als geplant – das Projekt liegt im Terminverzug.
4. Meilensteine (aktueller/letzter/nächster) · Projektrisiken im Berichtszeitraum · offene Fragen und zu treffende Entscheidungen · Ressourcenstatus · Stakeholder-Feedback · Ausblick auf den weiteren Verlauf.
5. Initiierung → Planung → Beschaffung → Realisierung → Abschluss, je drei Arbeitspakete (siehe Abschnitt 2).
6. **Lieferverzögerung bei Hardware.** Ursache: Engpässe in der Lieferkette. Auswirkung: Verzögerung des Inbetriebnahmeplans, Verschiebung von Abnahmetests, mögliche Vertragsstrafen. Gegenmaßnahmen: frühzeitige Bestellung mit Zeitpuffer und Rahmenverträgen mit garantierten Lieferzeiten sowie eine **Zweitlieferantenstrategie** für zentrale Netzwerk- und Serverkomponenten.

</details>
