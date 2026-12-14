# 00 · Prüfungsstrategie, Operatoren & Punktelogik

> **Prüfungsbereich:** „IT-Infrastrukturen planen, Systeme und Komponenten integrieren und vernetzen sowie Funktion und Betrieb sicherstellen“
> **Geprüfte/r Berufsspezialist/in für Systemintegration und Vernetzung · Bachelor Professional in IT**
> 120 Minuten · 5 Aufgaben · 100 Punkte je Situationsaufgabe

**Dieses Handout ist das wichtigste von allen.** Fachwissen bringt dir nichts, wenn du die Antwortform verfehlst. In der Korrektur zählt nicht, *was du weißt*, sondern **ob dein Text die geforderte Struktur in der geforderten Anzahl liefert**.

---

## 1. Die Punktelogik: AFB I / II / III

Die Punktzahl einer Teilaufgabe entsteht immer nach derselben Formel:

```
Punkte = Anzahl geforderter Elemente  ×  AFB-Wert
                                          (I = 1 · II = 2 · III = 3)
```

| AFB | Wert | Operatoren | Was der Korrektor sehen will |
|-----|------|-----------|------------------------------|
| **I – Reproduktion** | **1 P.** | nennen · benennen · identifizieren · aufzählen | Nur der korrekte Fachbegriff. **Stichwort genügt.** Keine Begründung nötig – sie bringt auch keinen Punkt. |
| **II – Reorganisation & Anwendung** | **2 P.** | erläutern · erklären · beschreiben · berechnen · einordnen · darstellen | Begriff **+ 1–2 Sätze**: Was ist es? Wozu dient es? Möglichst mit Bezug zum Fall. |
| **III – Transfer & Bewertung** | **3 P.** | bewerten · beurteilen · begründen · ableiten · empfehlen · entwickeln | Aussage **+ Begründung + Konsequenz für genau diesen Betrieb.** Allgemeinplätze = Punktabzug. |

### Rückwärtsrechnen: Punkte verraten dir die Antwortform

> „**Erläutern** Sie **drei** Maßnahmen. **Mögliche Punktzahl: 6**“ → 3 × 2 → AFB II → je Maßnahme 1–2 Sätze.
>
> „**Bewerten** Sie **vier** Kriterien. **Mögliche Punktzahl: 12**“ → 4 × 3 → AFB III → je Kriterium: **Kriterium → Bewertung → Begründung am Fall.**

**Wenn die Punkte nicht aufgehen, hast du die Aufgabe falsch gelesen.** Rechne das *immer* nach, bevor du schreibst.

---

## 2. Themengewichtung – wo die Punkte liegen

Die Gewichtung folgt exakt der Stundenempfehlung des Curriculums:

| Qualifikationsschwerpunkt | UStd | Anteil | Punkte | typische Aufgabe |
|---------------------------|------|--------|--------|------------------|
| **1 · Planung, Konzeptionierung, Integration** | 130 | 32,5 % | **33** | Aufgabe 1 |
| **2 · Sicherstellung des laufenden Betriebs** | 90 | 22,5 % | **22** | Aufgabe 2 |
| **3 · Qualitätssicherung und IT-Sicherheit** | 90 | 22,5 % | **23** | Aufgabe 3 |
| **4 · Organisatorische und rechtliche Vorgaben** | 40 | 10,0 % | **10** | Aufgabe 4 |
| **5 · Projektunterstützung und -koordination** | 50 | 12,5 % | **12** | Aufgabe 5 |
| **Summe** | **400** | **100 %** | **100** | 5 Aufgaben |

```mermaid
pie showData
    title Punkteverteilung je Situationsaufgabe
    "QS1 Planung & Integration" : 33
    "QS2 Laufender Betrieb" : 22
    "QS3 QS & IT-Sicherheit" : 23
    "QS4 Recht & Organisation" : 10
    "QS5 Projektunterstützung" : 12
```

> ⚠️ **Achtung:** In der echten IHK-Klausur (18.03.2026, Titanova GmbH) wurde die Gewichtung **innerhalb** der Aufgaben anders verteilt (z. B. Aufgabe 5 = 20 P. Projektstrukturplan). Die Reihenfolge „Aufgabe 1 = Planung … Aufgabe 5 = Projekt“ ist **Tendenz, keine Garantie**. Lies immer die Punktangabe.

---

## 3. Zeitbudget: 120 Minuten auf 100 Punkte

**Faustregel: 1 Punkt ≈ 1 Minute.** Das ergibt automatisch 20 Minuten Reserve.

| Phase | Zeit | Was du tust |
|-------|------|-------------|
| Lesen der Anlage 1 | 8 min | Situationsbeschreibung **einmal ganz**, dabei markieren: Branche, Anzahl MA, kritische Prozesse, genannte Schwachstellen, Datenarten |
| Aufgabenscan | 5 min | Alle 5 Aufgaben überfliegen, Punkte + Anzahl + Operator je Teilaufgabe **an den Rand schreiben** |
| Aufgabe 1 (33 P.) | 33 min | |
| Aufgabe 2 (22 P.) | 22 min | |
| Aufgabe 3 (23 P.) | 23 min | |
| Aufgabe 4 (10 P.) | 10 min | |
| Aufgabe 5 (12 P.) | 12 min | |
| Reserve / Kontrolle | ~17 min | Anzahl gegenprüfen, Fallbezug ergänzen |

**Reihenfolge:** Beginne mit der Aufgabe, die dir am leichtesten fällt – aber **nie** mit Aufgabe 5, wenn du dort einen PSP zeichnen musst (Zeitfresser).

---

## 4. Die goldenen Formulierungsmuster

### AFB I – Nennen
Reine Liste. Spiegelstriche. Keine Sätze.
```
• Hardwareausfall von Server oder Speichersystem
• Netzwerkausfall (Switch, Leitung, aktive Komponente)
• Stromausfall
• fehlerhaftes Update
```

### AFB II – Erläutern (Zwei-Satz-Muster)
> **[Fachbegriff]** – [Was es technisch tut]. [Wozu es im vorliegenden Fall dient].

```
Netzsegmentierung / VLANs – Der Steuerungsverkehr (OT) wird logisch vom
Office-Netz getrennt. Dadurch bleiben Störungen und Angriffe auf ein
Segment begrenzt und die CNC-Steuerungen sind aus dem Büronetz nicht
direkt erreichbar.
```

### AFB III – Bewerten / Begründen (Drei-Schritt-Muster)
> **[Kriterium/Maßnahme]** → **Bewertung** („sehr wirksam / geeignet / nur bedingt“) → **Begründung mit Konsequenz für DIESEN Betrieb**.

```
Mikrosegmentierung der Medizingeräte – Bewertung: sehr wirksam bei
moderatem Aufwand. Begründung: Da viele Patientenmonitore herstellerseitig
nicht patchbar sind, lässt sich die Schwachstelle nicht am Gerät schließen;
die Isolation im eigenen VLAN verhindert jedoch, dass ein kompromittiertes
Gerät sich lateral auf das KIS ausbreitet und die Patientenversorgung
gefährdet.
```

### AFB III – Empfehlung entwickeln (Architektur, 4–6 Kriterien)
Immer **erst die Kriterien einzeln bewerten, dann als Letztes ein Empfehlungssatz**:
```
Kriterium 1: Echtzeit/Latenz → ...
Kriterium 2: Verfügbarkeit    → ...
Kriterium 3: Datenschutz      → ...
Kriterium 4: Kosten/Skalierung→ ...
Empfehlung: Hybride Architektur – zeitkritische Steuerung on-premise/edge,
Analyse und Backup in der Cloud. Damit werden Echtzeitfähigkeit,
Datenhoheit und wirtschaftliche Skalierbarkeit zugleich erfüllt.
```

---

## 5. Die 12 Fehler, die Punkte kosten

| # | Fehler | Gegenmittel |
|---|--------|-------------|
| 1 | Mehr Antworten als gefordert | **Nur die ersten n werden gewertet**, der Rest wird gestrichen. Schreibe exakt n. |
| 2 | Bei AFB I ausführlich erklären | Zeitverschwendung, kein Zusatzpunkt. |
| 3 | Bei AFB II nur Stichwort | Halbe Punktzahl. Immer den erklärenden Satz. |
| 4 | Bei AFB III keine Begründung | Bewertung ohne „weil“ = kein voller Punkt. |
| 5 | Kein Fallbezug | Nenne Firmennamen, Anlagen, Datenarten aus Anlage 1 („die FTS“, „die Zutrittsdaten“, „das KIS“). |
| 6 | Zwei Antworten, die dasselbe sagen | „Firewall“ + „Netzwerkfirewall“ = 1 Punkt. Streue über verschiedene Kategorien. |
| 7 | Bezug auf Teilaufgabe a) ignoriert | Wenn b) sagt „zu den in a) genannten Risiken“, **musst** du dieselben Risiken wieder aufgreifen und benennen. |
| 8 | Unleserliche Handschrift | Wird mit **ungenügend (0 Punkte)** bewertet. |
| 9 | Keine neue Lösungsseite je Aufgabe | Formfehler laut Bearbeitungshinweisen. |
| 10 | Nummerierung fehlt | Schreibe „Aufgabe 3 b) 1./2./3.“ – der Korrektor muss zuordnen können. |
| 11 | Zeit in Aufgabe 1 verbrannt | Aufgabe 1 hat 33 P., aber Aufgabe 4+5 zusammen 22 P. – die sind schneller verdient. |
| 12 | Grafikaufgaben (PSP, Ablaufplan) als Fließtext | Zeichne wirklich einen Baum bzw. eine Phasenleiste. |

---

## 6. Universal-Bausteine, die (fast) immer passen

Diese Antworten funktionieren in **jeder** Situationsaufgabe, egal ob Maschinenbau, Klinik, Logistik, Gebäude oder Streaming. Lerne sie als Gerüst und würze sie mit dem Fallbezug.

| Wenn gefragt wird nach … | dann liefere |
|---------------------------|--------------|
| Ist-Analyse / Bestandsaufnahme | Hardware · Netzwerk/Topologie · Software & OS-Stände · Schnittstellen & Protokolle · Kapazität/Auslastung · Dokumentationsstand (CMDB) · Sicherheitsniveau/Patchstand |
| Ausfallrisiken | Hardware · Netz · Strom · Softwarefehler/fehlerhaftes Update · Cyberangriff (Ransomware) · menschlicher Fehler |
| Redundanzmaßnahmen | Failover-Cluster · USV/Notstrom · redundante Netzpfade · RAID/Replikation/Georedundanz · Backup 3-2-1 · Monitoring |
| Monitoring-Kennzahlen | CPU/RAM/Storage-Auslastung · Latenz & Durchsatz · Verfügbarkeit/Uptime · Fehler-/Alarmrate · fachliche Prozesskennzahl (Pickrate, Bitrate, Ladevorgänge) |
| Sicherheitsrisiken durch Vernetzung | nicht patchbare Altgeräte · fehlende Segmentierung (laterale Ausbreitung) · unverschlüsselte/veraltete Protokolle · Fernwartung mit Standardpasswörtern · Wechselmedien/physischer Zugriff · Ransomware · DoS |
| Präventions-/Sicherheitsmaßnahmen | Segmentierung/Mikrosegmentierung · Jumphost + MFA · Verschlüsselung (TLS) · RBAC/Need-to-know · Patch- & Härtungsmanagement · IDS/Anomalieerkennung · Logging/SIEM |
| Vorfallbehandlung | Erkennen & Bewerten → Eindämmen/Isolieren → beweissichere Doku & Meldung → Beheben & Wiederanlauf → Lessons Learned |
| Rechtliche Vorgaben | DSGVO/BDSG · NIS-2 / BSIG / KRITIS · BetrVG § 87 (Mitbestimmung) · Lizenz- & Urheberrecht · ISO/IEC 27001 · branchenspezifisch (MDR, Maschinenrichtlinie, ArbSchG) |
| Projektcontrolling | Soll-Ist-Vergleich · Kennzahlen/Meilensteintrendanalyse · Statusberichte & Nachverfolgung offener Punkte/Risiken |
| Schulung/Roll-out | zielgruppenorientierte Schulung · Betriebsdokumentation · Key-User/Floor-Walking · Hypercare-Phase · Pilot-/Wellen-Roll-out |

---

## 7. Vorgehens-Checkliste für die Klausur

```mermaid
flowchart TD
    A[Anlage 1 lesen<br/>Branche · Kritikalität · Datenarten markieren] --> B[Je Teilaufgabe notieren:<br/>Operator · Anzahl n · Punkte]
    B --> C{Punkte ÷ n = AFB?}
    C -->|=1| D[Stichwortliste, exakt n]
    C -->|=2| E[Begriff + 1-2 Sätze, exakt n]
    C -->|=3| F[Aussage + Begründung + Konsequenz am Fall]
    D --> G[Nummeriert schreiben, neue Seite je Aufgabe]
    E --> G
    F --> G
    G --> H[Endkontrolle: Anzahl stimmt? Fallbezug drin? Lesbar?]
```

---

## 8. Selbsttest

1. Eine Teilaufgabe lautet: „Erläutern Sie sechs technische Aspekte … Mögliche Punktzahl: 12.“ Welcher AFB, welche Antwortform?
2. Warum ist es schädlich, bei „Nennen Sie vier Risiken“ sechs Risiken aufzuschreiben?
3. Du sollst „zwei Präventionsmaßnahmen zu den unter a) genannten Risiken ableiten und begründen“ (6 P.). Wie viele Sätze schreibst du je Maßnahme mindestens – und was muss zwingend darin vorkommen?
4. Welcher Qualifikationsschwerpunkt bringt die meisten Punkte, und welche Themen gehören dort hinein?

<details>
<summary>Lösungen</summary>

1. 12 ÷ 6 = 2 → **AFB II**. Je Aspekt Fachbegriff + 1–2 erklärende Sätze mit Fallbezug.
2. Es werden **nur die ersten vier** gewertet, alles darüber wird gestrichen – du verlierst nur Zeit, und wenn deine besten Antworten auf Platz 5 und 6 stehen, verlierst du Punkte.
3. 6 ÷ 2 = 3 → **AFB III**. Mindestens: (1) Maßnahme benennen, (2) **Bezug auf das konkrete Risiko aus a)**, (3) Begründung *warum* sie wirkt, mit Konsequenz für den Betrieb.
4. **QS 1 „Planung, Konzeptionierung, Integration“ mit 33 Punkten**: Ist-Analyse, Sollkonzeption, Architekturen, Protokolle, Netzwerkdesign, Virtualisierung/Container, Speicherlösungen, Lizenzmodelle, Ressourcenplanung.

</details>
