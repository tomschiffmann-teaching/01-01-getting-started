# 08 · IT-Sicherheit, ISMS, Schutzbedarf & Risikomanagement

> **Vorkommen in den Klausuren:**
> PTN 3a–3d (23 P.) · LogiCenter 3b/3d · CampusTech 3a/3c (**12 P. Bewertung**) · MobilPlus 3a–3c (23 P.) · MediVernetz 1c/4a/4b · StreamHub 4a–4c (25 P.) · Titanova 1. SA Aufg. 2a (Risikomanagementprozess) + 4a/4b (Schwachstellen & Gegenmaßnahmen) · IHK Informationssicherheit Aufg. 3 (Schutzbedarf nach BSI 200-2), 2. SA Aufg. 3/4 (Zutrittskonzept, ISMS-Dokument)
> **Curriculumbezug:** 3.1.1–3.1.3 Risiken ermitteln und bewerten · 3.2.1 ISMS · 3.4.1–3.4.2 beweissichere Dokumentation, Präventionsmaßnahmen · 4.1.1–4.1.2 rechtliche und TOM-Anforderungen

---

## 1. Die Schutzziele – Grundlage jeder Sicherheitsantwort

```
        ┌──────────────────────────────────────────────────┐
        │              C · I · A                            │
        ├───────────────┬───────────────┬──────────────────┤
        │Vertraulichkeit│  Integrität   │  Verfügbarkeit    │
        │(Confidentiality)  (Integrity) │  (Availability)   │
        ├───────────────┼───────────────┼──────────────────┤
        │ nur Befugte   │ Daten sind    │ System ist        │
        │ sehen Daten   │ unverändert   │ nutzbar, wenn     │
        │               │ und echt      │ es gebraucht wird │
        ├───────────────┼───────────────┼──────────────────┤
        │ Verschlüsse-  │ Hashes,       │ Redundanz, USV,   │
        │ lung, RBAC,   │ Signaturen,   │ Backup, Cluster,  │
        │ MFA, Need-to- │ Versionierung,│ Monitoring        │
        │ know          │ Prüfsummen    │                   │
        └───────────────┴───────────────┴──────────────────┘
   Ergänzend: Authentizität · Verbindlichkeit/Nichtabstreitbarkeit · Zurechenbarkeit
```

**Wichtig für die Argumentation:** In der **IT** dominiert Vertraulichkeit, in der **OT** dominiert **Verfügbarkeit**. Genau diese Umkehrung ist ein starkes AFB-III-Argument bei OT/IT-Konvergenz.

---

## 2. Schutzbedarfsfeststellung nach BSI 200-2

**Drei Schutzbedarfskategorien:**

| Kategorie | Definition | Beispiel |
|-----------|------------|----------|
| **normal** | Schadensauswirkungen sind **begrenzt und überschaubar** | interne Testdaten, Positionsdaten (Integrität) |
| **hoch** | Schadensauswirkungen können **beträchtlich** sein | Zahlungsdaten, Verfügbarkeit der Routenplanung |
| **sehr hoch** | Schadensauswirkungen können **existenziell bedrohlich / katastrophal** sein | Admin-Login-Daten, Gesundheitsdaten, KRITIS-Prozesse |

**Vererbungsprinzipien (BSI):**
- **Maximumprinzip:** Der Schutzbedarf eines Systems ergibt sich aus dem **höchsten** Schutzbedarf der darauf verarbeiteten Daten.
- **Kumulationseffekt:** Viele Einzelschäden „normal“ können in Summe „hoch“ ergeben.
- **Verteilungseffekt:** Bei Verteilung auf mehrere Systeme kann der Schutzbedarf des Einzelsystems sinken.

### Musterlösung: Schutzbedarf begründen (IHK-Aufgabe, 18 P.)
Je Datenart × je Schutzziel: **1 Punkt Einstufung + 1 Punkt Begründung.**

| Datenart | Schutzziel | Bedarf | Begründung |
|----------|-----------|--------|------------|
| **Positionsdaten** der Fahrzeuge | Integrität | normal | Manipulation führt zu fehlerhaften oder fehlenden Routen; personenbezogene Daten sind nicht unmittelbar betroffen |
| | Vertraulichkeit | normal | Grundsätzlich sollte nur die Disposition und der Fahrer die Position kennen |
| | Verfügbarkeit | **hoch** | Bei Ausfall werden Routen fehlerhaft oder gar nicht geplant – der Kernprozess steht |
| **Zahlungsdaten** der Kunden | Integrität | **sehr hoch** | Verfälschte Zahlungsdaten führen zu falschen Abbuchungen und Haftungsfolgen |
| | Vertraulichkeit | **hoch** | Missbrauch von Bankdaten, Identitätsdiebstahl, DSGVO-Verstöße, Reputationsschäden |
| | Verfügbarkeit | **hoch** | Grundlage für kostenpflichtige Services und die anschließende Abrechnung |
| **Login-Daten** der Administratoren | Integrität | **sehr hoch** | Wer sie kennt, erhält Zugang zum System und damit zu allen personenbezogenen Kundendaten |
| | Vertraulichkeit | **sehr hoch** | Kompromittierte Admin-Zugänge heben sämtliche weiteren Schutzmaßnahmen auf |
| | Verfügbarkeit | **hoch** | Ohne verfügbare Anmeldung (inkl. MFA) ist die Anwendung nicht nutzbar |

> **Antwortmuster:** *„[Bedarf] – [Was passiert bei Verletzung dieses Schutzziels] – [Folge für Betrieb, Personen oder Recht].“*

---

## 3. Der Risikomanagementprozess (Titanova 2a, 10 P.)

```mermaid
flowchart LR
    A["1 · Gefährdungs-<br/>identifikation"] --> B["2 · Risikobewertung<br/>(Analyse)"]
    B --> C["3 · Risiko-<br/>beurteilung"]
    C --> D["4 · Risikosteuerung /<br/>-minderung"]
    D --> E["5 · Wirksamkeits-<br/>kontrolle"]
    E -.->|kontinuierlich| A
```

1. **Gefährdungsidentifikation** – Ermittlung aller potenziellen Gefährdungen, die im betrachteten System oder Prozess auftreten können. Ziel ist es, Risiken systematisch zu erkennen.
2. **Risikobewertung (Analyse)** – Einschätzung von **Eintrittswahrscheinlichkeit** und **möglicher Schadenshöhe**; das Risiko wird quantitativ oder qualitativ bewertet.
3. **Risikobeurteilung** – Vergleich der ermittelten Risiken mit **akzeptablen Grenzwerten oder Normen**; Entscheidung, ob Maßnahmen erforderlich sind.
4. **Risikosteuerung / Risikominderung** – Festlegung und Umsetzung von Schutzmaßnahmen zur Reduzierung des Risikos auf ein akzeptables Niveau.
5. **Wirksamkeitskontrolle** – Überprüfung, ob die getroffenen Maßnahmen die gewünschte Risikominderung erreicht haben; gegebenenfalls Anpassung der Strategie.

### Die vier Strategien der Risikosteuerung
| Strategie | Bedeutung | Beispiel |
|-----------|-----------|----------|
| **Vermeiden** | Risikoquelle entfällt | Fernwartungszugang wird abgeschaltet |
| **Vermindern / Reduzieren** | Wahrscheinlichkeit oder Schaden senken | Segmentierung, Patch-Management, MFA |
| **Übertragen / Transferieren** | auf Dritte verlagern | Cyberversicherung, SLA mit Vertragsstrafe, Dienstleister |
| **Akzeptieren** | bewusst tragen | Restrisiko wird dokumentiert und freigegeben |

**Risikomatrix (für Skizzen):**
```
Schadenshöhe
   hoch  │  mittel  │  hoch   │  sehr hoch │
  mittel │  gering  │  mittel │   hoch     │
  gering │  gering  │  gering │   mittel   │
         └──────────┴─────────┴────────────┘
            gering    mittel     hoch     Eintrittswahrscheinlichkeit
```

---

## 4. Das ISMS (Informationssicherheits-Managementsystem)

**Definition:** Ein ISMS ist das **Managementsystem**, mit dem eine Organisation Informationssicherheit plant, umsetzt, überprüft und verbessert – nach **ISO/IEC 27001** oder **BSI IT-Grundschutz (BSI-Standards 200-1 bis 200-4)**.

### Die vier Standardbestandteile (AFB II, „Erläutern Sie drei Bestandteile eines ISMS“)
1. **Sicherheitsleitlinie und Verantwortlichkeiten** – Ziele, Rollen (z. B. CISO/Informationssicherheitsbeauftragter) und verbindliche Regeln als Rahmen des ISMS; Rückhalt durch die Leitung.
2. **Schutzbedarfsfeststellung und Risikoanalyse** – Bewertung von Vertraulichkeit, Integrität und Verfügbarkeit der Systeme als Grundlage aller Maßnahmen.
3. **Technische und organisatorische Maßnahmen (TOM)** – Zugriffskontrolle, Verschlüsselung, Segmentierung, Härtung sowie Prozesse, Richtlinien und Schulungen.
4. **Kontinuierliche Verbesserung (PDCA)** – regelmäßige Überprüfung, Audits, Kennzahlen und Anpassung der Maßnahmen.

```mermaid
flowchart LR
    P[Plan<br/>Ziele, Schutzbedarf,<br/>Risikoanalyse] --> D[Do<br/>Maßnahmen umsetzen,<br/>schulen]
    D --> C[Check<br/>Audits, Kennzahlen,<br/>Wirksamkeitsprüfung]
    C --> A[Act<br/>Korrektur- und<br/>Verbesserungsmaßnahmen]
    A --> P
```

### Die BSI-Standards
| Standard | Inhalt |
|----------|--------|
| **BSI 200-1** | Managementsysteme für Informationssicherheit (ISMS) – Rahmen |
| **BSI 200-2** | **IT-Grundschutz-Methodik** – Strukturanalyse, **Schutzbedarfsfeststellung**, Modellierung, Basis-/Standard-/Kernabsicherung |
| **BSI 200-3** | Risikoanalyse auf Basis des IT-Grundschutzes |
| **BSI 200-4** | **Business Continuity Management** |
| **B3S** | branchenspezifische Sicherheitsstandards für KRITIS (z. B. B3S Medizinische Versorgung) |

### Inhalte eines ISMS-Dokuments (IHK, 18 P.)
1. **Ziele und Geltungsbereich** – Schutzbedarf definieren, Abgrenzung (welche Räume/Systeme gehören dazu)
2. **Risikobewertung** – Bedrohungsanalyse (unbefugter Zutritt, Social Engineering, Diebstahl, Sabotage), Bewertung nach Wahrscheinlichkeit und Schadenshöhe, Ableitung der Schutzziele
3. **Regelungen / Rollen- und Rechtekonzept** – Need-to-know, Prozesse für Beantragung, Genehmigung und **Entzug** von Rechten
4. **Technische Maßnahmen** – mehrstufige Authentifizierung, Vereinzelungsanlagen, Videoüberwachung, Protokollierung
5. **Dokumentation und Nachweisführung** – Richtlinien und Arbeitsanweisungen, Protokolle und Reports für Audits (BSI, ISO 27001), Wirksamkeitsnachweis
6. **Kontrolle und Verbesserung** – interne Audits, (physische) Penetrationstests, Auswertung von Protokollen, **PDCA**

---

## 5. Sicherheitsrisiken – die Kataloge

### Durch OT/IT-Vernetzung (AFB I)
- veraltete, nicht patchbare Maschinen-/Gerätesteuerungen
- fehlende Netzsegmentierung zwischen OT und IT (**laterale Ausbreitung**)
- unverschlüsselte oder veraltete Kommunikationsprotokolle
- Fernwartungszugänge mit **Standardpasswörtern**
- USB-/Wechselmedien an Anlagen; physischer Zugriff auf ungeschützte Feldgeräte
- Malware / **Ransomware**
- unzureichende Zugriffskontrolle und Rechtevergabe
- **DoS** gegen die zentrale Leittechnik

### Bei mobiler/Fahrzeug-Anbindung (MobilPlus)
- Angriff über die **Mobilfunkschnittstelle** des Fahrzeugs
- unverschlüsselte Übertragung von Standort- und Fahrgastdaten
- **kompromittierter Bordrechner als Einfallstor ins Backend**
- unsichere **Over-the-Air-Updates (OTA)**
- unbefugter Fernzugriff auf die Ladeinfrastruktur
- DoS gegen die Leitstelle; Verlust/Diebstahl mobiler Endgeräte mit Zugangsdaten

### Bei containerbasierten Plattformen (StreamHub)
- unsichere oder **veraltete Container-Images**
- fehlende **Netzwerk-Policies** / Segmentierung zwischen Containern
- **exponierte APIs und Management-Interfaces**
- im **Klartext hinterlegte Zugangsdaten (Secrets)**
- Schwachstellen in eingebundenen Abhängigkeiten (Supply Chain)
- **DDoS** gegen öffentlich erreichbare Dienste

---

## 6. Sicherheitsmaßnahmen – der Baukasten

| Ebene | Maßnahme | Wirkung (Begründungsbaustein) |
|-------|----------|-------------------------------|
| **Netz** | Segmentierung / **Mikrosegmentierung**, dedizierte OT-Zone | verhindert **laterale Ausbreitung** eines kompromittierten Geräts; moderater Aufwand, sehr hohe Wirkung |
| **Netz** | Firewall mit Default Deny, IDS/IPS, **Anomalie-Monitoring** | erkennt Angriffe früh; **kompensiert** fehlende Absicherbarkeit von Altgeräten – erfordert aber Auswertung und Pflege |
| **Netz** | **DDoS-Schutz und WAF** | schützt öffentlich erreichbare Dienste vor Überlastung und Anwendungsangriffen |
| **Zugang** | **RBAC / Need-to-know**, Rechteentzug bei Rollenwechsel | begrenzt den Schaden kompromittierter Konten |
| **Zugang** | **MFA**, besonders für privilegierte Konten | ein gestohlenes Passwort allein genügt nicht mehr |
| **Zugang** | **Jumphost / kontrollierter Fernwartungszugang mit MFA und Protokollierung** | schließt das häufigste Einfallstor „Hersteller-Fernwartung mit Standardpasswort“; Zugriff wird zeitlich begrenzt und nachvollziehbar |
| **Daten** | **Verschlüsselung** in Übertragung (TLS/VPN) und Speicherung (AES) | schützt Vertraulichkeit und Integrität auch bei Mitschnitt oder Diebstahl |
| **Daten** | **Pseudonymisierung, Zweckbindung, Datenminimierung** | reduziert den Personenbezug und damit das Risiko und die Rechtsfolgen |
| **Daten** | **Backup 3-2-1 + immutable/offline** | letzte Verteidigungslinie gegen Ransomware |
| **System** | **Patch- und Update-Management**, Härtung | schließt bekannte Schwachstellen; im 24/7-Betrieb sind **geplante Wartungsfenster** erforderlich, ist aber unverzichtbar |
| **System** | **Signierte OTA-Updates mit Zertifikaten** | verhindert das Einspielen manipulierter Software auf Bordrechner/Geräte |
| **Container** | **Image-Scanning und Signierung**, eigene Registry | verhindert das Ausrollen von Schadcode und verwundbaren Abhängigkeiten |
| **Container** | **Zentrales Secrets-Management** (Vault) | entfernt Zugangsdaten aus Code und Images und reduziert das Kompromittierungsrisiko |
| **Protokoll** | **Logging, Monitoring, SIEM** mit synchronisierter Zeit | Nachvollziehbarkeit, Angriffserkennung, beweissichere Dokumentation |
| **Organisation** | **Awareness-Schulungen, Meldeprozess, Richtlinien** | adressiert den Faktor Mensch als Hauptrisiko |
| **Physisch** | Zutrittskontrolle, Vereinzelung, Videoüberwachung | verhindert physischen Zugriff auf Feldgeräte und Serverräume |

---

## 7. Das Zutrittskonzept (physische Sicherheit, 18 P.)

| Baustein | Maßnahmen |
|----------|-----------|
| **Physische Zutrittskontrollen** | mehrstufige Zugangssysteme (Kartenleser + PIN + Biometrie), **Vereinzelungsanlagen** (Schleusen, Drehkreuze) gegen **Piggybacking/Tailgating**, Zutritt nur für autorisierte Rollen |
| **Organisatorische Regelungen** | Zutrittsrechte nach **Need-to-know**, Besucherregelung (Anmeldung, Identitätsprüfung, **Begleitpflicht**), regelmäßige Überprüfung und Aktualisierung der Zutrittslisten |
| **Überwachung und Protokollierung** | Videoüberwachung der Zugangsbereiche, **elektronische Protokollierung (Audit-Trails)**, Alarmierung bei unautorisierten Zutrittsversuchen |
| **Sicherheitszonen und Segmentierung** | gestufte Zonen (Vorraum → Technikbereich → Serverraum), strikte Trennung öffentlicher und hochsensibler Bereiche, physische Barrieren (Brandschutztüren, Sicherheitsglas, verstärkte Wände) |
| **Notfall- und Sonderzugänge** | definierte Prozesse für Feuerwehr, Wartung und externe Dienstleister; Notfallpläne bei Strom-/Brandfall (**mechanische Schlüsselkästen mit Dokumentation**), regelmäßige Tests |
| **Awareness und Schulung** | Sensibilisierung (keine Besucher ohne Anmeldung mitnehmen), Verhalten bei verdächtigen Beobachtungen, klare Verantwortlichkeiten |

---

## 8. Schwachstellen & Gegenmaßnahmen begründen (Titanova 4b, 12 P.)

**Muster: Schwachstelle → Maßnahme (konkret) → Begründung mit Normbezug.**

| Schwachstelle | Gegenmaßnahme | Begründung |
|---------------|---------------|------------|
| Firewalls nicht auf aktuellem Stand | Sofortiges Einspielen von Firmware- und Sicherheits-Updates; **definierter Update-Prozess** (erst prüfen, dann ausrollen) mit Monitoring | Veraltete Firewalls sind anfällig für Angriffe; **ISO/IEC 27001** fordert im Rahmen des Risikomanagements regelmäßige Updates als präventive Maßnahme |
| Updates werden generell nicht konsequent eingespielt | **Zentrales Patch-Management-System** für Server, Endgeräte und Sicherheitskomponenten mit automatischer Verteilung und Überwachung | Patch-Management minimiert Sicherheitslücken und ist zentraler Bestandteil der ISO/IEC-27001-Anforderungen zur Schwachstellenbehandlung |
| Mangelnde Sensibilisierung der Mitarbeitenden | Regelmäßige Unterweisungen (Bedeutung von Updates, Erkennen und Melden von Vorfällen, sichere Nutzung); **Compliance-Richtlinie zur Meldung** mit klaren Sanktionen | ISO/IEC 27001 betont die Förderung des Sicherheitsbewusstseins; der Mensch ist Hauptangriffsvektor |
| Sicherheitsvorfälle werden verschwiegen | **Incident-Response-Plan** mit klaren Abläufen für Meldung, Bearbeitung und Eskalation; **Meldesystem** (Ticketsystem, auch anonym); regelmäßige Penetrationstests und Audits | Eine effektive Vorfallbewältigung ist zentrale Anforderung der ISO/IEC 27001; sie erhöht die Reaktionsfähigkeit und mindert Schäden. Eine Meldekultur ohne Schuldzuweisung ist Voraussetzung |
| Mängel beim externen Serviceprovider | **Sicherheitsaudit des Dienstleisters**, Prüfung der vertraglich vereinbarten Standards; bei negativem Ergebnis Neuverhandlung oder Anbieterwechsel | Externe mit Zugang zu sensiblen Systemen müssen vertraglich auf IT-Sicherheits- und Datenschutzstandards verpflichtet werden – ISO/IEC 27001 behandelt dies unter **Lieferantenbeziehungen** |
| Kein kontinuierliches Monitoring | **Network Analytics und IDS/IPS** zur frühzeitigen Erkennung verdächtiger Aktivitäten | Erkennung in Echtzeit als zusätzliche Schutzschicht; ISO/IEC 27001 fordert kontinuierliche Überwachung und Protokollierung |

> 💡 **Hinweis aus der Original-Musterlösung:** Auch der Bezug auf **andere Regelwerke, Standards oder Best Practices** zählt als Begründung – die Nennung der DIN ISO ist **nicht zwingend erforderlich**. Ein Normbezug wirkt aber professionell.

---

## 9. Datensicherheit: technische und organisatorische Maßnahmen (TOM)

| **Technisch** | **Organisatorisch** |
|---------------|---------------------|
| Sichere Passwörter und **MFA** | **Vier-Augen-Prinzip** bei kritischen Änderungen |
| **Patch-Management** und regelmäßige Updates | **Zugriffsmanagement**: klare Rollen- und Rechtevergabe |
| **Verschlüsselung** bei Übertragung und Speicherung (TLS, AES) | **Datenschutz-Folgenabschätzung (DSFA)** nach DSGVO vor Einführung |
| **Firewall und Endpoint-Schutz** | Richtlinien, Arbeitsanweisungen, Awareness-Schulungen |
| **Logging, Monitoring, SIEM** | **Meldeprozesse** und Eskalationswege |
| **Backup** und Restore-Test | **Löschkonzept** und Aufbewahrungsfristen |
| **Pseudonymisierung/Anonymisierung** | Verfahrensverzeichnis, **AVV** mit Dienstleistern |
| Netzsegmentierung, **Image-Scanning**, Secrets-Management | Regelmäßige **Audits** und Wirksamkeitsprüfungen |

---

## 10. Selbsttest

1. Nenne die drei Schutzziele und je zwei Maßnahmen, die sie sichern.
2. Stufe „Login-Daten der Administratoren“ nach BSI 200-2 für alle drei Schutzziele ein – mit Begründung.
3. Beschreibe die fünf Schritte des Risikomanagementprozesses.
4. Nenne vier Bestandteile eines ISMS.
5. Bewerte zwei Sicherheitsmaßnahmen für vernetzte Medizingeräte (je 3 Punkte).
6. Nenne fünf Sicherheitsrisiken einer containerbasierten Plattform.

<details>
<summary>Lösungen</summary>

1. **Vertraulichkeit** (Verschlüsselung, RBAC/MFA) · **Integrität** (Hashes/Signaturen, Versionierung und Change-Kontrolle) · **Verfügbarkeit** (Redundanz/Cluster, Backup und USV).
2. **Integrität sehr hoch** – wer sie kennt bzw. verändert, erhält Zugang zu allen Systemen und personenbezogenen Daten. **Vertraulichkeit sehr hoch** – kompromittierte Admin-Zugänge heben alle übrigen Schutzmaßnahmen auf. **Verfügbarkeit hoch** – ohne funktionierende Anmeldung inkl. MFA ist die Anwendung nicht nutzbar.
3. Gefährdungsidentifikation → Risikobewertung (Eintrittswahrscheinlichkeit × Schadenshöhe) → Risikobeurteilung (Vergleich mit akzeptablen Grenzwerten) → Risikosteuerung/-minderung (Maßnahmen umsetzen) → Wirksamkeitskontrolle (Prüfen und ggf. anpassen).
4. Sicherheitsleitlinie und Verantwortlichkeiten · Schutzbedarfsfeststellung und Risikoanalyse · technische und organisatorische Maßnahmen · kontinuierliche Verbesserung (PDCA). *(Ergänzend: Geltungsbereich, Dokumentation und Nachweisführung, Audits.)*
5. **Mikrosegmentierung / dediziertes Medical-IoT-VLAN** – Bewertung: sehr wirksam bei moderatem Aufwand; besonders wichtig, weil viele Geräte herstellerseitig nicht patchbar sind und die Schwachstelle am Gerät nicht geschlossen werden kann – die Isolation verhindert die laterale Ausbreitung auf das KIS. **Netzbasierte Anomalieerkennung (IDS)** – Bewertung: wirkt kompensatorisch dort, wo Geräte selbst nicht abgesichert werden können, erkennt auffälliges Verhalten frühzeitig; erfordert allerdings Auswertung und Pflege. *(Alternative: kontrollierter Fernwartungszugang über Jumphost mit MFA.)*
6. Unsichere/veraltete Container-Images · fehlende Netzwerk-Policies zwischen Containern · exponierte APIs und Management-Interfaces · im Klartext hinterlegte Secrets · Schwachstellen in eingebundenen Abhängigkeiten · DDoS.

</details>
