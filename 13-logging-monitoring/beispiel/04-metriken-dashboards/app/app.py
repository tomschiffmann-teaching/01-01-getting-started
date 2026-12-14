"""
Eine Beispiel-App, die METRIKEN für Prometheus bereitstellt.

Unterschied zu Logging:
- Ein LOG ist eine Zeile pro Ereignis ("200 OK auf /cart").
- Eine METRIK ist eine ZAHL, die Prometheus immer wieder abliest. Daraus entsteht
  eine Zeitreihe, die man grafisch darstellen und überwachen kann
  ("requests_total = 5821 und steigend").

Die App bedient keinen echten Traffic - sie simuliert Arbeit in einer Schleife und
aktualisiert die 3 klassischen Metrik-Typen:
  * Counter   -> zählt nur hoch    (Anzahl Requests)
  * Gauge     -> geht hoch & runter (aktuelle Temperatur)
  * Histogram -> Verteilung        (Antwortzeiten in "Eimern"/Buckets)

Veröffentlicht werden sie unter http://<host>:8000/metrics im Prometheus-Textformat.
"""

import random
import time

from prometheus_client import Counter, Gauge, Histogram, start_http_server

# --- Metriken definieren -------------------------------------------------
# Counter mit Label, damit wir OK und Fehler trennen können.
REQUESTS = Counter(
    "app_requests_total", "Total requests processed", ["status"]
)
# Gauge: ein Wert, der steigt und fällt.
TEMPERATURE = Gauge(
    "app_sensor_temperature_celsius", "Simulated sensor temperature"
)
# Histogram: wie lange Requests gedauert haben, in Buckets einsortiert.
LATENCY = Histogram(
    "app_request_latency_seconds", "Request latency in seconds"
)


def do_one_request():
    # Request simulieren und die Dauer im Histogram messen.
    with LATENCY.time():
        time.sleep(random.uniform(0.01, 0.4))

    # ca. 10 % der Requests "schlagen fehl".
    if random.random() < 0.10:
        REQUESTS.labels(status="error").inc()
    else:
        REQUESTS.labels(status="ok").inc()

    # Den "Sensor"-Wert aktualisieren.
    TEMPERATURE.set(round(20 + random.uniform(-5, 15), 2))


if __name__ == "__main__":
    # Metriken unter http://0.0.0.0:8000/metrics bereitstellen
    start_http_server(8000)
    print("Metriken unter :8000/metrics verfügbar", flush=True)
    while True:
        do_one_request()
        time.sleep(random.uniform(0.1, 0.5))
