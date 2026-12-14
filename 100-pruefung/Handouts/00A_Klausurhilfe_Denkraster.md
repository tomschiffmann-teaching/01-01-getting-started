# 00 A · Klausurhilfe – Denkraster & Antwortmuster

> **Das ist das Notfall-Werkzeug für die Klausur: „Mir fällt nichts ein – was schreibe ich?"**
> Ergänzt [00_Pruefungsstrategie_und_Operatoren.md](00_Pruefungsstrategie_und_Operatoren.md) (Punktelogik, Zeit, Formfehler).
> Alle Muster sind aus den Lösungshinweisen der **IHK-Klausur 18.03.2026** und der **Probeklausuren I–III** abgeleitet – nicht erfunden.

---

## 1 · Das Grundgesetz: Du kannst fast nichts falsch machen

In den Lösungshinweisen steht wörtlich:

> „Die folgenden Lösungen sind lediglich **Lösungshinweise** und stecken nur den Rahmen ab. Der Korrektor ist in seinem Bewertungsspielraum **nicht eingeengt**." · „**Andere Lösungsmöglichkeiten sind zu berücksichtigen.**" · „Auch der Bezug auf **andere Regelwerke** … ist als Begründung zu werten, die Nennung der DIN ISO ist **nicht erforderlich**."

**Konsequenz:** Es gibt keine Musterlösung, die du treffen musst. Punkte gibt es für **plausibel + fachlich korrekt + auf den Fall bezogen**. Eine halbwegs sinnvolle Antwort mit Fallbezug schlägt eine perfekte Antwort, die du nicht hinschreibst. **Nie ein Feld leer lassen.**

---

## 2 · Notfall-Raster A: die Komponenten-Achse (dein Raster, ausgebaut)

Wenn dir zu einer Frage nichts einfällt, gehe diese **10 Spalten** durch und frage jeweils: *„Was ist hier bei DIESEM Unternehmen das Thema?"* Meist fallen dir nach 3 Spalten mehr Antworten ein, als du brauchst.

| # | Spalte | Typische Antwortbausteine |
|---|--------|---------------------------|
| 1 | **Hardware** | Server, Clients, Endgeräte, Steuerungen/SPS, Sensoren, Gateways, USV, Speicher |
| 2 | **Netzwerk** | Topologie, VLAN/Segmentierung, Bandbreite, Latenz/QoS, Redundanz, WLAN/Mobilfunk, Firewall |
| 3 | **Software / OS** | Versionen, Patchstand, Abhängigkeiten, Virtualisierung, Container, Schnittstellen |
| 4 | **Daten** | Datenarten, Formate, Migration, Redundanzen, Backup, Aufbewahrung, Datenqualität |
| 5 | **Security** | Zugriffskonzept/RBAC, MFA, Verschlüsselung, Härtung, IDS/IPS, Logging/SIEM |
| 6 | **Betrieb / Monitoring** | Verfügbarkeit, Kennzahlen, Alarmierung, Wartungsfenster, Störungsprozess, SLA |
| 7 | **Mensch** | Qualifikation, Schulung, Sensibilisierung, Akzeptanz, Key-User, Personalbedarf |
| 8 | **Organisation / Prozess** | Rollen & Verantwortlichkeiten, Eskalationswege, Richtlinien, Change-Prozess |
| 9 | **Recht / Compliance** | DSGVO/BDSG, NIS-2/KRITIS, Mitbestimmung, Lizenzrecht, Verträge/SLA, Audits |
| 10 | **Kosten / Wirtschaftlichkeit** | Budget, CapEx/OpEx, TCO, Risikoreserve, Skalierungskosten |
| ➕ | **Dokumentation** | *Läuft quer über alles und passt in **jede** Antwort – siehe Abschnitt 6* |

> **Anti-Dubletten-Regel:** Bei „Nennen Sie fünf …" nimm die fünf Antworten aus **fünf verschiedenen Spalten**. „Firewall" + „Netzwerkfirewall" = 1 Punkt. Streuung = volle Punktzahl.

---

## 3 · Notfall-Raster B: die Ebenen-Achse (von unten nach oben)

Passt immer, wenn nach **Ist-Analyse, Architektur, Netzwerkdesign, Risiken oder Schwachstellen** gefragt wird:

```
 7 Organisation / Prozesse      ← Rollen, Richtlinien, Schulung
 6 Anwendung / Nutzer           ← ERP, DMS, KIS, LVS, Leitstelle, Endgeräte
 5 Plattform / Server / Cloud   ← Virtualisierung, Container, Storage, Backup
 4 Netz / Transport             ← VLAN, Firewall, QoS, Redundanz, WAN/WLAN
 3 Gateway / Protokollwandlung  ← OPC UA, MQTT ↔ Modbus, BACnet, KNX, PROFINET
 2 Steuerung (OT)               ← SPS, CNC, FTS, Lademanagement, Gebäudetechnik
 1 Feld / Sensorik              ← Sensoren, Aktoren, Zähler, Kameras
```

**Zwei Stellschrauben, die fast immer Punkte bringen:** die **Trennung** zwischen Ebene 2 und 4 (Segmentierung OT ↔ IT) und die **Kopplung** über Ebene 3 (Gateway auf ein einheitliches Protokoll).

---

## 4 · Notfall-Raster C: weitere Achsen zum Durchdeklinieren

| Raster | Achsen | Passt bei |
|---|---|---|
| **TOP** | **T**echnisch · **O**rganisatorisch · **P**ersonell | Maßnahmen, Restriktionen, Gegenmaßnahmen |
| **CIA** | **V**ertraulichkeit · **I**ntegrität · **V**erfügbarkeit | Schutzbedarf, Sicherheitsrisiken, Datenschutz |
| **Zeitachse** | **vorher** (Prävention) · **währenddessen** (Erkennung/Eindämmung) · **danach** (Wiederherstellung, Lessons Learned) | Vorfall, Ausfall, Notfall, Risiko |
| **Lebenszyklus** | Analyse → Konzept → Beschaffung → Test → Roll-out → Betrieb → Abschluss | Projekt, Einführung, Migration |
| **PDCA** | Plan → Do → Check → Act | ISMS, Qualität, kontinuierliche Verbesserung |
| **Magisches Dreieck** | Zeit · Kosten · Leistung/Qualität | Projektbewertung, Zielkonflikte |

---

## 5 · Der wichtigste Fund: die **6 Standardkriterien** – und die Antwort ist immer „hybrid"

In **jeder** der vier Klausuren war die dickste Teilaufgabe (12–18 Punkte, AFB III) eine **begründete Architektur-Empfehlung anhand von N Kriterien**. Die Kriterien sind jedes Mal dieselben:

| # | Kriterium | Standardargument |
|---|---|---|
| 1 | **Echtzeit / Latenz** | Zeitkritische Steuerung braucht kurze Antwortzeiten → **lokal / Edge / On-Premise** |
| 2 | **Verfügbarkeit / Ausfallsicherheit** | Muss auch bei Internet-/Zentralausfall laufen → **lokale Redundanz, Failover** |
| 3 | **Datenschutz / Datenhoheit** | Personenbezogene & sensible Daten → **kontrollierte Haltung, EU-Region, DSGVO** |
| 4 | **Skalierbarkeit** | Wachsende Daten-/Gerätemenge, Analyse & Reporting → **Cloud** |
| 5 | **Kosten / TCO** | Konsolidierung senkt Kosten; CapEx vs. **OpEx**, elastische Skalierung → **Cloud** |
| 6 | **Sicherheit / Wartbarkeit** | Segmentierung, weniger Herstellerabhängigkeit → **beherrschbar** |
| (7) | **Konnektivität / Offline-Fähigkeit** | Funklöcher, mobile Einheiten → **Edge mit Pufferung** |

**Der Empfehlungssatz, der immer passt** (unbedingt als letzten Punkt schreiben – er wird separat gewertet):

> **Empfehlung: hybride Architektur** – zeitkritische Steuerung und sicherheitsrelevante Funktionen **dezentral/on-premise bzw. am Edge**, Datenanalyse, Reporting und Backup **in der Cloud**. Damit werden Echtzeitfähigkeit, Verfügbarkeit und Datenhoheit mit wirtschaftlicher Skalierbarkeit vereint.

> ⚠️ Die Kriterien gelten für **jede** Entscheidungsfrage, nicht nur Cloud-vs.-On-Premise: Lizenzmodell, Speicherlösung, Rollout-Strategie, Virtualisierung vs. Container. Kriterium nennen → am Fall bewerten → Empfehlung.

---

## 6 · Die Joker: Antworten, die (fast) überall Punkte bringen

Du hattest recht – **Dokumentation ist immer drin.** Sie taucht in den Lösungshinweisen bei Ist-Analyse, Incident Response, Wiederanlauf, Abnahme, Rollout, Projektcontrolling *und* Compliance auf. Dieselbe Rolle spielen:

| Joker | Warum er fast überall passt |
|---|---|
| **Dokumentation** | Ist-Zustand (CMDB), beweissichere Vorfalldoku, Betriebs-/Anwenderdoku, Abnahmeprotokoll, Lessons Learned, Compliance-Nachweis |
| **Schulung & Sensibilisierung** | mangelnde Awareness ist in jedem Fall eine Schwachstelle; Schulung ist immer eine gültige Gegenmaßnahme |
| **Monitoring / Logging** | Erkennung von Störungen *und* Angriffen, Kennzahlen, Nachweispflicht |
| **Netzsegmentierung (VLAN)** | begrenzt Störungen, verhindert laterale Ausbreitung – die Universalmaßnahme |
| **Backup & Redundanz** | 3-2-1-Regel, RAID/Replikation, Georedundanz, Failover-Cluster, USV |
| **Patch- & Update-Management** | „veraltet / nicht gepatcht" ist in jedem Fallbeispiel eine genannte Schwachstelle |
| **Zugriffskonzept (RBAC, MFA, Need-to-know)** | Standardantwort bei jedem Sicherheits- oder Datenschutzthema |
| **Verschlüsselung (TLS, VPN, AES)** | für Übertragung *und* Speicherung |
| **Tests & Abnahme vor Go-Live** | Funktions-, Integrations-, Last-, Sicherheitstest, Benutzerakzeptanztest |
| **Standardisierung / Homogenisierung** | senkt Komplexität, Kosten, Administrationsaufwand und Fehleranfälligkeit |
| **DSGVO / Mitbestimmung** | sobald personenbezogene Daten (Zutritt, Standort, Video, Mitarbeitende) vorkommen |

---

## 7 · Die 5er-Ketten – auswendig lernen, dann mit dem Fall füllen

Mehrere 10-Punkte-Aufgaben waren reine Prozessketten. Wer die Kette kennt, schreibt sie hin und würzt jeden Schritt mit einem Satz zum Fall.

| Frage nach … | Kette |
|---|---|
| **Risikomanagement** | Gefährdungsidentifikation → Risikobewertung (Wahrscheinlichkeit × Schaden) → Risikobeurteilung (akzeptabel?) → Risikosteuerung → **Wirksamkeitskontrolle** |
| **Incident Response** | Vorbereitung (Rollen, Eskalationswege) → Erkennung & Analyse → Eindämmung → Wiederherstellung → Nachbereitung (Report, Lessons Learned) |
| **Wiederanlauf nach Ausfall** | Sofortmaßnahmen & Schadensanalyse → Wiederherstellung (priorisiert, aus validierten Backups) → Datenvalidierung (Prüfsummen) → Funktionstests & Freigabe → Kommunikation & Dokumentation |
| **Schulungskonzept** | Ziele definieren → Bedarf ermitteln → Inhalte & Methoden → Organisation & Durchführung → **Evaluation** |
| **Projektphasen / PSP** | Initiierung → Planung → Beschaffung → Realisierung → Abschluss |
| **Grobkonzept** | Ziele & Anforderungen → Organisation/Datenmanagement → technische Komponenten → Architektur → Sicherheitsaspekte |
| **Sequenzieller Roll-out** | Vorbereitung (Ist/Soll, Auswahl) → Welle 1 (30–40 % + Schulung + Monitoring) → Welle 2 (bis 60%) → Abschluss & Stabilisierung (Resttests, Doku, Lessons Learned) |
| **Störungsbehebung** | Erkennung & Klassifizierung → Eindämmung → Root-Cause-Analyse & Behebung → Wiederanlauf → Dokumentation |
| **Testkonzept** | Testziele/-umfang → Testfälle & -daten → Testumgebung → Testarten → Abnahmekriterien → Testprotokoll → Verantwortlichkeiten |

---

## 8 · Struktur-Muster der Teilaufgaben (daran erkennst du, was verlangt ist)

Über alle vier Klausuren hinweg baut sich **jede** Aufgabe gleich auf – eine Rampe von AFB I nach AFB III:

```
 a)  Nennen        AFB I    3–5 × 1 P.   →  Stichwortliste, exakt n, aus n verschiedenen Rastern
 b)  Erläutern     AFB II   3–6 × 2 P.   →  Begriff + 1–2 Sätze (Was tut es? Wozu hier?)
 c)/d) Bewerten /
     Entwickeln /
     Ableiten      AFB III  2–6 × 3 P.   →  Aussage + Begründung + Konsequenz für DIESEN Betrieb
```

**Drei Kopplungsmuster, die Punkte kosten, wenn du sie ignorierst:**

1. **Risiko → Gegenmaßnahme.** Wenn b) „drei Risiken" verlangt und c) „Gegenmaßnahmen dazu": **dieselben drei Überschriften in derselben Reihenfolge** wiederholen und darunter die Maßnahme schreiben. Genau so sind die Lösungshinweise aufgebaut.
2. **Schwachstelle → Maßnahme + Begründung mit Standard.** Bei „begründen Sie auf Basis von Sicherheitsstandards" reicht ein Satz: *„ISO/IEC 27001 fordert im Rahmen des Risikomanagements regelmäßige Updates als präventive Maßnahme."* (BSI IT-Grundschutz / 200-2 tut es genauso.)
3. **Kriterium → Bewertung → Empfehlung.** Die Empfehlung am Schluss ist ein eigener Punkt – nie vergessen.

---

## 9 · Satzbaukasten (wenn dir die Formulierung fehlt)

**AFB II – zwei Sätze:**
> **[Fachbegriff]** – [Was es technisch tut]. Dadurch [Nutzen] für [konkretes System/Prozess aus dem Fall].

**AFB III – drei Bausteine:**
> **[Maßnahme]** – Bewertung: [sehr wirksam / geeignet / nur bedingt, bei moderatem Aufwand]. Begründung: Da [Fakt aus der Fallbeschreibung], würde sonst [Folge]. Die Maßnahme verhindert [Folge] und sichert damit [kritischen Prozess].

**Risiko-Dreiklang:**
> **[Risiko]** – Ursache: [warum]. Auswirkung: [was passiert im Betrieb]. Gegenmaßnahme: [technisch] und [organisatorisch].

**Bewertungsvokabeln, die Begründung signalisieren:** *dadurch · sodass · da … sonst · Folge daraus ist · für die Titanova GmbH bedeutet das · im vorliegenden Fall · Voraussetzung dafür ist.*

---

## 10 · Ablauf bei Blackout (90 Sekunden)

```mermaid
flowchart TD
    A[Operator + Anzahl n + Punkte an den Rand schreiben] --> B[Punkte ÷ n = AFB]
    B --> C[Raster A durchgehen:<br/>HW · Netz · SW · Daten · Security · Betrieb ·<br/>Mensch · Orga · Recht · Kosten · Doku]
    C --> D{n Antworten beisammen?}
    D -->|nein| E[Raster B Ebenen 1-7<br/>oder passende 5er-Kette aus §7]
    D -->|ja| F[Je Antwort: Fallbegriff einsetzen<br/>Firma, Anlage, Datenart, System]
    E --> F
    F --> G{AFB III?}
    G -->|ja| H[+ Begründung „da … sonst …"<br/>+ Empfehlungssatz am Schluss]
    G -->|nein| I[fertig – nummeriert schreiben]
    H --> I
```

**Und wenn gar nichts geht:** Schreibe die Joker aus §6 hin, jeweils mit einem Satz Fallbezug. Das sind erfahrungsgemäß 60–70 % der erreichbaren Punkte einer Teilaufgabe – deutlich besser als eine leere Zeile.

---

## 11 · Selbsttest

1. Du sollst „fünf Risiken der Vernetzung nennen" (5 P.) und dir fällt nur „Hackerangriff" ein. Welches Raster ziehst du, und welche fünf Spalten liefern die Antworten?
2. Eine Aufgabe lautet „Entwickeln Sie eine begründete Empfehlung anhand von sechs Kriterien (18 P.)". Welche sechs Kriterien schreibst du hin – und wie lautet dein Schlusssatz?
3. Teilaufgabe b) verlangt drei Risiken, c) die Gegenmaßnahmen dazu. Wie strukturierst du c)?
4. Nenne die fünf Schritte des Risikomanagements und die fünf Schritte der Incident Response.
5. Welche fünf „Joker" würdest du in einer beliebigen Sicherheitsaufgabe immer unterbringen?

<details>
<summary>Lösungen</summary>

1. **Raster A (Komponenten-Achse).** Z. B. Netzwerk → fehlende Segmentierung zwischen OT und IT · Software → nicht patchbare Altsysteme/Steuerungen · Security → Fernwartungszugänge mit Standardpasswörtern · Hardware/Daten → USB- bzw. Wechselmedien an Anlagen · Mensch → mangelnde Sensibilisierung, Vorfälle werden verschwiegen. Fünf Spalten = fünf verschiedene Risiken = volle Punktzahl.
2. Echtzeit/Latenz · Verfügbarkeit/Redundanz · Datenschutz/Datenhoheit · Skalierbarkeit · Kosten/TCO · Sicherheit/Wartbarkeit. Schlusssatz: **hybride Architektur** – zeitkritische Steuerung on-premise/edge, Analyse und Backup in der Cloud.
3. Mit **denselben drei Überschriften in derselben Reihenfolge** wie in b), darunter je die Maßnahme („Datenverlust → Übertragung in eine Sandbox zur Integritätsprüfung").
4. Risikomanagement: Gefährdungsidentifikation → Risikobewertung → Risikobeurteilung → Risikosteuerung → Wirksamkeitskontrolle. Incident Response: Vorbereitung → Erkennung & Analyse → Eindämmung → Wiederherstellung → Nachbereitung.
5. Segmentierung · Patch-/Update-Management · Zugriffskonzept mit MFA · Monitoring/Logging · Schulung & Sensibilisierung (+ Dokumentation als Dauerbrenner).

</details>
