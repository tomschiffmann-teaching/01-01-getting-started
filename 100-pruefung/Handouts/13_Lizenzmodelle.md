# 13 · Lizenzmodelle und Lizenzrecht

> **Vorkommen in den Klausuren:**
> LogiCenter 1c (6 P.): *„Erläutern Sie drei Kriterien für die Auswahl eines geeigneten Lizenzmodells.“* · Lizenz- und Urheberrecht als rechtliche Rahmenbedingung in Aufgabe 4 · Lizenzkosten in der Aufwands- und Ressourcenplanung (Aufgabe 5)
> **Curriculumbezug:** 1.6.1–1.6.2 Lizenzmodelle und Lizenzrecht

---

## 1. Die Lizenzmodelle im Überblick

| Modell | Prinzip | Kostenart | Typisch für |
|--------|---------|-----------|-------------|
| **Kauflizenz / Perpetual** | einmaliger Kauf, dauerhaftes Nutzungsrecht; Wartung/Updates oft separat | **CapEx** | klassische Server- und Anwendungssoftware |
| **Subscription / Abo** | zeitlich befristetes Nutzungsrecht, Updates und Support enthalten | **OpEx** | Microsoft 365, moderne Business-Software |
| **Nutzungsabhängig / Pay-per-Use** | Abrechnung nach Verbrauch (Transaktionen, GB, Rechenzeit) | OpEx, variabel | Cloud-Dienste, IoT-Plattformen |
| **Concurrent User / Floating** | Anzahl **gleichzeitiger** Nutzer, zentral verwaltet | CapEx/OpEx | CAD, Spezialsoftware im Schichtbetrieb |
| **Named User** | jede benannte Person braucht eine Lizenz, auch bei seltener Nutzung | | ERP, DMS |
| **Device-/Gerätelizenz** | je Endgerät, unabhängig von der Nutzerzahl | | Schichtarbeitsplätze, Kioske |
| **Core-/Socket-/CPU-basiert** | nach Prozessorkernen oder Sockeln des Hosts | | Datenbanken, Virtualisierung, Hypervisoren |
| **Open Source** | freie Nutzung unter Lizenzbedingungen (GPL, Apache, MIT) | ggf. Supportvertrag | Linux, Kubernetes, MQTT-Broker |

> ⚠️ **Virtualisierungsfalle:** Bei **Core-/Socket-Lizenzierung** wird häufig der **gesamte Host** lizenzpflichtig, auf dem eine VM laufen *könnte* – nicht nur die genutzten vCPUs. Das kann Konsolidierungsprojekte massiv verteuern. Ein starkes AFB-III-Argument.

---

## 2. Die drei Auswahlkriterien (Musterantwort, 6 P.)

1. **Kostenmodell** – Kauf vs. Subscription bzw. **CapEx vs. OpEx**: Einfluss auf Budgetierung, Liquidität und Planbarkeit. Eine Subscription verteilt die Kosten gleichmäßig und enthält Updates, bindet aber dauerhaft laufende Mittel.
2. **Skalierbarkeit / Metrik** – Die Lizenzierung nach Nutzern, Kernen oder gleichzeitigen Zugriffen muss **zum erwarteten Wachstum passen**: Bei wachsender Anlagenzahl skalieren gerätebasierte Modelle ungünstig, während Concurrent-User-Modelle im Schichtbetrieb deutlich günstiger sind.
3. **Rechtssicherheit / Audit** – **Nachweisbarkeit der Lizenzkonformität** und Vermeidung von Nachforderungen bei Herstelleraudits; erfordert eine gepflegte Lizenzbilanz.
4. *(Reserve)* **Support und Wartung** – Enthaltene Updates, Reaktionszeiten und Wartungsverträge beeinflussen Betriebssicherheit und **TCO** über den Lebenszyklus.
5. *(Reserve)* **Abhängigkeit / Exit** – Herstellerbindung, Portierbarkeit der Daten, Preisänderungsrisiko bei Verlängerung.

---

## 3. Software Asset Management (SAM)

**Ziel:** jederzeit belegen können, welche Software in welcher Menge rechtmäßig genutzt wird.

```mermaid
flowchart LR
    A[Inventarisierung<br/>Was ist installiert?] --> B[Lizenzbilanz<br/>Soll vs. Ist]
    B --> C{Abweichung?}
    C -->|Unterlizenzierung| D[Nachlizenzieren<br/>Risiko: Nachforderung,<br/>Schadenersatz]
    C -->|Überlizenzierung| E[Optimieren<br/>Kosten senken]
    B --> F[Dokumentation<br/>Kaufbelege, Verträge]
    F --> G[Auditfähigkeit]
```

**Bestandteile:** Inventarisierung (automatisiert), Lizenzbilanz, Aufbewahrung der Nachweise (Kaufbelege, Verträge, Zertifikate), Prozesse für Beschaffung, Zuweisung und **Rückgabe bei Austritt**, regelmäßige interne Überprüfung.

**Risiken bei Unterlizenzierung:** Nachforderungen (oft zum Listenpreis), Schadenersatz, Urheberrechtsverletzung, im Extremfall Betriebsunterbrechung.

---

## 4. Open-Source-Lizenzen (Kurzüberblick)

| Lizenztyp | Wirkung | Beispiele |
|-----------|---------|-----------|
| **Permissiv** | Nutzung, Änderung und Weitergabe – auch proprietär – erlaubt; Copyright-Hinweis erforderlich | MIT, BSD, **Apache 2.0** |
| **Schwaches Copyleft** | Änderungen an der Bibliothek müssen offengelegt werden, eigene Anwendung nicht | LGPL, MPL |
| **Starkes Copyleft** | Abgeleitete Werke müssen unter derselben Lizenz veröffentlicht werden | **GPL**, AGPL (auch bei Nutzung als Netzdienst!) |

> **Prüfungsrelevanz:** Open Source ist **nicht „kostenlos ohne Pflichten“**. Für den Betrieb braucht es Lizenz-Compliance (Hinweispflichten, Quelltextbereitstellung) und in kritischen Umgebungen einen **kommerziellen Supportvertrag** – der Wartungs- und Reaktionszeiten sichert und in der TCO-Rechnung auftaucht.

---

## 5. Lizenzen in der Cloud

| Thema | Hinweis |
|-------|---------|
| **BYOL** (Bring Your Own License) | vorhandene Lizenzen in die Cloud mitnehmen – nur wenn die Lizenzbedingungen es zulassen (Mobilitätsrechte) |
| **Lizenzen im Preis enthalten** | Managed Services enthalten die Lizenz häufig – bequem, aber teurer bei Dauerbetrieb |
| **Nutzungsabhängige Abrechnung** | Kostenkontrolle nötig (Budget-Alerts, Tagging), sonst Kostenexplosion bei Lastspitzen |
| **Compliance im Shared-Responsibility-Modell** | Der Anbieter betreibt die Plattform, die Lizenzverantwortung für aufgesetzte Software bleibt beim Kunden |

---

## 6. TCO-Betrachtung – die vollständige Kostenrechnung

Bei jeder Lizenz-/Beschaffungsbewertung gehören **alle** Kostenblöcke in die Antwort:

```
TCO = Anschaffung (Hardware, Lizenzen, Implementierung)
    + Betrieb    (Wartung, Support, Energie, Personal, Schulung)
    + Änderung   (Updates, Erweiterungen, Migration)
    + Ausstieg   (Migration, Datenübernahme, Entsorgung)
    − Restwert
```

**Formulierung für AFB III:** *„Bei der Bewertung ist nicht der Anschaffungspreis, sondern die **TCO über den Lebenszyklus** maßgeblich: Wartung, Support, Energie, Personalaufwand und Migrationskosten am Lebensende können die Anschaffungskosten deutlich übersteigen.“*

---

## 7. Selbsttest

1. Nenne drei Kriterien für die Auswahl eines Lizenzmodells und erläutere jedes in einem Satz.
2. Warum kann Core-basierte Lizenzierung ein Virtualisierungsprojekt verteuern?
3. Was unterscheidet Named User von Concurrent User – und wann ist welches Modell günstiger?
4. Warum ist Open Source nicht automatisch „kostenlos“?
5. Welche Kostenblöcke gehören in eine TCO-Betrachtung?

<details>
<summary>Lösungen</summary>

1. **Kostenmodell** (Kauf vs. Subscription, CapEx vs. OpEx – beeinflusst Budgetierung und Planbarkeit) · **Skalierbarkeit/Metrik** (Lizenzierung nach Nutzern, Kernen oder gleichzeitigen Zugriffen muss zum Wachstum passen) · **Rechtssicherheit/Audit** (Nachweisbarkeit der Lizenzkonformität, Vermeidung von Nachforderungen) · *(Reserve)* **Support und Wartung** (enthaltene Updates beeinflussen Betriebssicherheit und TCO).
2. Weil häufig der **gesamte Host** nach Kernen oder Sockeln lizenziert werden muss, auf dem eine lizenzpflichtige VM laufen könnte – nicht nur die tatsächlich zugewiesenen vCPUs. Bei Clustern mit Live-Migration kann das bedeuten, dass **alle** Hosts des Clusters lizenziert werden müssen.
3. **Named User:** jede benannte Person braucht eine eigene Lizenz – günstig, wenn wenige Personen die Software intensiv nutzen. **Concurrent User:** nur die gleichzeitigen Nutzer werden lizenziert – deutlich günstiger im **Schichtbetrieb** oder bei vielen Gelegenheitsnutzern, die die Software nie zeitgleich verwenden.
4. Weil die Lizenz Pflichten enthält (Copyright- und Lizenzhinweise, bei Copyleft die Offenlegung abgeleiteter Werke) und weil in kritischen Umgebungen **Supportverträge, Schulung, Integration und Pflege** anfallen. Die Anschaffungskosten sind null, die **Betriebskosten sind es nicht**.
5. Anschaffung (Hardware, Lizenzen, Implementierung) · Betrieb (Wartung, Support, Energie, Personal, Schulung) · Änderung (Updates, Erweiterungen, Migration) · Ausstieg (Migration, Datenübernahme, Entsorgung), abzüglich Restwert.

</details>
