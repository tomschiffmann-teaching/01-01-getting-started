"""
Sensordaten-Pipeline.

Rohwerte sind Temperaturen in Celsius (als Strings, wie aus einer Datei/einem Sensor).
Schritte:
    1. Strings in Kommazahlen umwandeln
    2. Celsius -> Fahrenheit umrechnen
    3. nur die "heißen" Werte behalten (> 100 °F)
    4. ausgeben, wie viele heiße Werte es gab

Korrekte Umrechnung: F = C * 9 / 5 + 32
  37.9C -> 100.22F (heiß)   38.0C -> 100.40F (heiß)
  38.5C -> 101.30F (heiß)   39.0C -> 102.20F (heiß)
  37.5C ->  99.50F (nein)   36.0C ->  96.80F (nein)

ERWARTETE Anzahl heißer Werte: 4

Das Programm meldet eine ANDERE (kleinere) Zahl. Die umgerechneten Werte sind nur
leicht falsch, mit bloßem Auge sieht man es nicht. AUSFÜHREN, dann die umgerechnete
Liste loggen und einen Wert von Hand mit der Tabelle oben vergleichen.
"""

RAW_READINGS = ["37.9", "38.0", "38.5", "39.0", "37.5", "36.0"]


def parse_readings(values):
    return [float(v) for v in values]


def celsius_to_fahrenheit(celsius_values):
    result = []
    for c in celsius_values:
        f = c * 9 // 5 + 32
        result.append(f)
    return result


def keep_hot(fahrenheit_values, threshold=100):
    return [f for f in fahrenheit_values if f > threshold]


def run_pipeline(raw):
    celsius = parse_readings(raw)
    fahrenheit = celsius_to_fahrenheit(celsius)
    hot = keep_hot(fahrenheit)
    return len(hot)


if __name__ == "__main__":
    count = run_pipeline(RAW_READINGS)
    print(f"Heiße Werte (> 100 F): {count}")
    print("Erwartet:              4")
