# 15 · Schulung, Roll-out-Unterstützung & Übergabe in den Betrieb

> **Vorkommen in den Klausuren:** Die **letzte Teilaufgabe** fast jeder Situationsaufgabe – meist AFB III mit 3, 6 oder 9 Punkten.
> PTN 5c · LogiCenter 5c · CampusTech 5b (6 P.) · MobilPlus 5b (6 P.) · MediVernetz 5c (6 P.) · StreamHub 5c (9 P.) · Titanova 2. SA Aufg. 4a (5 P. Schulungskonzept in fünf Schritten) · IHK Informationssicherheit Aufg. 4 (18 P. sechs fachliche Inhalte eines Schulungsplans)
> **Curriculumbezug:** 5.4.1–5.4.2 Kundenberatung, Unterstützung in der Roll-out-Phase · 5.6.1–5.6.4 Formen der Qualifikation, Vorbereitung und Begleitung von Schulungsmaßnahmen · 3.8.1 zielgruppenorientierte Übergabe

---

## 1. Das Schulungskonzept in fünf Schritten (5 P.)

```mermaid
flowchart LR
    A["1 · Ziele der<br/>Schulung definieren"] --> B["2 · Schulungsbedarf<br/>ermitteln"]
    B --> C["3 · Inhalte und<br/>Methoden festlegen"]
    C --> D["4 · Organisation und<br/>Durchführung"]
    D --> E["5 · Evaluation"]
    E -.->|Nachsteuerung| C
```

| Schritt | Inhalt |
|---------|--------|
| **1. Ziele definieren** | Was sollen die Teilnehmenden danach können? Messbare Lernziele je Zielgruppe. |
| **2. Schulungsbedarf ermitteln** | Soll-Ist-Abgleich der Kompetenzen; welche Rolle braucht welches Wissen? |
| **3. Inhalt und Methoden festlegen** | Fachinhalte, Didaktik (Präsenz, E-Learning, Übung am System), Umfang, Reihenfolge |
| **4. Organisation und Durchführung** | Termine, Räume/Systeme, Trainer, Unterlagen, Freistellung, Schichtberücksichtigung |
| **5. Evaluation** | Lernerfolgskontrolle, Feedback, Kennzahlen (z. B. Ticketaufkommen nach Go-Live), Nachschulung |

---

## 2. Zielgruppen – wer braucht welche Schulung?

| Zielgruppe | Inhalt | Format |
|------------|--------|--------|
| **Betriebs-/IT-Team** (SRE, Admins, Facility-Team) | Architektur, Betriebsdokumentation, Monitoring, Störungsbehebung, Wiederanlauf | Tiefenschulung, Hands-on, Übergabeworkshop |
| **Key-User / Multiplikatoren** | Fachfunktionen im Detail, Weitergabe an Kollegen, erster Ansprechpartner | Train-the-Trainer |
| **Endanwender** (Fahrpersonal, klinisches Personal, Lagerpersonal) | tägliche Bedienung, Kurzanleitungen, Verhalten bei Störungen | kurze, rollenspezifische Einweisung + Handreichung |
| **Leitstelle / Disposition** | Spezialfunktionen, Alarmbehandlung, Notbetrieb | Szenarienschulung, Notfallübung |
| **Management** | Kennzahlen, Verantwortlichkeiten, Compliance-Pflichten | Kurzbriefing |
| **Alle Mitarbeitenden** | **Security Awareness** | jährlich, verpflichtend, mit Übung |

> **Kernprinzip für AFB III:** *zielgruppenorientiert*. Eine Schulung „für alle gleich“ ist die falsche Antwort – Fahrpersonal braucht das Bordsystem, Leitstellenpersonal die neue Leitsoftware.

---

## 3. Sechs fachliche Inhalte eines Security-Awareness-Schulungsplans (18 P.)

| Themenblock | Inhalte |
|-------------|---------|
| **1. Grundlagen der Informationssicherheit** | Schutzziele Vertraulichkeit, Integrität, Verfügbarkeit · Standardbedrohungen (Malware, Phishing, Social Engineering) · Sensibilisierung für den **Faktor Mensch als Hauptrisiko** |
| **2. Passwort- und Authentifizierungsmanagement** | Anforderungen an sichere Passwörter, Passwortmanager · **Multi-Faktor-Authentifizierung** · Umgang mit Zugriffsrechten und Rollen |
| **3. Sicherer Umgang mit E-Mails und Internet** | Erkennen von Phishing- und Spam-Mails · Risiken unsicherer Webseiten und Downloads · **praktische Übung: Phishing-Simulation** |
| **4. Datenschutz und rechtliche Vorgaben** | DSGVO-Grundlagen und Unternehmensrichtlinien · Umgang mit personenbezogenen Daten · **Meldepflichten** bei Datenschutzvorfällen |
| **5. Sicherer Umgang mit IT-Systemen und mobilen Geräten** | Nutzung von Firmenhardware und BYOD-Regeln · Verschlüsselung, Updates und Patch-Management · Verhalten bei **Verlust oder Diebstahl** von Geräten |
| **6. Incident-Response-Management und Meldewege** | Erkennen und Melden von Sicherheitsvorfällen · interne Eskalationsprozesse und Ansprechpartner · erste Schritte bei Verdachtsfällen (z. B. **Rechner isolieren**) |

---

## 4. Roll-out-Unterstützung: die Instrumente

| Instrument | Beschreibung | Wirkung (Begründungsbaustein) |
|------------|--------------|-------------------------------|
| **Hypercare-Phase** | zeitlich befristete, verstärkte Betreuung direkt nach dem Go-Live (z. B. 2–4 Wochen) mit erhöhter Supportkapazität und kurzen Reaktionszeiten | fängt die Störungsspitze nach der Einführung ab, bevor sie zu Frust und Umgehungslösungen führt |
| **Floor-Walking** | Ansprechpersonen sind **vor Ort** in der Fläche und helfen direkt am Arbeitsplatz | senkt die Hemmschwelle, löst Kleinstprobleme sofort, entlastet den Service Desk |
| **Key-User-Betreuung** | geschulte Multiplikatoren in den Fachbereichen als erste Anlaufstelle | skaliert den Support, erhöht die Akzeptanz durch bekannte Gesichter |
| **Hotline / dedizierter Support-Kanal** | eigene Rufnummer/Ticket-Queue für den Roll-out | schnelle, priorisierte Bearbeitung, saubere Auswertung der Störungsschwerpunkte |
| **Handreichungen / Kurzanleitungen** | Einseiter, Quick Reference Cards, FAQ, Video-Snippets | senkt wiederkehrende Rückfragen |
| **Pilot-/Wellen-Roll-out** | schrittweise Einführung mit Lernschleife je Welle | Risiken werden früh erkannt und bleiben begrenzt |
| **Feedbackschleife** | strukturierte Rückmeldung nach jeder Welle, Auswertung des Ticketaufkommens | ermöglicht Nachsteuerung vor dem nächsten Schritt |
| **Notfallübung** | Simulation des Notbetriebs mit den Anwendern | erhöht die Handlungssicherheit im Ernstfall (besonders Klinik, Leitstelle) |

---

## 5. Übergabe in den Betrieb (Transition)

**Was zur Übergabe gehört:**
- **Betriebsdokumentation**: Architektur, Netzpläne, Konfigurationen, Runbooks, Wiederanlaufpläne, Notfallhandbuch
- **Ansprechpartner und Eskalationswege**, Supportzeiten, SLA
- **Zugänge und Berechtigungen** für das Betriebsteam, Passwortübergabe nach Vier-Augen-Prinzip
- **Wartungs- und Supportverträge**, Lizenznachweise
- **Übergabeprotokoll** mit Restpunkteliste
- **Einweisung/Schulung** des Betriebspersonals
- **Monitoring und Alarmierung** produktiv geschaltet und getestet

> **Merksatz:** *Ein Projekt endet nicht mit dem Go-Live, sondern mit der Betriebsfähigkeit.*

---

## 6. Fertige Prüfungsantworten (AFB III)

### Eine begründete Schulungs-/Übergabemaßnahme (3 P.)
> **Zielgruppenorientierte Schulung + strukturierte Übergabe** – Das Betriebspersonal wird anhand der Betriebsdokumentation und einer Einweisung befähigt, ergänzt um eine **Hypercare-Phase** nach dem Go-Live. **Begründung:** Das sichert den stabilen Betrieb der neuen Infrastruktur und die Akzeptanz bei den Anwendern, weil Störungen in der kritischen Anfangsphase sofort aufgefangen werden.

### Zwei begründete Roll-out-Maßnahmen (6 P.)
1. **Schulung des Facility-/Betriebsteams an der neuen Leitplattform, ergänzt um die Betriebsdokumentation.** **Begründung:** Befähigt das Team zum sicheren Betrieb der integrierten Anlagen und verhindert, dass Fehlbedienung im Regelbetrieb zu Störungen sicherheitsrelevanter Gewerke führt.
2. **Key-User-Betreuung bzw. Floor-Walking mit Hypercare in der Einführungsphase.** **Begründung:** Senkt die Zahl der Störungsmeldungen und erhöht die Akzeptanz der neuen Lösung, da Fragen unmittelbar am Arbeitsplatz beantwortet werden.

### Zwei rollenspezifische Maßnahmen (MobilPlus, 6 P.)
1. **Rollenspezifische Schulung mit Handreichungen** – Leitstellenpersonal an der neuen Software, Fahrpersonal am Bordsystem. **Begründung:** sichert die korrekte und sichere Bedienung; unterschiedliche Rollen benötigen unterschiedliche Tiefe, eine Einheitsschulung würde beide Gruppen verfehlen.
2. **Begleiteter Pilot-/Wellen-Roll-out mit Hypercare und Hotline** – schrittweise Einführung, beginnend mit einem Betriebshof. **Begründung:** Risiken werden früh und mit begrenztem Schaden erkannt, die Erkenntnisse fließen in die nächste Welle ein, und die Akzeptanz steigt.

### Drei Maßnahmen für Betrieb und Nutzer (StreamHub, 9 P.)
1. **Gestufter bzw. Canary-Roll-out mit Hypercare.** **Begründung:** Risiken werden früh erkannt und bleiben auf einen kleinen Nutzerkreis begrenzt; ein Rollback ist jederzeit möglich.
2. **Schulung des Betriebsteams an der neuen Plattform.** **Begründung:** sichert den stabilen Betrieb der Container- und Orchestrierungsumgebung, die im Vergleich zur bisherigen On-Premise-Landschaft neues Know-how erfordert.
3. **Anwender-/Redaktionsschulung mit Dokumentation.** **Begründung:** befähigt die Nutzenden zur produktiven Arbeit mit den neuen Werkzeugen und erhöht die Akzeptanz der Umstellung.

### Klinikspezifisch (MediVernetz, 6 P.)
1. **Zielgruppenspezifische Schulung + Betriebsdokumentation** für das klinische Personal. **Begründung:** befähigt zur sicheren Nutzung der neuen Systeme unmittelbar am Patienten.
2. **Key-User-Betreuung/Hypercare + Notfallübung.** **Begründung:** senkt Störungen in der Einführungsphase und erhöht die Sicherheit im Ernstfall, weil das analoge Notverfahren praktisch geübt wurde.

---

## 7. Selbsttest

1. Nenne die fünf Schritte zur Entwicklung eines Schulungskonzepts.
2. Was ist Hypercare, und warum ist es ein AFB-III-taugliches Argument?
3. Nenne sechs fachliche Inhalte eines Security-Awareness-Schulungsplans.
4. Warum ist „eine Schulung für alle“ die schwächere Antwort?
5. Was gehört zur Übergabe eines Systems in den Betrieb?

<details>
<summary>Lösungen</summary>

1. Ziele der Schulung definieren → Schulungsbedarf ermitteln → Inhalt und Methoden festlegen → Organisation und Durchführung → Evaluation.
2. Eine zeitlich befristete Phase verstärkter Betreuung unmittelbar nach dem Go-Live mit erhöhter Supportkapazität und kurzen Reaktionszeiten. Sie ist AFB-III-tauglich, weil sich eine klare Wirkung begründen lässt: Die Störungsspitze direkt nach der Einführung wird abgefangen, bevor sie zu Produktivitätsverlust, Umgehungslösungen und sinkender Akzeptanz führt.
3. Grundlagen der Informationssicherheit · Passwort- und Authentifizierungsmanagement · sicherer Umgang mit E-Mails und Internet (inkl. Phishing-Simulation) · Datenschutz und rechtliche Vorgaben · sicherer Umgang mit IT-Systemen und mobilen Geräten · Incident-Response-Management und Meldewege.
4. Weil die Rollen unterschiedliche Aufgaben und Vorkenntnisse haben: Das Betriebsteam braucht Architektur, Monitoring und Störungsbehebung, das Fahr- oder Pflegepersonal nur die tägliche Bedienung. Eine Einheitsschulung überfordert die eine und langweilt die andere Gruppe – der geforderte **Fallbezug** und damit der Begründungspunkt fehlt.
5. Betriebsdokumentation (Architektur, Netzpläne, Konfigurationen, Runbooks, Wiederanlaufpläne) · Ansprechpartner, Eskalationswege und SLA · Zugänge und Berechtigungen für das Betriebsteam · Wartungs-/Supportverträge und Lizenznachweise · Übergabeprotokoll mit Restpunkteliste · Einweisung und Schulung des Betriebspersonals · produktiv geschaltetes und getestetes Monitoring.

</details>
