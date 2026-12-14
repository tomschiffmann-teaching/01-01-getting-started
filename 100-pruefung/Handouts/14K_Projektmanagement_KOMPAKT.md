# 14 K · Projektmanagement – KOMPAKT

> **Wo die Punkte liegen:** QS 5 = **12 Punkte je Situationsaufgabe**, praktisch immer **Aufgabe 5** (a + b).
> Titanova: SA1 Aufg. 5 = **20 P. PSP** · SA2 Aufg. 5a = **12 P. Kennzahlen** + 5b = **10 P. Statusbericht**.
> Ausführliche Fassung: [14_Projektmanagement_und_Controlling.md](14_Projektmanagement_und_Controlling.md)

---

## 0 · Antwortmuster (gilt für jede PM-Aufgabe)

| Operator                    | Erwartung                        | Faustregel                    |
| --------------------------- | -------------------------------- | ----------------------------- |
| **Nennen**                  | Stichworte                       | 1 P. je Nennung               |
| **Erläutern / Beschreiben** | Nennung **+ Wirkung/Begründung** | 2 P. je Punkt → immer 2 Sätze |
| **Entwerfen / Skizzieren**  | **Zeichnung**, kein Fließtext    | Struktur gibt Punkte          |

> **Zahlwort in der Aufgabe = Anzahl der Absätze.** „Drei Aspekte" → drei nummerierte Blöcke, jeder mit Bezug **auf den Fall** (Firmenname, Standorte, System nennen).

---

## 1 · Projektumfeld- & Stakeholderanalyse

**4 Schritte:** ① Stakeholder identifizieren (intern/extern) → ② Interesse/Erwartung → ③ Einfluss & Betroffenheit (**Macht-Interesse-Matrix**) → ④ Kommunikations-/Einbindungsstrategie.

```
                   Interesse GERING            Interesse HOCH
               ┌────────────────────────┬────────────────────────────┐
  Macht HOCH   │ ZUFRIEDEN HALTEN       │ ENG EINBINDEN (Key Player) │
               │ Betriebsrat, DSB       │ GF, IT-Leitung, OT-Leitung │
               ├────────────────────────┼────────────────────────────┤
  Macht GERING │ BEOBACHTEN             │ INFORMIEREN                │
               │ Nachbarabteilung       │ Anwender, Facility         │
               └────────────────────────┴────────────────────────────┘
```

**5 Umfeldkategorien:** **wirtschaftlich** (Budget, Bonität, Preissteigerung) · **organisatorisch** (Personal, Stellenprofile, Abläufe) · **technisch** (Verfügbarkeit, Zutritt, Energie, Digitalisierungsgrad) · **rechtlich** (DSGVO/BDSG, Mitbestimmung) · **ökologisch** (Green IT, Energieeffizienz).

---

## 2 · Projektstrukturplan (PSP)

**Phasenorientiert, 5 Phasen × 3 Arbeitspakete – zeichnen, nicht beschreiben!**

```
                   Projekt / Teilprojekt „…"
   ┌───────────┬───────────┬───────────┬───────────┬───────────┐
   1 Initiier.  2 Planung   3 Beschaff. 4 Realisier. 5 Abschluss
   1.1 Ist-Ana. 2.1 Soll-   3.1 Ausschr./ 4.1 Aufbau/  5.1 Abnahme
       lyse         konzept      Angebots-    Imaging &     & Doku
   1.2 Anforde- 2.2 Zeit- &      vergleich    Konfig.   5.2 Übergabe
       rungen &     Ressourcen 3.2 Bestellung 4.2 Roll-out   Betrieb
       Stakehold.   planung      & Lieferung      in Wellen 5.3 Lessons
   1.3 Projekt- 2.3 Risiko-  3.3 Wareneing.- 4.3 Schulung   Learned /
       auftrag &    analyse &     prüfung &      & Hyper-    Alt-
       Kick-off     Testkonzept   Inventar       care        entsorgung
```

**Formregeln:** Arbeitspaket = **Substantiv-Ergebnis** („Ist-Analyse Endgeräte"), nie Verbsatz · durchgängige Nummerierung 1 / 1.1 / 1.2 · unterste Ebene trägt **Verantwortlichen, Aufwand, Termin**.
**Gliederungsarten:** phasen- (Zeit) · objekt- (Teilprodukte) · funktions- (Abteilungen) · gemischt.

---

## 3 · Aufwand, Ressourcen & Kalkulation

**4 Aspekte:** ① **Personal** (Anzahl + Qualifikation, intern/extern) ② **Sachmittel** (Hardware, Lizenzen, Netzkomponenten, Werkzeuge) ③ **Zeit/Termine** (Arbeitspakete, Abhängigkeiten, Meilensteine, **Puffer**) ④ **Budget** (Kostenarten + **Risikoreserve 10–20 %**).

**Schätzverfahren:** Analogie · Experten/Delphi · **Drei-Punkt (PERT) = (o + 4·w + p) / 6** · Bottom-up · parametrisch (z. B. Min. je Arbeitsplatz × 500).

---

## 4 · Projektcontrolling

**3 Standardaspekte (fast wortgleich abgefragt):**

1. **Soll-Ist-Vergleich** – laufender Abgleich von **Terminen, Kosten, Leistung**; Abweichungen früh erkennen.
2. **Kennzahlen & Meilensteintrendanalyse** – Fortschritt und Trend als Basis von Steuerungsentscheidungen.
3. **Statusberichte & Aufgabenverfolgung** – verdichtete Berichterstattung, Nachverfolgung offener Punkte und Risiken.

```
 Magisches Dreieck:   Leistung/Qualität       MTA-Linie(Milestone Trend Analysis):
                            ▲                  waagerecht = im Plan
                           ╱ ╲                 steigend   = Verzug
                     Zeit ◄───► Kosten         fallend    = Vorsprung
   Eine Ecke ändern → mindestens eine andere zieht nach.
```

**Earned Value:** PV = geplanter Wert · EV = erbrachte Leistung · AC = Ist-Kosten
→ **CPI = EV/AC** (< 1 = teurer) · **SPI = EV/PV** (< 1 = langsamer).

---

## 5 · Kennzahlen (12-P.-Aufgabe: nennen **+ erläutern**)

| Kennzahl                 | Aussage / Steuerungsinformation                                                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Kostentreue**          | Liegt das Projekt im Budget? Überschreitung ⇒ Fehler in der Projektarbeit oder unrealistische Vorkalkulation; Einmalereignisse gesondert vermerken. |
| **Termintreue**          | Erreichte zu geplanten Meilensteinterminen – zeigt Verzögerungen und deren Ursachen.                                                                |
| **Kapazitätsauslastung** | Eingeplante zu verfügbarer Personalkapazität – deckt Über-/Unterlast auf.                                                                           |
| **Change-Request-Rate**  | Anzahl/Umfang der Änderungsanträge – hohe Werte = unklare Anforderungen zu Projektbeginn.                                                           |
| **Fertigstellungsgrad**  | Anteil abgeschlossener Arbeitspakete am Gesamtumfang.                                                                                               |
| **CPI / SPI**            | Kosten- bzw. Termineffizienz; Werte < 1 signalisieren Überschreitung.                                                                               |

---

## 6 · Statusbericht (10 P.) – Inhalte **neben** den Kennzahlen

① **Meilensteine**: letzter/aktueller Stand **+ Ausblick auf den nächsten** ② **Risiken** im Berichtszeitraum (eingetreten, abgewehrt, möglich) ③ **offene Fragen & zu treffende Entscheidungen** ④ **Ressourcenstatus** (Personal, Sachmittel, Budget) ⑤ **Stakeholder-Feedback** ⑥ **Ausblick** auf den weiteren Verlauf.

**Form:** empfängerorientiert (Management = Ampel + Entscheidungsbedarf, Team = Details) · fester Rhythmus · **immer dieselbe Struktur** · jede Abweichung mit **Maßnahme + Verantwortlichem + Termin**.

---

## 7 · Dokumentation & Kundenberatung

| Dokument                  | Zielgruppe                 | Kern                                                   |
| ------------------------- | -------------------------- | ------------------------------------------------------ |
| **Projekthandbuch**       | Projektbeteiligte          | Ziele, Rollen, Prozesse, Vorlagen                      |
| **Statusbericht**         | Auftraggeber/Lenkungskreis | Fortschritt, Kennzahlen, Risiken, Entscheidungsbedarf  |
| **Betriebsdokumentation** | IT-Betrieb                 | Netzplan, Konfigurationen, Runbooks, Wiederanlaufpläne |
| **Anwenderdokumentation** | Endnutzer                  | Kurzanleitungen, FAQ, Schulungsunterlagen              |
| **Abnahmeprotokoll**      | beide Vertragsparteien     | Ergebnis, Restpunkte, Termine, Unterschriften          |
| **Lessons Learned**       | Organisation               | Erkenntnisse für Folgeprojekte                         |

> **Merksatz:** Dokumentation entsteht **projektbegleitend**, nicht am Ende. Dazu regelmäßige **Kundenberatung**: Anforderungen klären, abstimmen, Feedback einholen.

---

## 8 · Top-Projektrisiken (Ursache → Auswirkung → Gegenmaßnahme)

| Risiko                                          | Ursache → Auswirkung                                                              | Gegenmaßnahmen                                                                                          |
| ----------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Lieferverzug Hardware**                       | Lieferkettenengpass → Roll-out und Abnahmetests verschieben sich, Vertragsstrafen | früh bestellen + Puffer, **Rahmenverträge**, **Zweitlieferant**, Lieferstatus-Tracking                  |
| **Standortanbindung/WAN fehlt**                 | Leitung nicht rechtzeitig verfügbar → kein Produktivgang, Notbetrieb              | Provider früh beauftragen, **redundante Anbindung (Glasfaser + 5G)**, Vorab-Performancetest, Monitoring |
| **Verspätete Vorleistungen** (Bau, Elektro, OT) | Schnittstellen ungeklärt → Stillstand, Kostensteigerung                           | **Abhängigkeitsmatrix**, wöchentliche Koordination, **Eskalationsmechanismus**                          |
| **Sicherheit/Compliance**                       | Anforderungen unvollständig → Nachbesserung, Freigabeverzug                       | **ISB/CISO ab Planungsphase**, Schutzbedarfsfeststellung, Pentest vor Inbetriebnahme                    |
| **Vendor Lock-in**                              | Abhängigkeit vom Dienstleister → Kosten, Verzug                                   | Doku im eigenen Besitz, **Exit-Klauseln**, offene Standards, **SLA mit Vertragsstrafen**                |

---

## 9 · Spickzettel – auswendig

- **PSP:** 5 Phasen = Initiierung · Planung · Beschaffung · Realisierung · Abschluss
- **Controlling-Trias:** Soll-Ist-Vergleich · Kennzahlen/MTA · Statusbericht & Aufgabenverfolgung
- **Magisches Dreieck:** Zeit – Kosten – Leistung/Qualität
- **CPI = EV/AC · SPI = EV/PV · PERT = (o + 4w + p)/6 · Risikoreserve 10–20 %**
- **Stakeholder:** identifizieren → Interesse → Macht-Interesse-Matrix → Einbindungsstrategie
- **Statusbericht-6:** Meilensteine · Risiken · offene Entscheidungen · Ressourcen · Feedback · Ausblick
- **Umfeld-5:** wirtschaftlich · organisatorisch · technisch · rechtlich · ökologisch

---

## 10 · Selbsttest (5 Min.)

1. Drei Aspekte des Projektcontrollings – je mit einem erläuternden Satz.
2. Vier Kennzahlen zur Projektbeurteilung, zwei davon erläutern.
3. Fünf Inhalte eines Statusberichts neben den Kennzahlen.
4. Phasenorientierter PSP mit 5 Phasen × 3 Arbeitspaketen – skizzieren.
5. Vier Schritte der Stakeholderanalyse.
6. Ein Projektrisiko mit Ursache, Auswirkung und zwei Gegenmaßnahmen.

_(Lösungen: Abschnitte 4 · 5 · 6 · 2 · 1 · 8)_
