"""
01 - print() vs. logging

Ausführen:
    python3 01_print_vs_logging.py

Achte auf den Unterschied in der Ausgabe:
- print() liefert NUR den Text. Keine Uhrzeit, kein Schweregrad, keine Quelle.
- logging liefert eine strukturierte Zeile, die man filtern und weiterleiten kann.
"""

import logging

# --- Der alte Weg -------------------------------------------------------
print("Starte die App")
print("Verbinde mit der Datenbank")
print("Verbindung fehlgeschlagen!")  # Katastrophe oder egal? print sagt es dir nicht.

print("-" * 50)

# --- Der logging-Weg ----------------------------------------------------
# basicConfig legt fest: wohin geht das Log und wie sieht es aus.
# level=DEBUG heißt: zeig mir alles ab DEBUG.
logging.basicConfig(level=logging.DEBUG)

logging.info("Starte die App")
logging.debug("Verbinde mit der Datenbank")
logging.error("Verbindung fehlgeschlagen!")  # Eindeutig ein ERROR - das Level sagt es.

# AUFGABE: Führe die Datei aus und vergleiche die beiden Ausgaben.
#          Welche würdest du lieber um 2 Uhr nachts lesen, wenn etwas kaputt ist?
