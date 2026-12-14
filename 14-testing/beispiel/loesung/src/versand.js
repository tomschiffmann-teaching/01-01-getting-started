// =============================================================
//  Versandkosten berechnen (MUSTERLÖSUNG zu Aufgabe 6)
// =============================================================
//
//  Regeln:
//    - Ab einem Bestellwert von 50 Euro ist der Versand kostenlos (0 Euro).
//    - Darunter kostet der Versand 4.95 Euro.
// =============================================================

function versandkosten(bestellwert) {
  if (bestellwert >= 50) {
    return 0;
  }
  return 4.95;
}

module.exports = { versandkosten };
