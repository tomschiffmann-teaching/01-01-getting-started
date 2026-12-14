# 07 · Business Continuity, Notfallkonzept & Wiederanlauf

> **Vorkommen in den Klausuren:**
> PTN 2d (6 P. Wiederherstellungsstrategie) · LogiCenter 2d (6 P. BCM) · CampusTech 2b (**12 P.** Wiederherstellungs- und Notbetriebskonzept) · MobilPlus 2b (**12 P.** BCM Lademanagement) · MediVernetz 3c (**12 P.**) · StreamHub 3b (9 P.) · Titanova 1. SA Aufg. 3b (**10 P.** 5-stufiger Wiederanlaufplan) · IHK Informationssicherheit 2. SA Aufg. 1 (21 P. Notfallplan nach BSI-Grundschutz)
> **Curriculumbezug:** 2.5.1–2.5.3 Wiederanlaufplan, Incident Response, Business Continuity Management

---

## 1. Die Grundbegriffe – RTO, RPO, MTA

```
                    Störung
                       │
   ◄──── RPO ─────────►│◄──────────── RTO ────────────►
   letztes            Zeit-           Wiederherstellung        Normalbetrieb
   Backup             punkt 0         abgeschlossen
     │                  │                    │                      │
─────┼──────────────────┼────────────────────┼──────────────────────┼──►
     │                  │                    │                      │
  Datenverlust,     Ausfall tritt     Dienst wieder          vollständige
  den man akzeptiert    ein            verfügbar             Rückkehr
```

| Kennzahl | Bedeutung | Frage | Beispiel |
|----------|-----------|-------|----------|
| **RPO** (Recovery Point Objective) | maximal tolerierbarer **Datenverlust** | „Wie viel Arbeit dürfen wir verlieren?“ | RPO = 15 min → Replikation oder 15-Minuten-Snapshots |
| **RTO** (Recovery Time Objective) | maximal tolerierbare **Ausfalldauer** | „Wie lange darf es dauern?“ | RTO = 4 h → vorbereitete Ersatzumgebung nötig |
| **MTA / MTPD** | maximal tolerierbare Ausfallzeit des **Geschäftsprozesses** | „Ab wann wird es existenzbedrohend?“ | Klinik-Notaufnahme: Minuten |
| **WRT** | Zeit für Datenvalidierung und Freigabe nach dem Restore | | oft unterschätzt |

> **Prüfungssatz:** *RTO und RPO werden aus der Business Impact Analyse abgeleitet und steuern die gesamte Wiederherstellungsstrategie – sie bestimmen, ob ein tägliches Bandbackup genügt oder eine synchrone Replikation nötig ist.*

---

## 2. Backup-Strategie

### Die 3-2-1-Regel (heute: 3-2-1-1-0)
```
3  Kopien der Daten (1 Produktivstand + 2 Sicherungen)
2  verschiedene Medien / Technologien
1  Kopie außer Haus (offsite / andere Cloud-Region)
1  Kopie offline oder immutable (air-gapped, WORM)   ← gegen Ransomware
0  Fehler im Wiederherstellungstest                  ← nachgewiesene Restorefähigkeit
```

### Backup-Arten
| Art | Prinzip | Restore | Speicherbedarf |
|-----|---------|---------|----------------|
| **Voll** | alle Daten | schnell, eine Quelle | hoch |
| **Differenziell** | Änderungen seit letztem Voll-Backup | Voll + letztes Diff | mittel, wachsend |
| **Inkrementell** | Änderungen seit letztem Backup | Voll + **alle** Inkremente (Kettenrisiko) | gering |
| **Snapshot** | Zeitpunktstand auf demselben System | sehr schnell | gering – **kein Backup!** |
| **Replikation** | laufende Spiegelung | sofort (Failover) | doppelt – **kein Backup!** |

> ⚠️ **Snapshot und Replikation sind keine Backups**: Ein Löschbefehl oder eine Verschlüsselung wird sofort mitrepliziert. Nur eine **zeitversetzte, getrennte, unveränderbare** Kopie schützt.

**Immutable / Offline-Backup ist die zentrale Ransomware-Antwort.** Formulierung: *„Wiederherstellung aus einem Offline- bzw. Immutable-Backup gemäß RTO/RPO – Begründung: schützt vor Datenverlust auch dann, wenn der Angreifer administrative Rechte erlangt und die Online-Sicherungen löscht.“*

---

## 3. Das Notfallkonzept nach BSI-Grundschutz (BSI 200-4)

**Sieben Inhalte eines Notfallplans (IHK-Klausur, 21 P.):**

| Baustein | Inhalte |
|----------|---------|
| **1. Notfallvorsorgekonzept** | Analyse möglicher Gefahren und Risiken (Cyberangriffe, Stromausfälle, Naturereignisse); präventive Maßnahmen zur Risikominimierung; Definition der Schutzziele (Vertraulichkeit, Integrität, Verfügbarkeit) |
| **2. Notfallhandbuch** | zentrale Sammlung aller Dokumente für die Krisenreaktion; klare Handlungsanweisungen je Szenario; Verfügbarkeit **auch offline** und Aktualität sicherstellen |
| **3. Geschäftsfortführungspläne** | Schritte zur Wiederaufnahme kritischer Geschäftsprozesse; Ersatzarbeitsplätze; **Priorisierung nach Kritikalität** |
| **4. Wiederanlaufpläne** | detaillierte Maßnahmen zur Wiederherstellung der Ressourcen (Systeme, Netze, Datenbanken); **zeitliche Reihenfolge und Verantwortlichkeiten** klar definiert |
| **5. Alarmierungs- und Kommunikationswege** | interne Eskalation und Ansprechpartner; **Meldepflichten gegenüber Behörden** (BSI, Aufsichtsbehörde); Kommunikation mit Medien und Öffentlichkeit |
| **6. Dokumentation und Nachbereitung** | lückenlose Dokumentation aller Maßnahmen und Entscheidungen; **Post-Mortem-Analyse / Lessons Learned**; regelmäßige Aktualisierung |
| **7. Übungen und Schulungen** | regelmäßige Tests der Notfallabläufe (Simulationen, Notfallübungen); Schulung der Mitarbeitenden für ihre Rolle im Notfall |

> **Merksatz:** *Ein Notfallplan, der nie geübt wurde, ist ein Dokument – kein Plan.*

---

## 4. Die vier BCM-Bausteine für 12-Punkte-Aufgaben

Wenn „Entwickeln Sie ein Wiederherstellungs- und Notbetriebskonzept und begründen Sie vier Maßnahmen“ (4 × 3 P.) gefragt ist, liefere **immer diese vier Kategorien** – sie decken technisch, organisatorisch und kommunikativ ab:

| # | Maßnahme | Begründungsmuster |
|---|----------|-------------------|
| **1** | **Priorisierter Wiederanlaufplan** | „Die kritischsten Systeme (z. B. Zutritt und Laborklima / Intensiv und Notaufnahme / Ein- und Auslagerung) werden zuerst wiederhergestellt. **Begründung:** minimiert die Gefährdung von Personen bzw. den Stillstand des Kernprozesses und richtet knappe Ressourcen auf den größten Schadenshebel.“ |
| **2** | **Rückfall auf autarke bzw. manuelle Notverfahren** | „Feldgeräte laufen mit lokalen Grundfunktionen weiter; ergänzend definierte manuelle Prozesse (mechanischer Schlüssel, Papier-/Notprozess, manuelle Kommissionierung, lokales Notladen). **Begründung:** hält den Betrieb ohne Zentrale aufrecht und verhindert den Totalstillstand.“ |
| **3** | **Wiederherstellung aus Backup gemäß RTO/RPO** (bei Cyberrisiko: **Offline-/Immutable-Backup**) | „Definierte Recovery-Ziele steuern die Wiederherstellung. **Begründung:** begrenzt Datenverlust und Ausfallzeit messbar und schützt auch bei Ransomware die Wiederherstellbarkeit.“ |
| **4** | **Alarmierungs-/Eskalationskette + Notfallhandbuch + Kommunikation** | „Festgelegte Meldewege, Verantwortlichkeiten und Kommunikation an Betroffene. **Begründung:** sichert koordiniertes Handeln im Ernstfall statt improvisierter Einzelaktionen und erfüllt Meldepflichten.“ |
| *(Alternative 5)* | **Redundante Auslegung / Failover auf zweites System oder RZ** | „Ein zweites System bzw. eine zweite Cloud-Region übernimmt. **Begründung:** vermeidet den Totalausfall des Kernprozesses; die Umschaltung ist getestet und dokumentiert.“ |
| *(Alternative 6)* | **Ressourcenreserve** (Ersatzfahrzeuge, Ersatzhardware, Umlaufreserve) | „Vorhalten von Reserven überbrückt die Zeit bis zur vollständigen Wiederherstellung.“ |

### Fallbezogene Ausprägungen
| Fall | Notbetrieb konkret |
|------|--------------------|
| **CampusTech** (Gebäude) | Zutritt per **mechanischem Schlüssel**, lokale Autonomie der HLK-Regler, priorisiert Zutritt + Laborklima |
| **MobilPlus** (Lademanagement) | **manuelles/lokales Notladen** an der Säule ohne Zentrale, **Priorisierungs-Ladeplan** für kritische Umläufe, redundante Steuerung, **Umlauf-/Ersatzfahrzeugreserve** |
| **MediVernetz** (Klinik) | **analoge Notverfahren** (Papierdokumentation), priorisiert Intensiv/Notaufnahme, **immutable Backups**, Notfallhandbuch + Eskalationskette |
| **LogiCenter** | **manuelle Kommissionierung**, Failover-Cluster der Lagersteuerung, Wiederanlaufplan |
| **StreamHub** | **Failover in zweite Cloud-Region**, Traffic-Umleitung + Autoscaling, getestete Runbooks |
| **PTN** | Restore gemäß RTO/RPO, priorisierte Wiederanlaufreihenfolge (Steuerung, Auftragsdaten), **Restore-Test** |

---

## 5. Der 5-stufige Wiederanlaufplan (Titanova, 10 P.)

Diese Struktur ist die Musterlösung der echten IHK-Klausur – sie funktioniert für jeden Wiederanlauf nach einem Security Incident.

```mermaid
flowchart TD
    S1["1 · Sofortmaßnahmen und Schadensanalyse"] --> S2["2 · Wiederherstellung der Infrastruktur"]
    S2 --> S3["3 · Datenvalidierung und Integritätsprüfung"]
    S3 --> S4["4 · Funktionstests und Freigabe"]
    S4 --> S5["5 · Kommunikation und Dokumentation"]
```

**1. Sofortmaßnahmen und Schadensanalyse**
- Incident Response aktivieren: relevante Teams informieren, Vorfall klassifizieren
- Schadensumfang ermitteln: betroffene Systeme, Daten und Dienste identifizieren
- **Isolierung**: kompromittierte Systeme vom Netz trennen, um weitere Schäden zu verhindern

**2. Wiederherstellung der Infrastruktur**
- **Priorisierung kritischer Systeme**: Reihenfolge festlegen (z. B. Datenbankserver **vor** Applikationsserver, Verzeichnisdienst und Netz zuerst)
- Hardware- und Netzwerkprüfung: Integrität der physischen Komponenten sicherstellen
- **Validierte** System-Images und Backups einspielen

**3. Datenvalidierung und Integritätsprüfung**
- **Prüfsummen und Hash-Werte**: sicherstellen, dass wiederhergestellte Daten unverändert sind
- **Testmigration**: vor dem Produktivstart eine Testumgebung nutzen, um Fehler auszuschließen

**4. Funktionstests und Freigabe**
- Applikations- und **Schnittstellentests**: prüfen, ob alle Dienste wie vorgesehen laufen
- **Benutzerakzeptanztests**: Endanwender einbeziehen
- **Freigabe durch das Incident-Response-Team**: dokumentierte Zustimmung vor dem Go-Live

**5. Kommunikation und Dokumentation**
- **Statusberichte an Stakeholder**: transparente Information über Fortschritt und Risiken
- **Lessons Learned**: Analyse des Vorfalls, Ableitung von Verbesserungsmaßnahmen
- **Kontinuierliche Verbesserung**: Anpassung des Notfallplans und Schulung der Mitarbeitenden

> ⚠️ **Wichtige Reihenfolgeregel:** Erst **bereinigen und validieren**, dann wieder ans Netz. Wer ein infiziertes Backup zurückspielt, startet den Vorfall neu.

---

## 6. Wiederherstellungsstrategie – die zwei Standardmaßnahmen (6 P.)

1. **Wiederherstellung aus Replikation/Backup gemäß RTO/RPO** – Definierte Recovery-Ziele steuern die Wiederherstellung und legen fest, welches Verfahren zulässig ist. **Begründung:** minimiert Datenverlust und Ausfallzeit auf ein vorab mit dem Fachbereich vereinbartes Maß.
2. **Priorisierte Wiederanlaufreihenfolge + Restore-Test** – Kritische Systeme (Steuerung, Auftragsdaten) werden zuerst wiederhergestellt; regelmäßige Tests sichern, dass die Wiederherstellung tatsächlich funktioniert. **Begründung:** Ein ungetestetes Backup ist kein Backup – erst der Restore-Test belegt die Erreichbarkeit der RTO.

---

## 7. Notfallübungen – die Stufen

| Übungsform | Aufwand | Erkenntnis |
|------------|---------|------------|
| **Plan-Review / Walkthrough** | gering | Vollständigkeit und Aktualität des Plans |
| **Tabletop-Übung** (Planspiel am Tisch) | mittel | Rollen, Entscheidungswege, Kommunikation |
| **Funktionstest einzelner Komponenten** (Restore-Test, Failover-Test) | mittel | technische Machbarkeit, tatsächliche RTO |
| **Vollübung / Ernstfallsimulation** | hoch | Zusammenspiel aller Beteiligten unter Zeitdruck |

---

## 8. Selbsttest

1. Erkläre RTO und RPO an einem Beispiel und leite je eine technische Maßnahme ab.
2. Warum ist Replikation kein Backup?
3. Nenne die vier BCM-Maßnahmen-Kategorien für eine 12-Punkte-Aufgabe.
4. Beschreibe die fünf Stufen eines Wiederanlaufplans nach einem Security Incident.
5. Ein Klinikum verliert durch Ransomware das KIS. Nenne drei Maßnahmen des Notbetriebs mit Begründung.

<details>
<summary>Lösungen</summary>

1. **RPO = 15 Minuten** bedeutet, es dürfen maximal 15 Minuten Daten verloren gehen → **Maßnahme:** asynchrone Replikation oder 15-Minuten-Snapshots statt eines Tagesbackups. **RTO = 4 Stunden** bedeutet, der Dienst muss nach spätestens 4 Stunden wieder laufen → **Maßnahme:** vorbereitete Ersatzumgebung mit vorgehaltener Hardware bzw. Failover-Cluster und getestete Runbooks.
2. Weil jede Änderung – auch ein Löschbefehl oder eine Ransomware-Verschlüsselung – sofort auf die Zweitkopie übertragen wird. Replikation schützt gegen **Hardware- und Standortausfall**, nicht gegen **logische Fehler**. Dafür braucht es eine zeitversetzte, getrennte und idealerweise unveränderbare (immutable/offline) Sicherung.
3. Priorisierter Wiederanlaufplan · Rückfall auf autarke bzw. manuelle Notverfahren · Wiederherstellung aus (Offline-/Immutable-)Backup gemäß RTO/RPO · Alarmierungs- und Eskalationskette mit Notfallhandbuch und Kommunikation. (Alternativ: Failover auf ein zweites System/RZ, Ressourcenreserve.)
4. Sofortmaßnahmen und Schadensanalyse (isolieren, klassifizieren) → Wiederherstellung der Infrastruktur (priorisiert, validierte Images) → Datenvalidierung und Integritätsprüfung (Hashes, Testmigration) → Funktionstests und Freigabe (Schnittstellen-, Akzeptanztests, dokumentierte Freigabe) → Kommunikation und Dokumentation (Statusberichte, Lessons Learned, Plananpassung).
5. **Analoge Notverfahren** (Papierdokumentation nach Notfallhandbuch) – hält die Patientenversorgung ohne IT aufrecht. **Priorisierter Wiederanlauf** von Intensiv und Notaufnahme – minimiert die Gefährdung von Patienten. **Restore aus Offline-/Immutable-Backup** – die einzige verlässliche Wiederherstellungsquelle, wenn der Angreifer Online-Sicherungen kompromittiert hat. Ergänzend: Alarmierungs-/Eskalationskette und **Meldung nach § 8b BSIG / NIS-2** als KRITIS-Betreiber.

</details>
