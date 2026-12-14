# Test-Umgebung für Kapitel 14, ohne Node.js auf dem eigenen Rechner.
#
# Bauen:     docker build -t shop-tests .
# Ausführen: docker run --rm -v "$PWD":/app -v /app/node_modules shop-tests
#
# -v "$PWD":/app          -> dein aktueller Code wird in den Container gespiegelt,
#                            nach Änderungen musst du NICHT neu bauen
# -v /app/node_modules    -> die im Image installierten Pakete bleiben sichtbar
FROM node:24-slim

WORKDIR /app

# Zuerst nur die Paketliste kopieren und installieren.
# Diese Schicht wird gecacht, solange sich package.json nicht ändert.
COPY package.json package-lock.json ./
RUN npm ci

# Danach den restlichen Code kopieren
COPY . .

# Standardbefehl: alle Tests ausführen
CMD ["npm", "test"]
