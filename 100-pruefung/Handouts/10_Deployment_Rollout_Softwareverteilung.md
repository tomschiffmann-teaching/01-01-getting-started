# 10 · Softwareverteilung, Deployment-Strategien & Roll-out

> **Vorkommen in den Klausuren:**
> LogiCenter 2b (6 P. drei Deployment-Strategien) · StreamHub 2b (6 P.) · Titanova 2. SA Aufg. 2a (6 P. zwei weitere Roll-out-Strategien) + 2b (**12 P. Ablaufplan sequenzieller Roll-out mit vier Phasen**)
> **Curriculumbezug:** 2.3.1–2.3.5 Softwareverteilung, Deployment, Containerisierung und Orchestrierung · 5.4.2 Unterstützung in der Roll-out-Phase

---

## 1. Zwei Begriffe, die nicht verwechselt werden dürfen

| | **Deployment-Strategie** | **Roll-out-Strategie** |
|---|--------------------------|------------------------|
| Frage | *Wie* bringe ich eine neue Software-Version auf die Server? | *In welcher Reihenfolge* führe ich sie bei den Nutzern/Standorten ein? |
| Beispiele | Blue-Green, Canary, Rolling Update, Imaging, IaC | Big Bang, Pilotierung, sequenziell/stufenweise, Wellen-Roll-out |
| Perspektive | technisch, Betrieb | organisatorisch, Anwender |

Die IHK fragt **beides** – in LogiCenter/StreamHub das Erste, in Titanova das Zweite.

---

## 2. Deployment-Strategien

```
BLUE-GREEN                       CANARY                       ROLLING
┌────────┐   ┌────────┐          ┌──────────────┐             ┌──┬──┬──┬──┐
│ BLUE   │   │ GREEN  │          │  95 % → v1   │             │v2│v1│v1│v1│
│  v1    │   │  v2    │          │   5 % → v2   │             ├──┼──┼──┼──┤
│ (live) │   │(bereit)│          └──────────────┘             │v2│v2│v1│v1│
└────────┘   └────────┘             ▼ Metriken ok?            ├──┼──┼──┼──┤
     └──── Umschalten ──►           ▼ ja → 25 % → 100 %       │v2│v2│v2│v2│
     ◄──── Rollback ────            ▼ nein → zurück           └──┴──┴──┴──┘
  sofortiger Rollback,           Risikofrüherkennung        keine Extra-Hardware,
  doppelte Ressourcen            an echten Nutzern          gemischte Versionen
```

| Strategie | Prinzip | Vorteil | Nachteil |
|-----------|---------|---------|----------|
| **Imaging / Golden Image** | Standardisierte Grundinstallation wird als Abbild verteilt | schnell und **reproduzierbar**, einheitliche Stände | Image muss gepflegt werden, keine Individualisierung |
| **Automatisierte Softwareverteilung** | Zentrale Bereitstellung über Repository/Paketmanager (z. B. WSUS, Intune, SCCM, Ansible) | einheitliche Stände, nachvollziehbar, skaliert | Infrastruktur und Paketierung nötig |
| **Infrastructure as Code (IaC)** | Infrastruktur wird als versionierter Code beschrieben (Terraform, Ansible) | reproduzierbar, versioniert, prüfbar, schneller Wiederaufbau | Know-how, Disziplin |
| **Blue-Green-Deployment** | Zwei identische Umgebungen; Umschaltung des Traffics auf die neue | **keine Downtime**, sofortiger Rollback durch Zurückschalten | doppelte Ressourcen, Datenbankmigrationen anspruchsvoll |
| **Rolling Update** | Schrittweise Aktualisierung Instanz für Instanz im laufenden Betrieb | keine Unterbrechung, keine Extra-Hardware | vorübergehend gemischte Versionen, Kompatibilität nötig |
| **Canary Release** | Auslieferung zunächst an einen kleinen Teil der Nutzer | **Risiken werden früh erkannt** und bleiben begrenzt | Monitoring und Metriken erforderlich, längere Ausrollzeit |
| **A/B-Deployment** | zwei Versionen parallel, Zuordnung nach Kriterium | Vergleich unter echten Bedingungen | Auswertung nötig |
| **Feature Toggle** | Code ist ausgeliefert, Funktion wird per Schalter aktiviert | Entkopplung von Deployment und Freigabe, sofortiges Abschalten | Toggle-Pflege, technische Schuld |

### Formulierungen für 2 Punkte je Strategie
- **Imaging / Golden Image** – Eine standardisierte Grundinstallation wird als Abbild verteilt; das ist schnell, reproduzierbar und stellt einheitliche Stände auf allen Endgeräten sicher.
- **Automatisierte Softwareverteilung** – Software wird zentral über ein Repository bzw. einen Paketmanager bereitgestellt und ausgerollt; das sorgt für einheitliche, nachvollziehbare Versionsstände ohne manuelle Installation.
- **Blue-Green- bzw. Rolling-Deployment** – Umschaltung auf eine parallel vorbereitete Umgebung bzw. schrittweise Aktualisierung der Instanzen; beides ermöglicht die Aktualisierung **ohne Betriebsunterbrechung** und einen schnellen Rollback.
- **Canary-Release** – Die neue Version wird zuerst an einen kleinen Teil der Nutzer bzw. Instanzen ausgeliefert, um Fehler früh und mit begrenztem Schaden zu erkennen.

---

## 3. Roll-out-Strategien (organisatorisch)

| Strategie | Prinzip | Vorteile | Nachteile |
|-----------|---------|----------|-----------|
| **Big Bang** | Neue Hard- und Software wird **für alle Nutzer gleichzeitig** eingeführt; keine schrittweise Implementierung | schnell und kostengünstig eingeführt, kein Parallelbetrieb, keine Schnittstellen zwischen Alt und Neu | **größere Fehleranfälligkeit**, erfordert mehr personelle und zeitliche Ressourcen zum Stichtag, kein Rückfall |
| **Pilotierung** | Ausrollen zunächst nur für einen **begrenzten, repräsentativen Personenkreis** (Pilotgruppe), der testet; nach Ablauf der Pilotphase Ausrollen für alle | Fehler werden früh und mit geringem Schaden erkannt, Rückmeldungen fließen ein, Key-User entstehen | längere Gesamtdauer, Pilotgruppe muss repräsentativ gewählt sein |
| **Sequenziell / stufenweise** | Ausrollen in aufeinanderfolgenden Wellen (nach Abteilung, Standort, Prozentanteil) | beherrschbares Risiko, Lerneffekte je Welle, Support skaliert mit | Parallelbetrieb zweier Stände, längere Projektlaufzeit |
| **Parallelbetrieb** | Alt- und Neusystem laufen eine Zeit lang gleichzeitig | maximale Sicherheit, Vergleich möglich | hoher Aufwand, doppelte Datenpflege |

> **Prüfungstipp:** Wird nach „zwei **weiteren** Strategien neben dem sequenziellen Roll-out“ gefragt, lauten die Antworten **Big Bang** und **Pilotierung** – beide mit Vor- **und** Nachteil (AFB II, 3 P. je Strategie).

---

## 4. Ablaufplan eines sequenziellen Roll-outs (12 P., Musterlösung)

```mermaid
flowchart LR
    P1["Phase 1<br/>Vorbereitung"] --> P2["Phase 2<br/>Iteration 1<br/>30-40 %"]
    P2 --> P3["Phase 3<br/>Iteration 2<br/>weitere 40-50 %"]
    P3 --> P4["Phase 4<br/>Abschluss &<br/>Stabilisierung"]
```

**Phase 1 – Vorbereitung**
- Analyse und Planung
- **Ist-Analyse** der bestehenden Infrastruktur
- Definition der **Soll-Architektur**
- Auswahl der Hardware und Software

**Phase 2 – Iteration 1**
- Roll-out auf **30–40 % der Arbeitsplätze**
- Parallel: Schulungen, Helpdesk, Online-Trainings, Q&A-Sessions
- **Monitoring**: Performance-Analyse, Sicherheits-Checks
- Anpassungen: Fehlerbehebung, Optimierung der Prozesse

**Phase 3 – Iteration 2**
- Roll-out auf **weitere 40–50 %**
- Integration zusätzlicher Software
- **Backup- und Recovery-Tests**

**Phase 4 – Abschluss und Stabilisierung**
- Vollständiger Roll-out der restlichen Arbeitsplätze
- Finale Tests
- **Sicherheits- und Compliance-Prüfung**
- Dokumentation: Endbericht, **Lessons Learned**

> 💡 **Punktemuster:** 4 Phasen × 3 Punkte. Jede Phase braucht **mindestens drei konkrete Arbeitsinhalte** – Phasennamen allein reichen nicht.

---

## 5. Change- und Release-Management (Rahmen)

| Element | Inhalt |
|---------|--------|
| **Change Request** | formaler Antrag mit Begründung, Risiko und Aufwand |
| **CAB / Freigabe** | Bewertung und Genehmigung; Notfall-Changes mit verkürztem Verfahren |
| **Wartungsfenster** | geplante Zeitfenster – im 24/7-Betrieb **zwingend abgestimmt** (Klinik: außerhalb OP-Zeiten; Logistik: schichtfrei) |
| **Rollback-Plan** | vorab definierter Rückfall; Voraussetzung für die Freigabe |
| **Test in Vorstufe** | Entwicklungs-, Test-, Abnahme-, Produktivumgebung (Staging) |
| **Dokumentation** | Änderungshistorie, CMDB-Aktualisierung |
| **Kommunikation** | Ankündigung an Nutzer und Fachbereiche vor der Änderung |

**CI/CD-Kette (moderne Ergänzung):** Commit → Build → automatisierte Tests → **Security-/Image-Scan** → Artefakt in Registry → automatisches Deployment in Staging → Freigabe → Produktion (Canary/Rolling).

---

## 6. Selbsttest

1. Erläutere drei Deployment-Strategien der automatischen Softwareverteilung.
2. Was unterscheidet Blue-Green von einem Rolling Update – und wann wählst du was?
3. Nenne zwei Roll-out-Strategien neben dem sequenziellen Roll-out, jeweils mit einem Vor- und einem Nachteil.
4. Entwirf die vier Phasen eines sequenziellen Roll-outs mit je drei Inhalten.
5. Warum ist ein Rollback-Plan Voraussetzung für die Freigabe eines Changes?

<details>
<summary>Lösungen</summary>

1. **Imaging/Golden Image** (standardisiertes Abbild, schnell und reproduzierbar) · **Automatisierte Softwareverteilung** (zentrales Repository/Paketmanager, einheitliche Stände) · **Blue-Green bzw. Rolling Deployment** (Umschaltung auf parallele Umgebung bzw. schrittweise Aktualisierung ohne Betriebsunterbrechung) · **Canary-Release** (zuerst kleiner Teil, frühe Risikoerkennung).
2. **Blue-Green** hält zwei vollständige Umgebungen vor und schaltet den gesamten Traffic um – Vorteil: sofortiger, vollständiger Rollback; Nachteil: doppelte Ressourcen. **Rolling** aktualisiert Instanz für Instanz innerhalb derselben Umgebung – Vorteil: keine zusätzliche Hardware; Nachteil: vorübergehend gemischte Versionen, die zueinander kompatibel sein müssen. Blue-Green bei kritischen Diensten mit hohem Rollback-Bedarf, Rolling bei vielen gleichartigen, zustandslosen Instanzen.
3. **Big Bang** – Vorteil: schnell und kostengünstig, kein Parallelbetrieb; Nachteil: hohe Fehleranfälligkeit und Ressourcenspitze zum Stichtag. **Pilotierung** – Vorteil: Fehler werden früh mit geringem Schaden erkannt und Key-User entstehen; Nachteil: längere Gesamtdauer, Pilotgruppe muss repräsentativ sein.
4. Siehe Abschnitt 4: Vorbereitung (Analyse/Planung, Ist-Analyse, Soll-Architektur, Hard-/Softwareauswahl) → Iteration 1 (30–40 %, Schulungen und Helpdesk, Monitoring, Anpassungen) → Iteration 2 (weitere 40–50 %, Integration zusätzlicher Software, Backup-/Recovery-Tests) → Abschluss und Stabilisierung (restliche Arbeitsplätze, finale Tests, Sicherheits- und Compliance-Prüfung, Dokumentation und Lessons Learned).
5. Weil ohne definierten Rückfall ein fehlgeschlagener Change zu einem ungeplanten Ausfall mit offener Dauer wird. Der Rollback-Plan legt vorab fest, **wie** und **innerhalb welcher Zeit** der Ausgangszustand wiederhergestellt wird, und macht damit das Risiko des Changes kalkulierbar – Voraussetzung für eine verantwortbare Freigabe.

</details>
