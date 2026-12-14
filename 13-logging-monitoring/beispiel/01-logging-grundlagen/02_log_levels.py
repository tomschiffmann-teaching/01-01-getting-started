"""
02 - Die fünf Log-Level (der "Lautstärkeregler")

Ausführen:
    python3 02_log_levels.py

Die fünf Level, vom unwichtigsten zum schwersten:
    DEBUG     - kleinste Details, hilfreich beim Entwickeln/Debuggen
    INFO      - normale Ereignisse ("Server gestartet", "User eingeloggt")
    WARNING   - etwas Unerwartetes, aber es läuft weiter
    ERROR     - etwas ist fehlgeschlagen, diese Aktion ging nicht
    CRITICAL  - das ganze Programm/der ganze Dienst ist in Gefahr

KERNIDEE: basicConfig(level=...) ist der Lautstärkeregler.
Angezeigt wird nur, was dieses Level hat ODER schwerer ist.
"""

import logging

# Ändere diese EINE Zeile auf logging.WARNING und führe erneut aus.
# Die DEBUG- und INFO-Zeilen verschwinden - ohne dass Code gelöscht wird.
logging.basicConfig(level=logging.DEBUG)

logging.debug("1.250 Zeilen aus dem Cache geladen")
logging.info("User 'anna' hat sich eingeloggt")
logging.warning("Festplatte zu 85 % voll")
logging.error("Payment-Service antwortet mit HTTP 500")
logging.critical("Kein Arbeitsspeicher mehr - fahre herunter")

# AUFGABEN:
# 1. Unverändert ausführen: Du siehst alle 5 Zeilen.
# 2. Level auf logging.WARNING ändern, erneut ausführen. Was bleibt übrig?
# 3. Level auf logging.ERROR ändern. Was bleibt jetzt übrig?
# 4. In eigenen Worten: Warum ist das besser, als print()-Zeilen zu löschen?
