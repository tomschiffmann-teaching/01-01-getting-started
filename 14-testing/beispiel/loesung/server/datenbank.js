// =============================================================
//  Eine ganz einfache "Datenbank" (Aufgabe 10)
// =============================================================
//
//  Die Bestellungen liegen nur im Arbeitsspeicher, in einer Liste.
//  In einem echten Shop stünde hier eine richtige Datenbank,
//  z. B. PostgreSQL aus Kapitel 11. Die Idee des Tests bleibt gleich:
//  "Ist die Bestellung danach wirklich gespeichert?"
// =============================================================

const bestellungen = [];
let naechsteId = 1;

// Speichert eine Bestellung und gibt sie mit neuer Bestellnummer (id) zurück.
function bestellungSpeichern(bestellung) {
  const gespeichert = { id: naechsteId, ...bestellung };
  naechsteId = naechsteId + 1;
  bestellungen.push(gespeichert);
  return gespeichert;
}

// Sucht eine Bestellung anhand ihrer Nummer. Gibt undefined zurück, wenn es sie nicht gibt.
function bestellungFinden(id) {
  return bestellungen.find((bestellung) => bestellung.id === id);
}

// Gibt alle gespeicherten Bestellungen zurück.
function alleBestellungen() {
  return [...bestellungen];
}

// Löscht alles. Wird in Tests benutzt, damit jeder Test mit einer leeren Datenbank startet.
function datenbankLeeren() {
  bestellungen.length = 0;
  naechsteId = 1;
}

module.exports = { bestellungSpeichern, bestellungFinden, alleBestellungen, datenbankLeeren };
