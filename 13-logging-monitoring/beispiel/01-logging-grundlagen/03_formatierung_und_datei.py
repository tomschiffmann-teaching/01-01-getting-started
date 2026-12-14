"""
03 - Formatierung + gleichzeitig in Konsole UND Datei schreiben

Ausführen:
    python3 03_formatierung_und_datei.py

Danach die neue Datei ansehen:
    cat app.log

Neu hier:
- Ein eigenes FORMAT: Zeitstempel | Level | Logger-Name | Nachricht
- ZWEI Ziele ("Handler"):
    * die Konsole (live mitlesen)
    * eine Datei app.log (dauerhafte Aufzeichnung)
- Ein benannter Logger (logging.getLogger("shop")) statt des Root-Loggers -
  so macht man es professionell.
"""

import logging

# %(asctime)s = Zeit, %(levelname)s = DEBUG/INFO/...,
# %(name)s = Logger-Name, %(message)s = dein Text
FORMAT = "%(asctime)s | %(levelname)-8s | %(name)s | %(message)s"
formatter = logging.Formatter(FORMAT, datefmt="%H:%M:%S")

logger = logging.getLogger("shop")
logger.setLevel(logging.DEBUG)

# Handler 1: Konsole
console = logging.StreamHandler()
console.setFormatter(formatter)
logger.addHandler(console)

# Handler 2: Datei (hängt an app.log an)
file_handler = logging.FileHandler("app.log")
file_handler.setFormatter(formatter)
logger.addHandler(file_handler)

# --- Benutzen ---
logger.info("Service gestartet")
logger.debug("Konfiguration geladen: max_items=50")
logger.warning("Cache-Miss für Schlüssel 'user:42'")
logger.error("Bestätigungs-E-Mail konnte nicht gesendet werden")

# BONUS: Eine Exception inkl. komplettem Traceback loggen.
try:
    result = 10 / 0
except ZeroDivisionError:
    logger.exception("Rechenfehler beim Berechnen des Ergebnisses")
    # logger.exception() ist wie logger.error(), gibt aber ZUSÄTZLICH den Traceback aus.

# AUFGABEN:
# 1. Ausführen. Du siehst die Logs in der Konsole.
# 2. `cat app.log` ausführen. Dieselben Logs stehen auch dort.
# 3. Das Skript ein 2. Mal ausführen. Die Datei ist GEWACHSEN (FileHandler hängt an).
# 4. Handler können unterschiedliche Level haben - probiere:
#        file_handler.setLevel(logging.ERROR)
#    Jetzt landen in der Datei nur noch Fehler, die Konsole zeigt weiterhin alles.
