// =============================================================
//  Eine Bestellung bezahlen (für die Bonusaufgabe)
// =============================================================
//
//  Das eigentliche Abbuchen erledigt ein Zahlungsdienst (z. B. PayPal).
//  Den Dienst bekommt die Funktion von außen übergeben.
//  Dadurch kann ein Test statt des echten Dienstes eine ATTRAPPE übergeben,
//  und beim Testen wird nie echtes Geld abgebucht.
// =============================================================

// Gibt true zurück, wenn die Zahlung geklappt hat, sonst false.
// Der Zahlungsdienst antwortet mit "ok" oder "abgelehnt".
function bezahlen(betrag, zahlungsdienst) {
  if (betrag <= 0) {
    throw new Error("Betrag muss größer als 0 sein");
  }
  const antwort = zahlungsdienst.abbuchen(betrag);
  return antwort === "ok";
}

module.exports = { bezahlen };
