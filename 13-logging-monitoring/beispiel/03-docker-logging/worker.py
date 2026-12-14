"""
Ein zweiter Fake-Dienst: ein Hintergrund-Worker, der Jobs abarbeitet.

Mit ZWEI Diensten kannst du üben, die Logs eines einzelnen Dienstes
oder aller Dienste gleichzeitig zu lesen.
"""

import logging
import random
import time

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | worker | %(message)s",
)

logging.info("Worker gestartet, warte auf Jobs")

job_id = 0
while True:
    job_id += 1
    logging.info("bearbeite Job #%d", job_id)
    time.sleep(2)
    if random.random() < 0.10:
        logging.error("Job #%d FEHLGESCHLAGEN (Timeout bei der Datenbank)", job_id)
    else:
        logging.info("Job #%d fertig", job_id)
