// Musterlösung zu Aufgabe 9: Integrationstest für mehrere Module zusammen
//
// kassieren() benutzt warenkorbSumme, rabattAnwenden, versandkosten und bezahlen.
// Alle diese Module sind ECHT. Nur die Bank ist eine Attrappe (wie in der Bonusaufgabe),
// damit nie echtes Geld abgebucht wird.
const { kassieren } = require("../server/kasse");

// Kleine Hilfsfunktion: eine Bank-Attrappe, die immer "ok" sagt
function bankDieZahlt() {
  return { abbuchen: jest.fn().mockReturnValue("ok") };
}

test("2 Kaffee: 14 Euro plus 4.95 Euro Versand", () => {
  const bank = bankDieZahlt();

  const ergebnis = kassieren({ kaffee: 2 }, bank);

  expect(ergebnis).toEqual({
    zwischensumme: 14,
    rabatt: 0,
    versand: 4.95,
    gesamt: 18.95,
    bezahlt: true,
  });
  // Bei der Bank kommt der Betrag MIT Versand an
  expect(bank.abbuchen).toHaveBeenCalledWith(18.95);
});

test("Ab 50 Euro gibt es Rabatt UND kostenlosen Versand", () => {
  // 8 * 7 = 56 Euro  ->  10 % Rabatt = 5.60  ->  50.40, Versand 0
  const ergebnis = kassieren({ kaffee: 8 }, bankDieZahlt());

  expect(ergebnis.rabatt).toBe(5.6);
  expect(ergebnis.versand).toBe(0);
  expect(ergebnis.gesamt).toBe(50.4);
});

test("Genau 50 Euro: Rabatt und kostenloser Versand greifen beide", () => {
  // 7 * 7 + 2 * 0.50 = 50 Euro  ->  45 Euro, Versand 0
  // Mit den Fehlern aus Aufgabe 3 und 6 käme hier 50 heraus.
  const ergebnis = kassieren({ kaffee: 7, apfel: 2 }, bankDieZahlt());

  expect(ergebnis.gesamt).toBe(45);
});

test("Lehnt die Bank ab, ist die Bestellung nicht bezahlt", () => {
  const bank = { abbuchen: jest.fn().mockReturnValue("abgelehnt") };

  expect(kassieren({ brot: 1 }, bank).bezahlt).toBe(false);
});

test.each([
  ["leerer Warenkorb", {}],
  ["unbekanntes Produkt", { banane: 1 }],
  ["Menge 0", { brot: 0 }],
])("Fehler (%s): es wird gar nicht erst abgebucht", (_name, warenkorb) => {
  const bank = bankDieZahlt();

  expect(() => kassieren(warenkorb, bank)).toThrow();
  expect(bank.abbuchen).not.toHaveBeenCalled();
});
