// Musterlösung zu Aufgabe 6 (TDD: diese Tests wurden VOR dem Code geschrieben)
const { versandkosten } = require("../src/versand");

test("Unter 50 Euro kostet der Versand 4.95 Euro", () => {
  expect(versandkosten(20)).toBe(4.95);
});

test("Knapp unter 50 Euro kostet der Versand noch 4.95 Euro", () => {
  expect(versandkosten(49.99)).toBe(4.95);
});

test("Ab 50 Euro ist der Versand kostenlos", () => {
  expect(versandkosten(50)).toBe(0);
});
