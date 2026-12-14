# 12 · Recht, Datenschutz, IT-Governance & Compliance

> **Vorkommen in den Klausuren:** Aufgabe 4 in **jeder** Situationsaufgabe (10 P.), bei MediVernetz und StreamHub sogar mehr.
> PTN 4a–4c · LogiCenter 4a–4c · CampusTech 4a/4b · MobilPlus 4a/4b · MediVernetz 4c + 5a (8 P. Governance/Compliance/Audits) · StreamHub 5a (8 P.) · Titanova 4b (Normbezug in Begründungen)
> **Curriculumbezug:** 4.1.1 rechtliche Rahmenbedingungen zur Datensicherheit · 4.5.1 rechtliche/regulatorische Rahmenbedingungen · 4.5.2 IT-Governance · 4.5.3 IT-Compliance · 4.5.4 Audits und Überwachung · 4.5.5 IT-Verträge und Claim-Management · 4.5.6 Rechtsfolgen der Abnahme

---

## 1. Die Rechtslandkarte

```mermaid
flowchart TD
    A[Rechtliche Rahmenbedingungen]
    A --> B[Datenschutz<br/>DSGVO · BDSG]
    A --> C[IT-Sicherheitsrecht<br/>NIS-2 · BSIG · KRITIS]
    A --> D["Arbeitsrecht und Mitbestimmung<br/>BetrVG 87 · ArbSchG"]
    A --> E["Vertrags- und Urheberrecht<br/>BGB · Lizenzrecht"]
    A --> F["Produkt- und Branchenrecht<br/>Maschinen-VO/CE · MDR · ProdHaftG"]
    A --> G["Normen und Standards<br/>ISO/IEC 27001 · BSI 200-x<br/>IEC 62443 · B3S"]
```

---

## 2. Datenschutz: DSGVO / BDSG

### Die Grundsätze (Art. 5 DSGVO)
| Grundsatz | Bedeutung im Projekt |
|-----------|----------------------|
| **Rechtmäßigkeit** | Rechtsgrundlage nötig (Vertrag, berechtigtes Interesse, Einwilligung, gesetzliche Pflicht) |
| **Zweckbindung** | Standortdaten für Disposition ≠ für Leistungskontrolle des Fahrpersonals |
| **Datenminimierung** | nur erheben, was erforderlich ist |
| **Richtigkeit** | Daten aktuell halten |
| **Speicherbegrenzung** | **Löschfristen und Löschkonzept** (Videodaten typischerweise 48–72 h) |
| **Integrität und Vertraulichkeit** | TOM nach Art. 32 |
| **Rechenschaftspflicht** | Nachweisbarkeit aller Maßnahmen (Art. 5 Abs. 2) |

### Die Pflichten-Werkzeuge (Nachweisführung)
| Instrument | Wozu |
|------------|------|
| **Verzeichnis von Verarbeitungstätigkeiten (VVT)**, Art. 30 | dokumentiert jede Verarbeitung – erfüllt die Rechenschaftspflicht |
| **Datenschutz-Folgenabschätzung (DSFA)**, Art. 35 | **Pflicht bei voraussichtlich hohem Risiko**: systematische Überwachung öffentlich zugänglicher Bereiche (Videoüberwachung), umfangreiche Verarbeitung besonderer Kategorien (Gesundheitsdaten), umfangreiche Standortdatenverarbeitung |
| **Auftragsverarbeitungsvertrag (AVV)**, Art. 28 | zwingend bei Cloud- und Dienstleisternutzung; regelt Weisungsbindung, TOM, Unterauftragnehmer, Löschung |
| **Löschkonzept** | Fristen je Datenart, technisch umgesetzt |
| **TOM**, Art. 32 | Verschlüsselung, Pseudonymisierung, Verfügbarkeit, Belastbarkeit, regelmäßige Überprüfung |
| **Meldung**, Art. 33/34 | 72 h an die Aufsichtsbehörde, Benachrichtigung Betroffener bei hohem Risiko |
| **Drittstaatentransfer**, Art. 44 ff. | Angemessenheitsbeschluss, Standardvertragsklauseln, Transfer Impact Assessment (**Cloud Act**-Problematik) |

### Besondere Kategorien (Art. 9 DSGVO)
**Gesundheitsdaten, biometrische Daten, Daten über die ethnische Herkunft usw.** unterliegen einem **grundsätzlichen Verarbeitungsverbot mit Erlaubnisvorbehalt**. Für MediVernetz ist das das zentrale Argument:
> *„Gesundheitsdaten fallen unter Art. 9 DSGVO und unterliegen strengstem Schutz; erforderlich sind Zweckbindung, strikte Erforderlichkeitsprüfung, besonders geschützte Verarbeitung und in aller Regel eine Datenschutz-Folgenabschätzung.“*

Auch **biometrische Zutrittsverfahren** (Fingerabdruck, Gesichtserkennung) fallen unter Art. 9 – ein häufig übersehener Punkt beim Zutrittskonzept.

---

## 3. IT-Sicherheitsrecht: NIS-2, BSIG, KRITIS

| Begriff | Kernaussage |
|---------|-------------|
| **NIS-2-Richtlinie** | Erweitert den Kreis der verpflichteten Einrichtungen erheblich (auch mittelgroße Unternehmen in 18 Sektoren); fordert **Risikomanagement, Meldepflichten, Business Continuity, Lieferkettensicherheit** und macht die **Geschäftsleitung persönlich verantwortlich** |
| **BSIG / KRITIS** | Betreiber kritischer Infrastrukturen (u. a. Gesundheit, Energie, Wasser, Transport, IT) müssen **Stand der Technik** umsetzen und **Störungen an das BSI melden** (§ 8b BSIG) sowie die Umsetzung alle zwei Jahre nachweisen |
| **B3S** | branchenspezifischer Sicherheitsstandard, der die KRITIS-Anforderungen konkretisiert (z. B. B3S Medizinische Versorgung) |
| **Meldefristen NIS-2** | Frühwarnung binnen **24 h**, Meldung binnen **72 h**, Abschlussbericht binnen **1 Monat** |

> **MediVernetz ist ausdrücklich KRITIS** – dort gehört NIS-2/§ 8b BSIG in jede Rechtsantwort.

---

## 4. Mitbestimmung: BetrVG § 87

**Der Klassiker, den fast alle vergessen.**

> § 87 Abs. 1 Nr. 6 BetrVG: Der Betriebsrat hat ein **erzwingbares Mitbestimmungsrecht** bei der Einführung und Anwendung **technischer Einrichtungen, die dazu bestimmt oder geeignet sind, Verhalten oder Leistung der Arbeitnehmer zu überwachen.**

**„Geeignet“ genügt** – eine Überwachungsabsicht ist nicht erforderlich. Betroffen sind praktisch alle Systeme dieser Klausuren:

| System | Warum mitbestimmungspflichtig |
|--------|-------------------------------|
| Fahrzeug-Telematik (MobilPlus) | Standort- und Fahrverhalten des Fahrpersonals auswertbar |
| Zutrittskontrolle (CampusTech) | Anwesenheits- und Bewegungsprofile |
| Videoüberwachung | Verhaltenskontrolle |
| Pickrate/Leistungsdaten (LogiCenter) | Leistungskontrolle je Mitarbeitendem |
| Monitoring von Arbeitsplatz-Endgeräten | Nutzungsverhalten |

**Lösung: Betriebsvereinbarung** – regelt zulässige Auswertungen, Zweckbindung, Zugriffsberechtigte, Speicherfristen und den Ausschluss individueller Leistungskontrolle. Sie ist zugleich **Rechtsgrundlage nach Art. 88 DSGVO / § 26 BDSG**.

---

## 5. Weitere Rechtsgebiete

| Gebiet | Relevanz |
|--------|----------|
| **Lizenz- und Urheberrecht** | Nachweisbare Lizenzkonformität, Audit-Risiko, Open-Source-Lizenzpflichten (siehe Handout 13) |
| **Maschinenrichtlinie/-verordnung & CE** | Änderungen an Maschinen können eine **neue Konformitätsbewertung** auslösen; nachträgliche Vernetzung kann eine „wesentliche Veränderung“ sein |
| **Produkthaftung (ProdHaftG)** | Haftung für fehlerhafte Produkte; bei OT-Vernetzung relevant |
| **MDR (Medizinprodukteverordnung)** | Änderungen an Medizingeräten (auch Patches!) können die **Zulassung berühren** – der Hersteller muss freigeben. Das ist die juristische Ursache der „nicht patchbaren Geräte“ |
| **Arbeitsschutzgesetz (ArbSchG)** | Betrieb fahrerloser Transportsysteme, Gefährdungsbeurteilung |
| **Telekommunikations-Digitale-Dienste-Datenschutz-Gesetz (TDDDG)** | Zugriff auf Endeinrichtungen, Cookies |
| **Aufbewahrungspflichten (HGB/AO, GoBD)** | 6 bzw. 10 Jahre; **unveränderbare Archivierung** – wichtig für DMS-Projekte |
| **Geschäftsgeheimnisgesetz (GeschGehG)** | Schutz von CAD-/Konstruktionsdaten erfordert angemessene Geheimhaltungsmaßnahmen |

---

## 6. IT-Governance vs. IT-Compliance

| | **IT-Governance** | **IT-Compliance** |
|---|-------------------|-------------------|
| Frage | *Steuern wir die IT richtig?* | *Halten wir die Regeln ein?* |
| Definition | **Ausrichtung der IT an den Unternehmenszielen** mit klaren Verantwortlichkeiten und Steuerungsstrukturen | **Einhaltung gesetzlicher, vertraglicher und interner Vorgaben**, nachweisbar durch Richtlinien, Kontrollen und Audits |
| Rahmenwerke | **COBIT**, ISO/IEC 38500, ITIL (Servicemanagement) | ISO/IEC 27001, DSGVO, NIS-2, interne Richtlinien |
| Instrumente | IT-Strategie, Portfolio- und Rollenmodell, Kennzahlen, Investitionsentscheidungen | Richtlinien, Kontrollen, Nachweise, Audits, Schulungen |

**Fertige 2-Punkte-Sätze:**
- **IT-Governance** – Ausrichtung der IT an den Unternehmenszielen mit klaren Verantwortlichkeiten und Steuerungsstrukturen (z. B. nach COBIT/ISO 38500).
- **IT-Compliance** – Einhaltung gesetzlicher, vertraglicher und interner Vorgaben, nachweisbar durch Richtlinien, Kontrollen und Audits.

---

## 7. Audits – warum sie notwendig sind (AFB III, 3 P.)

> **Begründete Antwort:** *„Audits weisen die **Wirksamkeit und Compliance** der getroffenen Maßnahmen nach, decken Abweichungen **frühzeitig** auf und sind Voraussetzung für **Zertifizierungen** sowie zur Erfüllung **aufsichtsrechtlicher Anforderungen**. Ohne regelmäßige Prüfung bleibt offen, ob dokumentierte Maßnahmen im Betrieb tatsächlich gelebt werden – die Rechenschaftspflicht der DSGVO und die Nachweispflichten nach NIS-2/KRITIS wären nicht erfüllbar.“*

| Auditart | Wer prüft | Zweck |
|----------|-----------|-------|
| **Internes Audit (1st Party)** | eigene, unabhängige Stelle | Selbstkontrolle, Vorbereitung |
| **Lieferantenaudit (2nd Party)** | Kunde beim Dienstleister | Nachweis vertraglicher Sicherheitsstandards |
| **Zertifizierungsaudit (3rd Party)** | akkreditierte Stelle | ISO/IEC 27001, BSI-Grundschutz-Zertifikat |
| **Penetrationstest / technisches Audit** | Spezialist | technische Wirksamkeit |

**Ablauf:** Auditplan → Prüfung (Dokumente, Interviews, Stichproben) → Feststellungen (Findings, Abweichungen) → **Maßnahmenplan** → Nachverfolgung → Wirksamkeitsprüfung (PDCA).

---

## 8. IT-Verträge und Claim-Management

| Aspekt | Inhalt |
|--------|--------|
| **Vertragsgestaltung / SLA** | klare Leistungsbeschreibung, **Service Level** (Verfügbarkeit, Reaktions- und Wiederherstellungszeiten), Abnahmekriterien, Pflichten und Qualität; Vertragsstrafen/Malus |
| **Claim-Management** | strukturierte **Erfassung und Bewertung von Nachforderungen und Change Requests** hinsichtlich Kosten, Termin und Vertrag; frühzeitige Anzeige von Behinderungen |
| **Vertragsarten** | **Werkvertrag** (Erfolg geschuldet, Abnahme, Gewährleistung) vs. **Dienstvertrag** (Tätigkeit geschuldet, keine Abnahme) – für die Abnahmefrage entscheidend |
| **Exit-Klauseln** | Datenportabilität, Know-how-Transfer, Übergabeprozesse gegen Vendor Lock-in |
| **AVV** | bei Verarbeitung personenbezogener Daten durch den Dienstleister zwingend |
| **Haftung und Versicherung** | Haftungsbegrenzungen, Cyberversicherung |

---

## 9. Rechtsfolgen der Abnahme (AFB III, 3 P.) – Musterantwort

> **„Mit der Abnahme gehen in der Regel Gefahr und Vergütungsfälligkeit über, Gewährleistungsfristen beginnen und die Beweislast für Mängel kann sich zulasten des Auftraggebers verschieben. Für die NetSys folgt daraus, dass vor der Abnahme vollständige Tests und eine lückenlose Dokumentation vorliegen müssen, da spätere Mängelrügen erschwert werden.“**

**Die vier Rechtsfolgen im Einzelnen:**
1. **Gefahrübergang** – ab Abnahme trägt der Auftraggeber das Risiko des zufälligen Untergangs.
2. **Fälligkeit der Vergütung** – der Werklohn wird zahlbar (§ 641 BGB).
3. **Beginn der Gewährleistungsfrist** – Verjährung der Mängelansprüche startet.
4. **Umkehr der Beweislast** – nach Abnahme muss der **Auftraggeber** beweisen, dass ein Mangel bereits bei Abnahme vorlag.

**Konsequenz für die Praxis:** Abnahmekriterien vorab schriftlich vereinbaren · vollständige Tests **vor** der Abnahme · **Abnahmeprotokoll mit Restpunkteliste** und Terminen · Mängel ausdrücklich vorbehalten (§ 640 Abs. 3 BGB: Vorbehalt bei Abnahme trotz bekannter Mängel).

---

## 10. Nachweisführung der Compliance (AFB III, 2 × 3 P.)

| Maßnahme | Beurteilung und Begründung |
|----------|----------------------------|
| **Verfahrensverzeichnis und Löschkonzept / DSFA** | Beurteilt: sehr geeignet – erfüllt die **Rechenschaftspflicht** nach Art. 5 Abs. 2 DSGVO und dokumentiert die Rechtmäßigkeit der Videoüberwachung bzw. der Standortdatenverarbeitung gegenüber der Aufsichtsbehörde |
| **Regelmäßige Audits und Zugriffskontrollen** | Beurteilt: geeignet – weisen die **Wirksamkeit** der Maßnahmen nach und decken Abweichungen frühzeitig auf; die Auswertung der Zutritts- und Zugriffsprotokolle belegt die tatsächliche Einhaltung im Betrieb |
| **Betriebsvereinbarung** | Beurteilt: geeignet – schafft zugleich den **Mitbestimmungsnachweis** nach BetrVG und die datenschutzrechtliche Grundlage; regelt verbindlich die zulässige Datennutzung und schließt Leistungskontrolle aus |
| **Zertifizierung (ISO/IEC 27001, BSI-Grundschutz)** | Beurteilt: aufwendig, aber sehr wirksam – externer, unabhängiger Nachweis gegenüber Kunden und Aufsicht |

---

## 11. Standard-Antwortsets

### „Nennen Sie drei rechtliche bzw. regulatorische Rahmenbedingungen“ (AFB I, 3 P.)
- **DSGVO / BDSG** (Verarbeitung personenbezogener Daten)
- **IT-Sicherheitsgesetz / NIS-2 bzw. KRITIS-Vorgaben** (bei Betroffenheit)
- **Maschinenrichtlinie / CE-Kennzeichnung und Produkthaftung**
- **Lizenz- und Urheberrecht**
- **ISO/IEC 27001** als Normrahmen
- *(fallabhängig)* **Mitbestimmung / Betriebsvereinbarung** nach BetrVG · **Arbeitsschutzgesetz** beim Betrieb von FTS

### „Erläutern Sie zwei rechtliche Anforderungen für Zutritts- und Videodaten“ (AFB II, 4 P.)
1. **DSGVO** – Zutritts- und Videodaten sind personenbezogen: Zweckbindung, Erforderlichkeit, Löschfristen und gegebenenfalls eine **Datenschutz-Folgenabschätzung** sind einzuhalten; die Betroffenen sind zu informieren.
2. **Mitbestimmung / Betriebsvereinbarung** – Systeme mit möglicher Verhaltens- und Leistungskontrolle erfordern die Beteiligung des Betriebsrats (**§ 87 Abs. 1 Nr. 6 BetrVG**); die Betriebsvereinbarung regelt zulässige Auswertungen und Speicherfristen.

### „Erläutern Sie vier rechtliche bzw. organisatorische Anforderungen“ (StreamHub, 8 P.)
1. **DSGVO** – rechtmäßige Verarbeitung der Nutzer- und Abrechnungsdaten (Zweckbindung, Löschfristen, Betroffenenrechte).
2. **Auftragsverarbeitung / Cloud-Nutzung** – Abschluss eines **AVV** nach Art. 28 und Prüfung von **Drittstaatentransfers**.
3. **IT-Verträge und Claim-Management** – SLA, Abnahmekriterien und strukturierte Behandlung von Nachforderungen.
4. **IT-Governance / Compliance** – klare Verantwortlichkeiten und Nachweis der Einhaltung interner und externer Vorgaben durch Richtlinien, Kontrollen und Audits.

---

## 12. Selbsttest

1. Wann ist eine Datenschutz-Folgenabschätzung Pflicht? Nenne drei typische Auslöser aus den Klausurfällen.
2. Welche Norm regelt die Mitbestimmung bei Telematiksystemen, und warum greift sie schon ohne Überwachungsabsicht?
3. Unterscheide IT-Governance und IT-Compliance in je einem Satz.
4. Nenne die vier Rechtsfolgen der Abnahme und die daraus folgende Konsequenz für den Auftragnehmer.
5. Warum sind regelmäßige Audits notwendig? Formuliere eine 3-Punkte-Antwort.
6. Welche zwei Rechtsgrundlagen nennst du für ein Klinikum, das Gesundheitsdaten verarbeitet?

<details>
<summary>Lösungen</summary>

1. Bei **voraussichtlich hohem Risiko** für die Rechte und Freiheiten der Betroffenen. Auslöser: **systematische Videoüberwachung** öffentlich zugänglicher Bereiche (CampusTech), **umfangreiche Verarbeitung besonderer Kategorien** wie Gesundheitsdaten (MediVernetz), **umfangreiche Standortdatenverarbeitung** mit Bewegungsprofilen (MobilPlus).
2. **§ 87 Abs. 1 Nr. 6 BetrVG.** Sie greift bereits, wenn die technische Einrichtung zur Überwachung von Verhalten oder Leistung **geeignet** ist – auf die Absicht kommt es nicht an. Lösung: Betriebsvereinbarung, die zulässige Auswertungen, Zugriffsberechtigte und Speicherfristen regelt.
3. **Governance:** Ausrichtung der IT an den Unternehmenszielen mit klaren Verantwortlichkeiten und Steuerungsstrukturen. **Compliance:** Einhaltung gesetzlicher, vertraglicher und interner Vorgaben, nachweisbar durch Richtlinien, Kontrollen und Audits.
4. Gefahrübergang · Fälligkeit der Vergütung · Beginn der Gewährleistungsfrist · Umkehr der Beweislast zulasten des Auftraggebers. Konsequenz: vollständige Tests und lückenlose Dokumentation **vor** der Abnahme, vorab vereinbarte Abnahmekriterien und ein Abnahmeprotokoll mit Restpunkteliste.
5. „Audits weisen die Wirksamkeit und Compliance der Maßnahmen nach, decken Abweichungen frühzeitig auf und sind Voraussetzung für Zertifizierungen sowie zur Erfüllung aufsichtsrechtlicher Anforderungen.“
6. **DSGVO Art. 9** (besondere Kategorien personenbezogener Daten – strengster Schutz, Zweckbindung, Erforderlichkeit, DSFA) und **KRITIS-/NIS-2-Pflichten** (Melde- und Mindestsicherheitspflichten als Betreiber kritischer Infrastruktur, § 8b BSIG bzw. NIS-2; konkretisiert durch den B3S Medizinische Versorgung).

</details>
