# 09 · Incident Response & Behandlung von Sicherheitsvorfällen

> **Vorkommen in den Klausuren:**
> PTN 2c (6 P. Fehleranalyse/IR) + 3c (6 P. Umgang mit Sicherheitsvorfall) · LogiCenter 3c (6 P.) · Titanova 1. SA Aufg. 3a (**10 P. fünf Schritte der Incident-Response-Strategie**) + 3b (10 P. Wiederanlaufplan)
> **Curriculumbezug:** 3.3.1–3.3.4 Sicherheitsvorfälle erkennen, protokollieren, Sofortmaßnahmen · 3.4.1 beweissichere Dokumentation · 2.5.2 Incident Response

---

## 1. Der Incident-Response-Zyklus (5 Phasen)

Dies ist die **Musterlösung der echten IHK-Klausur 2026** und deckt sich mit NIST SP 800-61.

```mermaid
flowchart LR
    P1["1 · Vorbereitung<br/>Preparation"] --> P2["2 · Erkennung & Analyse<br/>Detection & Analysis"]
    P2 --> P3["3 · Eindämmung<br/>Containment"]
    P3 --> P4["4 · Wiederherstellung<br/>Eradication & Recovery"]
    P4 --> P5["5 · Nachbereitung<br/>Post-Incident"]
    P5 -.->|Lessons Learned<br/>fließen zurück| P1
```

| # | Phase | Was konkret geschieht |
|---|-------|-----------------------|
| **1** | **Vorbereitung** | Rollen, Verantwortlichkeiten und **Eskalationswege** festlegen; Notfallhandbuch, Kontaktlisten, Werkzeuge und Forensik-Kapazitäten bereitstellen; Mitarbeitende schulen |
| **2** | **Erkennung und Analyse** | Frühzeitig erkennen, dass etwas passiert (Monitoring, IDS, **SIEM**, Meldungen von Mitarbeitenden); Vorfall **klassifizieren** nach Schweregrad und Auswirkung |
| **3** | **Eindämmung** | Schaden begrenzen und **Ausbreitung stoppen**: betroffene Systeme isolieren, Zugänge sperren, Konten zurücksetzen |
| **4** | **Wiederherstellung** | Bedrohung entfernen (Eradication), Schwachstelle schließen, Systeme aus validierten Sicherungen wiederherstellen, Normalbetrieb wieder aufnehmen |
| **5** | **Nachbereitung** | **Incident-Report** erstellen, **Lessons Learned** dokumentieren, Maßnahmen ableiten, Notfallplan und Schulungen anpassen |

---

## 2. Die Kurzform: drei Schritte (AFB II, 6 Punkte)

Wenn nur **drei Schritte** gefragt sind, verdichte auf:

1. **Erkennung und Bewertung** – Monitoring bzw. SIEM erkennt Auffälligkeiten; der Vorfall wird eingestuft (Schweregrad, betroffene Systeme, Auswirkung auf den Geschäftsprozess) und priorisiert.
2. **Sofortmaßnahmen zur Eindämmung** – Betroffene Systeme werden isoliert (Netztrennung), Zugänge gesperrt und die Ausbreitung gestoppt. **Wichtig: nicht neu starten und nichts löschen** – flüchtige Spuren gehen sonst verloren.
3. **Beweissichere Dokumentation und Meldung** – Forensische Sicherung, lückenlose Protokollierung und Eskalation gemäß den festgelegten Meldewegen; anschließend Behebung, Wiederanlauf und Prävention.

> ⚠️ **Der Punkt, den viele vergessen:** *„betroffene Systeme isolieren, **nicht neu starten**“*. Diese Formulierung steht wörtlich in den Lösungshinweisen – ein Neustart löscht Arbeitsspeicherinhalte und damit Beweise.

---

## 3. Beweissichere Dokumentation (Forensik-Grundsätze)

| Grundsatz | Bedeutung |
|-----------|-----------|
| **Flüchtige Daten zuerst** | RAM-Abbild und Netzverbindungen vor dem Ausschalten sichern (Order of Volatility) |
| **Nur Kopien untersuchen** | forensisches Image (bitgenau) erstellen, Original unangetastet lassen |
| **Integrität nachweisen** | **Hashwerte** über Images bilden und dokumentieren |
| **Chain of Custody** | lückenlose Kette: wer hatte wann Zugriff auf welches Beweismittel |
| **Zeitsynchronisation** | ohne NTP sind Logs verschiedener Systeme nicht korrelierbar |
| **Vier-Augen-Prinzip** | Maßnahmen von zwei Personen bestätigen und protokollieren |
| **Aufbewahrung** | Protokolle revisionssicher und manipulationsgeschützt ablegen |

**Warum beweissicher?** Für Strafverfolgung, Versicherungsansprüche, Nachweis gegenüber Aufsichtsbehörden (DSGVO Art. 33, BSIG/NIS-2) und im Streitfall gegenüber Dienstleistern.

---

## 4. Meldepflichten – die Fristen

| Rahmen | Wer meldet | An wen | Frist |
|--------|-----------|--------|-------|
| **DSGVO Art. 33** | Verantwortlicher | Datenschutz-Aufsichtsbehörde | **binnen 72 Stunden** nach Bekanntwerden |
| **DSGVO Art. 34** | Verantwortlicher | betroffene Personen | „unverzüglich“, wenn hohes Risiko für deren Rechte und Freiheiten |
| **NIS-2 / BSIG** | Betreiber wesentlicher/wichtiger Einrichtungen, KRITIS | BSI | **Frühwarnung binnen 24 h**, Meldung binnen 72 h, Abschlussbericht binnen 1 Monat |
| **Auftragsverarbeiter** | AV | Verantwortlicher | unverzüglich (vertraglich im AVV geregelt) |

> **Prüfungssatz:** *„Die Meldepflichten sind Bestandteil der Alarmierungs- und Eskalationskette; sie müssen im Notfallhandbuch mit Ansprechpartnern und Fristen hinterlegt sein, damit sie im Ernstfall eingehalten werden.“*

---

## 5. Incident vs. Problem vs. Krise

| Begriff | Definition | Ziel |
|---------|------------|------|
| **Incident** (Störung) | Ereignis, das den vereinbarten Betrieb beeinträchtigt | **schnelle Wiederherstellung** des Dienstes |
| **Problem** | zugrunde liegende Ursache eines oder mehrerer Incidents | **dauerhafte Beseitigung** der Ursache |
| **Security Incident** | Ereignis mit Verletzung von Vertraulichkeit, Integrität oder Verfügbarkeit | Eindämmung, Beweissicherung, Meldung |
| **Notfall / Krise** | Ausfall, der die Geschäftsfortführung gefährdet und die Linienorganisation überfordert | **BCM aktivieren**, Krisenstab, Notbetrieb |

**Eskalationsstufen:** Service Desk (1st Level) → Fachteam (2nd Level) → Hersteller/Spezialist (3rd Level) → **Krisenstab**. Zusätzlich **hierarchische Eskalation** (Management-Information) neben der **funktionalen Eskalation**.

---

## 6. Warum Vorfälle verschwiegen werden – und was hilft

Die IHK-Klausur nennt das ausdrücklich als Schwachstelle: *„Sicherheitsvorfälle werden verschwiegen und offenkundige Mängel weder verfolgt noch abgestellt.“*

| Ursache | Gegenmaßnahme |
|---------|---------------|
| Angst vor Sanktionen | **Meldekultur ohne Schuldzuweisung** („no blame“), klare Kommunikation der Leitung |
| Unklarer Meldeweg | **Meldesystem** (Ticketsystem), auch **anonyme** Meldung möglich; ein einziger, bekannter Kanal |
| Vorfall nicht als solcher erkannt | **Awareness-Schulungen** mit konkreten Beispielen (Phishing-Simulation) |
| Keine Konsequenz nach Meldung | **Incident-Response-Plan** mit definierter Bearbeitung, Rückmeldung an den Melder |
| Keine Kontrolle | **Compliance-Richtlinie** mit klaren Pflichten und regelmäßige **Audits/Penetrationstests** |

---

## 7. Fertige Prüfungsantworten

### „Beschreiben Sie fünf Schritte Ihrer Incident-Response-Strategie“ (10 P.)
1. **Vorbereitung** – Rollen, Verantwortlichkeiten und Eskalationswege festlegen; Notfallhandbuch, Kontaktlisten und Werkzeuge bereitstellen.
2. **Erkennung und Analyse** – Frühzeitig erkennen, dass etwas passiert (Monitoring, IDS/SIEM), und den Vorfall nach Schweregrad und Auswirkung klassifizieren.
3. **Eindämmung** – Schaden begrenzen und die Ausbreitung stoppen, indem betroffene Systeme isoliert und Zugänge gesperrt werden.
4. **Wiederherstellung** – Bedrohung entfernen, Schwachstelle schließen und den Normalbetrieb aus validierten Sicherungen wiederherstellen.
5. **Nachbereitung** – Incident-Report erstellen sowie Lessons Learned dokumentieren und daraus Verbesserungsmaßnahmen ableiten.

### „Erläutern Sie drei Schritte beim Umgang mit einem erkannten Sicherheitsvorfall“ (6 P.)
1. **Erkennung und Bewertung** – Monitoring/SIEM erkennt die Auffälligkeit; der Vorfall wird nach Schweregrad und betroffenen Systemen eingestuft.
2. **Sofortmaßnahmen zur Eindämmung** – Betroffene Systeme werden vom Netz isoliert und **nicht neu gestartet**, um die Ausbreitung zu stoppen und flüchtige Spuren zu erhalten.
3. **Beweissichere Dokumentation und Meldung** – Forensische Sicherung mit Hashwerten, lückenlose Protokollierung und Eskalation gemäß Meldewegen; danach Behebung und Prävention.

---

## 8. Selbsttest

1. Nenne die fünf Phasen des Incident-Response-Zyklus.
2. Warum darf ein kompromittiertes System nicht sofort neu gestartet werden?
3. Welche Meldefrist gilt nach DSGVO Art. 33, und welche nach NIS-2?
4. Was unterscheidet Incident-Management von Problem-Management?
5. Nenne drei Maßnahmen, die verhindern, dass Sicherheitsvorfälle verschwiegen werden.

<details>
<summary>Lösungen</summary>

1. Vorbereitung → Erkennung und Analyse → Eindämmung → Wiederherstellung (Bedrohung entfernen, Normalbetrieb) → Nachbereitung (Report, Lessons Learned).
2. Ein Neustart löscht flüchtige Daten im Arbeitsspeicher (laufende Prozesse, Netzverbindungen, Schlüssel im RAM) und damit potenzielle Beweismittel; zudem kann er Persistenzmechanismen des Angreifers auslösen. Richtig ist: **isolieren, sichern, dann analysieren**.
3. DSGVO Art. 33: **72 Stunden** an die Aufsichtsbehörde. NIS-2/BSIG: **Frühwarnung binnen 24 Stunden**, Meldung binnen 72 Stunden, Abschlussbericht binnen eines Monats.
4. **Incident-Management** stellt den Dienst so schnell wie möglich wieder her (Symptombehebung, ggf. Workaround). **Problem-Management** ermittelt und beseitigt die zugrunde liegende Ursache dauerhaft, damit sich der Vorfall nicht wiederholt.
5. Meldekultur ohne Schuldzuweisung mit klarer Rückendeckung der Leitung · einfaches, bekanntes **Meldesystem** (Ticketsystem, auch anonym) · **Awareness-Schulungen** mit konkreten Beispielen · verbindliche **Compliance-Richtlinie** zur Meldung mit definierten Abläufen · regelmäßige Audits und Penetrationstests, die verschwiegene Mängel ohnehin aufdecken.

</details>
