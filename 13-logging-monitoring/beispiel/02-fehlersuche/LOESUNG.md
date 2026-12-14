# Lösung – erst öffnen, nachdem du es mit Logs versucht hast!

## Programm 1 – `buggy_discount.py`

**Symptom:** Ausgabe `23.00`, erwartet `20.55`. Der 10-%-Rabatt (2.45) wurde nie abgezogen.

**Was die Logs zeigen:** In `apply_discount` geht `24.50` hinein – und `24.50` kommt wieder heraus.
Der Rabatt-Schritt ist der Schuldige.

```python
def apply_discount(total):
    if total > 20:
        discount = total * 0.10
        discounted = total - discount   # der richtige Wert wird hier berechnet ...
    return total                        # FEHLER: gibt den ORIGINAL-Betrag zurück
```

**Korrektur:**

```python
def apply_discount(total):
    if total > 20:
        discount = total * 0.10
        return total - discount
    return total
```

Jetzt: 24.50 − 2.45 − 1.50 = **20.55** ✅

---

## Programm 2 – `buggy_pipeline.py`

**Symptom:** meldet `2` heiße Werte, erwartet `4`.

**Was die Logs zeigen:** Die umgerechnete Liste ist `[100.0, 100.0, 101.0, 102.0, 99.0, 96.0]`.
37.9 °C müssten aber **100.22** °F sein, nicht 100.0. Das Ergebnis wird **abgerundet**. Zwei Werte, die
knapp über 100 liegen müssten, landen genau auf 100 – und der Filter `> 100` wirft sie raus.

```python
f = c * 9 // 5 + 32   # FEHLER: // ist Ganzzahl-Division (rundet ab)
```

**Korrektur:** normale Division `/` verwenden:

```python
f = c * 9 / 5 + 32
```

Jetzt: `[100.22, 100.4, 101.3, 102.2, 99.5, 96.8]` → **4** ✅

---

## Die Lehre

Keiner der beiden Fehler hat einen Absturz verursacht. Beim Lesen sehen beide Funktionen „richtig“ aus.
Erst als das Programm seine **tatsächlichen Zwischenwerte** ausgegeben hat, war der falsche Schritt sichtbar.

> Code lesen zeigt dir, was du **glaubst**, dass er tut.
> Logging zeigt dir, was er **wirklich** tut.
