"""
Ein winziger Fake-Webdienst, der nach STDOUT (Standardausgabe) loggt.

WICHTIGE IDEE: Eine App im Container verwaltet KEINE eigenen Logdateien.
Sie schreibt nur nach stdout/stderr, und Docker fängt das ab
("12-Factor-App"-Prinzip: die Container-Engine besitzt die Logs).

Das Skript läuft endlos und loggt erfundene Requests.
"""

import logging
import random
import time

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | web | %(message)s",
)

PATHS = ["/", "/login", "/cart", "/checkout", "/api/items"]

logging.info("Webdienst gestartet")

while True:
    path = random.choice(PATHS)
    roll = random.random()
    if roll < 0.05:
        logging.error("500 Internal Server Error auf %s", path)
    elif roll < 0.20:
        logging.warning("langsame Antwort (1.8s) auf %s", path)
    else:
        logging.info("200 OK auf %s", path)
    time.sleep(1)
