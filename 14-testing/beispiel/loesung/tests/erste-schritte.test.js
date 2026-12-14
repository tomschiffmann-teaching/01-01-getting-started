// =============================================================
//  Dein erster Test mit Jest
// =============================================================
//
//  So findet Jest einen Test:
//    - Die Datei endet auf  .test.js
//    - Jeder Test steht in  test("Beschreibung", () => { ... });
//    - Geprüft wird mit     expect(ergebnis).toBe(erwartet);
// =============================================================

// Die Funktionen holen, die wir testen wollen:
const { preisVon, warenkorbSumme } = require("../src/warenkorb");

test("Brot kostet 2 Euro", () => {
  expect(preisVon("brot")).toBe(2);
});

test("2 Kaffee kosten zusammen 14 Euro", () => {
  // 1. Vorbereiten: ein Warenkorb mit 2 Kaffee
  const warenkorb = { kaffee: 2 };

  // 2. Ausführen: die Funktion aufrufen
  const ergebnis = warenkorbSumme(warenkorb);

  // 3. Prüfen: stimmt das Ergebnis?
  expect(ergebnis).toBe(14);
});
