// Musterlösung zur Bonusaufgabe: eine Attrappe (Mock) statt echtem Zahlungsdienst
const { bezahlen } = require("../src/zahlung");

test("Zahlung klappt, wenn der Dienst 'ok' sagt", () => {
  // Attrappe bauen: abbuchen() antwortet immer mit "ok"
  const fakeDienst = { abbuchen: jest.fn().mockReturnValue("ok") };

  const ergebnis = bezahlen(49, fakeDienst);

  expect(ergebnis).toBe(true);
});

test("Zahlung klappt nicht, wenn der Dienst ablehnt", () => {
  const fakeDienst = { abbuchen: jest.fn().mockReturnValue("abgelehnt") };

  const ergebnis = bezahlen(49, fakeDienst);

  expect(ergebnis).toBe(false);
});
