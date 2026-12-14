# 05 · Virtualisierung, Container, Orchestrierung & Speicherlösungen

> **Vorkommen in den Klausuren:**
> PTN 1c (6 P. Vorteile Virtualisierung/Container) · LogiCenter 1d (12 P. Bewertung Virtualisierungs-/Speicherlösung) und 2c (6 P. Container im Betrieb) · MediVernetz 2a (6 P.) · StreamHub 1b (10 P. Konsolidierung) und 2c (6 P.)
> **Curriculumbezug:** 1.3.1 Containerstrukturen · 1.3.4–1.3.5 Virtualisierung und Speicherlösungen · 1.7.1 Virtualisierungslösungen · 2.3.5 Containerisierung und Orchestrierung

---

## 1. Die Virtualisierungsebenen

```
┌───────────────────────────────────────────────────────────────────┐
│  BARE METAL          │  VIRTUELLE MASCHINEN  │  CONTAINER          │
├──────────────────────┼───────────────────────┼─────────────────────┤
│  ┌────────────────┐  │  ┌────┐ ┌────┐ ┌────┐ │ ┌───┐ ┌───┐ ┌───┐   │
│  │   Anwendung    │  │  │App │ │App │ │App │ │ │App│ │App│ │App│   │
│  ├────────────────┤  │  ├────┤ ├────┤ ├────┤ │ ├───┤ ├───┤ ├───┤   │
│  │  Betriebssystem│  │  │Gast│ │Gast│ │Gast│ │ │Bib│ │Bib│ │Bib│   │
│  ├────────────────┤  │  │ OS │ │ OS │ │ OS │ │ └───┘ └───┘ └───┘   │
│  │    Hardware    │  │  └────┴─┴────┴─┴────┘ │ ┌─────────────────┐ │
│  └────────────────┘  │  ┌──────────────────┐ │ │ Container-Engine│ │
│                      │  │    Hypervisor    │ │ ├─────────────────┤ │
│                      │  ├──────────────────┤ │ │  Host-OS-Kernel │ │
│                      │  │     Hardware     │ │ ├─────────────────┤ │
│                      │  └──────────────────┘ │ │    Hardware     │ │
│                      │                       │ └─────────────────┘ │
├──────────────────────┼───────────────────────┼─────────────────────┤
│ max. Performance     │ volle Isolation,      │ minimaler Overhead, │
│ keine Flexibilität   │ eigenes Gast-OS       │ Sekunden-Start,     │
│                      │ Start in Minuten      │ Kernel geteilt      │
└──────────────────────┴───────────────────────┴─────────────────────┘
```

| | **Virtuelle Maschine** | **Container** |
|---|------------------------|---------------|
| Isolation | vollständig (eigenes Gast-OS) | Prozessisolation, **gemeinsamer Kernel** |
| Overhead | hoch (GB RAM, GB Image) | gering (MB) |
| Startzeit | Minuten | Sekunden |
| Portabilität | Image an Hypervisor gebunden | **läuft überall gleich** (Dev/Test/Prod) |
| Betriebssystemvielfalt | verschiedene OS möglich | nur passend zum Host-Kernel |
| Typischer Einsatz | Altanwendungen, Windows-Server, Datenbanken, OT-nahe Systeme | zustandslose Dienste, Microservices, CI/CD |
| Sicherheitsgrenze | stark | **schwächer – Kernel-Escape möglich** |

**Hypervisor-Typen:** **Typ 1 (Bare Metal)** – läuft direkt auf der Hardware (ESXi, Hyper-V, Proxmox/KVM, XCP-ng) → Rechenzentrumsstandard. **Typ 2 (Hosted)** – läuft als Anwendung auf einem Betriebssystem (VirtualBox, VMware Workstation) → Test und Entwicklung.

---

## 2. Die vier Standardvorteile (jede „Erläutern Sie drei Vorteile“-Frage)

1. **Bessere Ressourcenauslastung / Konsolidierung** – Mehrere Systeme laufen auf weniger physischer Hardware. Das senkt Hardware-, Strom- und Klimatisierungskosten und vereinfacht die Homogenisierung einer heterogen gewachsenen Landschaft.
2. **Schnelle, portable Bereitstellung** – Container (Docker) kapseln die Anwendung samt Abhängigkeiten; sie lassen sich standardisiert und **reproduzierbar** in Test und Produktion ausrollen – identische Umgebung, keine „läuft nur bei mir“-Fehler.
3. **Isolation und einfache Wiederherstellung** – Snapshots und Images ermöglichen schnelles Zurücksetzen nach fehlerhaften Änderungen; Fehler bleiben auf eine VM/einen Container isoliert. Das erhöht direkt die Ausfallsicherheit.
4. **Skalierbarkeit** – Lasten lassen sich flexibel und bedarfsgerecht abbilden; zusätzliche Instanzen entstehen in Sekunden statt über einen Beschaffungsprozess.

*Weitere Vorteile für die Reserve:* Hardwareunabhängigkeit und einfachere Migration · Live-Migration im laufenden Betrieb (vMotion) · Test-/Entwicklungsumgebungen als Klon der Produktion · zentrale Verwaltung · besseres Lifecycle-Management veralteter Betriebssysteme in gekapselten VMs.

### Und die Risiken? (für AFB-III-Bewertungen)
| Risiko | Gegenmaßnahme |
|--------|---------------|
| **Konsolidierungsrisiko / SPOF**: ein Host-Ausfall trifft viele VMs | Cluster mit HA/Failover, mindestens n+1 Hosts, Anti-Affinity-Regeln |
| Ressourcenkonkurrenz („Noisy Neighbour“) | Reservierungen, Limits, Monitoring |
| Lizenzkosten je Kern/Sockel steigen | Lizenzmodell vorab prüfen (siehe Handout 13) |
| Container: gemeinsamer Kernel = schwächere Isolation | Netzwerk-Policies, Rootless-Container, gehärtete Images |
| Unsichere/veraltete Images | Image-Scanning, Signierung, eigene Registry |
| Komplexität der Orchestrierung | Know-how-Aufbau, Schulung, IaC und GitOps |

---

## 3. Container & Orchestrierung im laufenden Betrieb

**Die vier Standard-Aspekte (jede „Erläutern Sie drei Aspekte der Containerisierung/Orchestrierung“-Frage):**

1. **Container (Docker)** – portable, isolierte Anwendungen samt Abhängigkeiten; identisches Verhalten über alle Umgebungen hinweg.
2. **Orchestrierung (Kubernetes)** – automatische **Skalierung**, **Lastverteilung** und **Self-Healing**: fällt ein Container aus, startet der Scheduler ihn neu bzw. auf einem anderen Knoten.
3. **Rolling Updates** – Aktualisierung im laufenden Betrieb, Instanz für Instanz, **ohne Unterbrechung** der Lager-/Streaming-/Steuerungsprozesse.
4. **Zentrale Registry und Konfiguration** – versionierte, signierte Images und einheitliche Konfiguration (ConfigMaps/Secrets) sichern Nachvollziehbarkeit und reproduzierbare Rollbacks.

### Kubernetes-Vokabular für Erläuterungssätze
| Begriff | Bedeutung in einem Satz |
|---------|--------------------------|
| **Pod** | kleinste Einheit: ein oder mehrere Container, die sich Netzwerk und Speicher teilen |
| **Deployment** | beschreibt den Soll-Zustand (Anzahl Replikate, Image-Version); der Controller stellt ihn her |
| **Service** | stabile Adresse und Lastverteilung vor mehreren Pods |
| **Ingress** | Einstiegspunkt von außen inkl. TLS-Terminierung |
| **Namespace** | logische Mandanten-/Umgebungstrennung |
| **Network Policy** | Firewall zwischen Pods – **die Container-Segmentierung** |
| **Liveness/Readiness Probe** | Gesundheitschecks; Grundlage von Self-Healing und Rolling Updates |
| **HPA (Horizontal Pod Autoscaler)** | skaliert Replikate anhand von CPU/Metriken – Lastspitzen bei Live-Events |
| **Secret / Secrets-Management** | Zugangsdaten außerhalb von Code und Image (besser: Vault) |

```mermaid
flowchart TD
    R[(Registry<br/>signierte Images)] --> D[Deployment<br/>Soll: 5 Replikate v2.1]
    D --> P1[Pod 1] & P2[Pod 2] & P3[Pod 3]
    S[Service / Ingress] --> P1 & P2 & P3
    M["HPA + Probes"] -->|"skaliert und heilt"| D
    P2 -.->|Ausfall| X[wird automatisch<br/>neu gestartet]
```

---

## 4. Speicherlösungen

| Technologie | Prinzip | Zugriff | Typischer Einsatz |
|-------------|---------|---------|-------------------|
| **DAS** (Direct Attached) | Platten direkt am Server | blockbasiert, lokal | Einzelserver, kein Sharing |
| **NAS** (Network Attached) | Dateiserver im LAN | **dateibasiert** (SMB/NFS) | Dateiablagen, Home-Verzeichnisse, DMS-Dokumente |
| **SAN** (Storage Area Network) | dediziertes Speichernetz (FC/iSCSI) | **blockbasiert** | Virtualisierungscluster, Datenbanken, hohe IOPS |
| **Object Storage** (S3) | Objekte mit Metadaten über HTTP-API | objektbasiert | Backup, Archiv, Streaming-Inhalte, Cloud |
| **HCI** (Hyperconverged) | Compute + Storage in denselben Knoten, softwaredefiniert | block/dateibasiert | konsolidierte Cluster mittlerer Größe |

### RAID-Level (Kurzreferenz)
| Level | Prinzip | Ausfalltoleranz | Bemerkung |
|-------|---------|-----------------|-----------|
| RAID 0 | Striping | **keine** | nur Performance – nie für Produktivdaten |
| RAID 1 | Spiegelung | 1 Platte | 50 % Nettokapazität |
| RAID 5 | Striping + 1 Paritätsblock | 1 Platte | lange, riskante Rebuild-Zeiten bei großen Platten |
| RAID 6 | Striping + 2 Paritätsblöcke | 2 Platten | Standard bei großen Kapazitäten |
| RAID 10 | Spiegelung + Striping | je Spiegel 1 | beste Performance/Sicherheit, teuer |

> ⚠️ **Prüfungssatz, der immer sitzt:** *„RAID ist kein Backup.“* RAID schützt gegen **Plattenausfall**, nicht gegen Löschen, Verschlüsselung durch Ransomware oder Standortverlust.

### Weitere Speicherbegriffe
- **Replikation** (synchron/asynchron) zwischen zwei Standorten → Georedundanz.
- **Snapshot** – konsistenter Zeitpunktstand, schnelles Rollback; **kein** Ersatz für Backup (liegt auf demselben System).
- **Thin Provisioning** – Kapazität wird erst bei Nutzung belegt; Überbuchung überwachen.
- **Tiering** – heiße Daten auf NVMe/SSD, kalte auf HDD/Objektspeicher/Tape.
- **Deduplizierung/Komprimierung** – reduziert Speicherbedarf, kostet CPU.
- **WORM / Immutable Storage** – unveränderbare Aufbewahrung, **zentral gegen Ransomware** und für Aufbewahrungspflichten.

---

## 5. Bewertung einer Virtualisierungs- und Speicherlösung (AFB III, 12 P.)

**Muster: vier Kriterien je 3 Punkte + Empfehlungssatz.**

1. **Performance / Latenz** – Die Steuerungsanwendungen des Hochregallagers benötigen kurze Antwortzeiten; deshalb eine leistungsfähige Virtualisierungsplattform **nahe den Anlagen** mit NVMe-gestütztem Storage statt entfernter Cloud-Ressourcen.
2. **Ausfallsicherheit / Redundanz** – Ein **redundant ausgelegtes SAN mit Replikation** sichert die Datenverfügbarkeit der Lagerverwaltung; der Virtualisierungscluster fängt den Ausfall eines Hosts per HA-Failover ab.
3. **Skalierbarkeit** – **Container-Orchestrierung** erlaubt bedarfsgerechtes Skalieren der Steuerungsdienste, ohne für jede Lastspitze zusätzliche physische Server zu beschaffen.
4. **Kosten / TCO** – Die Konsolidierung senkt Hardware-, Energie- und Betriebskosten über den gesamten Lebenszyklus; Lizenz- und Supportkosten sind dabei einzurechnen.

> **Empfehlung:** virtualisierte Serverfarm mit redundantem SAN plus Container-Orchestrierung für die Steuerungsanwendungen – performant, ausfallsicher und skalierbar.

---

## 6. Fünf technische Aspekte der Konsolidierung (StreamHub 1b, 10 P.)

1. **Server-Virtualisierung / Konsolidierung** – Zusammenführung der Workloads aus mehreren gewachsenen Rechenzentren auf eine einheitliche virtualisierte Plattform.
2. **Storage-Design** – leistungsfähiger, redundanter Speicher (SAN mit Replikation, Objektspeicher für Inhalte) mit passendem Tiering für Streaming-Daten.
3. **Netzdesign und Segmentierung** – Trennung von Produktions-, Management- und Backend-Netzen, damit Administrationszugänge nicht aus dem Produktionsnetz erreichbar sind.
4. **Skalierbarkeit für Lastspitzen** – elastische Ressourcen und Autoscaling für Live-Events, ergänzt um CDN-Auslieferung.
5. **Automatisierung / Infrastructure as Code** – reproduzierbare, versionierte Bereitstellung der Infrastruktur; reduziert manuelle Fehler und beschleunigt den Wiederaufbau im Notfall.
6. *(Reserve)* **Migrationsstrategie** – Vorgehen zur Überführung der Alt-Workloads (Rehost/Replatform) inklusive Rückfallplan.

---

## 7. Selbsttest

1. Nenne drei Vorteile der Virtualisierung und erläutere jeden in einem Satz.
2. Worin unterscheiden sich VM und Container in Bezug auf Isolation, Startzeit und Sicherheitsgrenze?
3. Was leisten Self-Healing und Rolling Update in Kubernetes – und warum sind sie ein Verfügbarkeitsargument?
4. Warum ist RAID kein Backup? Nenne zwei Szenarien, gegen die RAID nicht hilft.
5. Bewerte für ein Hochregallager: NAS oder SAN? Begründe.

<details>
<summary>Lösungen</summary>

1. **Konsolidierung** (weniger Hardware, bessere Auslastung, geringere Kosten) · **portable, reproduzierbare Bereitstellung** (Images kapseln Anwendung und Abhängigkeiten) · **Isolation und schnelle Wiederherstellung** (Snapshots erlauben Rollback in Minuten, Fehler bleiben isoliert) · **Skalierbarkeit**.
2. VM: eigenes Gast-OS, vollständige Isolation, Start in Minuten, **starke** Sicherheitsgrenze. Container: geteilter Host-Kernel, Prozessisolation, Start in Sekunden, **schwächere** Sicherheitsgrenze – deshalb Netzwerk-Policies, gehärtete und gescannte Images, Rootless-Betrieb.
3. **Self-Healing:** Der Orchestrator erkennt über Probes einen ausgefallenen oder nicht mehr antwortenden Container und startet ihn automatisch neu bzw. auf einem anderen Knoten – manuelles Eingreifen entfällt. **Rolling Update:** Neue Versionen werden instanzweise ausgerollt, während die übrigen Instanzen weiter Anfragen bedienen – Aktualisierung ohne Betriebsunterbrechung, mit sofortigem Rollback auf die vorige Image-Version.
4. RAID schützt nur gegen den Ausfall einzelner Datenträger; alle Schreibvorgänge werden auf **alle** Platten sofort übernommen. Es hilft nicht gegen: versehentliches oder böswilliges **Löschen/Überschreiben**, **Ransomware-Verschlüsselung**, Standortschäden (Brand, Wasser), logische Datenfehler. Deshalb zusätzlich Backup nach 3-2-1 mit Offline-/Immutable-Kopie.
5. **SAN**, weil die Lagerverwaltung und ihre Datenbank **blockbasierten Zugriff mit niedriger Latenz und hohen IOPS** benötigen und das SAN redundant mit Replikation ausgelegt werden kann. NAS ist dateibasiert und für Dokumentablagen (z. B. das DMS) sinnvoll, für transaktionale Steuerungsdaten aber zu langsam und weniger geeignet.

</details>
