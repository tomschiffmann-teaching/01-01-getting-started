// =============================================================
//  Die Kasse: verbindet alle Teile des Shops (Aufgabe 9)
// =============================================================
//
//  kassieren() benutzt NICHT nur eine Funktion, sondern gleich vier:
//    warenkorbSumme -> rabattAnwenden -> versandkosten -> bezahlen
//
//  Jede einzelne Funktion hast du schon mit Unit-Tests geprüft.
//  Ein INTEGRATIONSTEST prüft, ob sie auch ZUSAMMEN richtig rechnen.
// =============================================================

const { warenkorbSumme, rabattAnwenden } = require("../src/warenkorb");
const { versandkosten } = require("../src/versand");
const { bezahlen } = require("../src/zahlung");

// Rundet einen Betrag auf 2 Nachkommastellen (Cent).
function runden(betrag) {
  return Math.round(betrag * 100) / 100;
}

// Berechnet den Endpreis eines Warenkorbs und bezahlt ihn.
// Beispiel: kassieren({ kaffee: 2 }, bank)
//   -> { zwischensumme: 14, rabatt: 0, versand: 4.95, gesamt: 18.95, bezahlt: true }
function kassieren(warenkorb, zahlungsdienst) {
  const zwischensumme = warenkorbSumme(warenkorb);
  if (zwischensumme === 0) {
    throw new Error("Der Warenkorb ist leer");
  }

  const nachRabatt = rabattAnwenden(zwischensumme);
  const versand = versandkosten(zwischensumme);
  const gesamt = runden(nachRabatt + versand);
  const bezahlt = bezahlen(gesamt, zahlungsdienst);

  return {
    zwischensumme,
    rabatt: runden(zwischensumme - nachRabatt),
    versand,
    gesamt,
    bezahlt,
  };
}

module.exports = { kassieren };
