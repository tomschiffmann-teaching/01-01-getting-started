// =============================================================
//  Kassen-Logik eines kleinen Online-Shops
// =============================================================
//
//  Regeln des Shops:
//    - Jedes Produkt hat einen festen Preis (siehe PREISE).
//    - AB einem Einkaufswert von 50 Euro gibt es 10 % Rabatt.
//
//  MUSTERLÖSUNG: Der Fehler aus Aufgabe 3 ist behoben (siehe rabattAnwenden).
// =============================================================

// Preisliste in Euro
const PREISE = {
  apfel: 0.5,
  brot: 2.0,
  milch: 1.2,
  kaese: 4.5,
  kaffee: 7.0,
};

// Rundet einen Betrag auf 2 Nachkommastellen (Cent).
function runden(betrag) {
  return Math.round(betrag * 100) / 100;
}

// Gibt den Preis eines einzelnen Produkts zurück.
// Beispiel: preisVon("brot")  ->  2
function preisVon(produkt) {
  if (PREISE[produkt] === undefined) {
    throw new Error("Unbekanntes Produkt: " + produkt);
  }
  return PREISE[produkt];
}

// Berechnet die Summe eines Warenkorbs.
// Beispiel: warenkorbSumme({ kaffee: 2, brot: 3 })  ->  2 * 7 + 3 * 2 = 20
function warenkorbSumme(warenkorb) {
  let summe = 0;
  for (const produkt in warenkorb) {
    const menge = warenkorb[produkt];
    if (menge <= 0) {
      throw new Error("Menge muss größer als 0 sein: " + produkt);
    }
    summe = summe + preisVon(produkt) * menge;
  }
  return runden(summe);
}

// Zieht 10 % Rabatt ab, aber nur AB einem Einkaufswert von 50 Euro.
// Beispiel: rabattAnwenden(60)  ->  54
function rabattAnwenden(summe) {
  // KORREKTUR: ">=" statt ">", denn "ab 50 Euro" schließt 50 Euro mit ein.
  if (summe >= 50) {
    return runden(summe * 0.9);
  }
  return summe;
}

// Damit die Tests die Funktionen benutzen können, werden sie "exportiert".
module.exports = { PREISE, preisVon, warenkorbSumme, rabattAnwenden };
