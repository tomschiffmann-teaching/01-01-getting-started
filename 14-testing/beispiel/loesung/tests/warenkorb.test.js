// Musterlösung zu den Aufgaben 2 bis 5
const { preisVon, warenkorbSumme, rabattAnwenden } = require("../src/warenkorb");

// ----- Aufgabe 2: eigene Tests schreiben -------------------------------------

test("Käse kostet 4.50 Euro", () => {
  expect(preisVon("kaese")).toBe(4.5);
});

test("Warenkorb mit mehreren Produkten", () => {
  // 2 * 7 + 1 * 4.50 + 3 * 2 = 24.50
  expect(warenkorbSumme({ kaffee: 2, kaese: 1, brot: 3 })).toBe(24.5);
});

test("Leerer Warenkorb kostet nichts", () => {
  expect(warenkorbSumme({})).toBe(0);
});

test("Kein Rabatt bei 20 Euro", () => {
  expect(rabattAnwenden(20)).toBe(20);
});

test("10 % Rabatt bei 60 Euro", () => {
  expect(rabattAnwenden(60)).toBe(54);
});

test("4 Äpfel und 1 Milch kosten 3.20 Euro", () => {
  // 4 * 0.50 + 1 * 1.20 = 3.20
  expect(warenkorbSumme({ apfel: 4, milch: 1 })).toBe(3.2);
});

// ----- Aufgabe 3: der Test, der den Fehler findet ------------------------------

test("Rabatt gibt es auch bei GENAU 50 Euro", () => {
  expect(rabattAnwenden(50)).toBe(45);
});

// ----- Aufgabe 4: Fehler erwarten mit toThrow ----------------------------------

test("Unbekanntes Produkt wirft einen Fehler", () => {
  expect(() => preisVon("banane")).toThrow();
});

test("Pizza gibt es nicht und wirft einen Fehler", () => {
  expect(() => preisVon("pizza")).toThrow();
});

test("Menge 0 wirft einen Fehler", () => {
  expect(() => warenkorbSumme({ brot: 0 })).toThrow();
});

// ----- Aufgabe 5: viele Fälle mit test.each ------------------------------------

test.each([
  [20, 20], //     deutlich unter der Grenze
  [49.99, 49.99], // knapp darunter
  [50, 45], //     genau auf der Grenze  <- hier steckte der Fehler
  [50.01, 45.01], // knapp darüber
  [100, 90], //    deutlich darüber
  [0, 0], //       nichts gekauft
  [200, 180], //   200 - 20
])("Rabatt: aus %p Euro werden %p Euro", (summe, erwartet) => {
  expect(rabattAnwenden(summe)).toBe(erwartet);
});
