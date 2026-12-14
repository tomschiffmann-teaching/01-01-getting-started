// Musterlösung zu Aufgabe 10: Integrationstest Webserver + Kasse + Datenbank
const { starteTestServer } = require("./testserver");
const { bestellungFinden, alleBestellungen, datenbankLeeren } = require("../server/datenbank");

let shop;

beforeAll(async () => {
  shop = await starteTestServer();
});

afterAll(async () => {
  await shop.stoppen();
});

beforeEach(() => {
  datenbankLeeren();
});

// Hilfsfunktion, damit die Tests kurz bleiben
function bestellen(warenkorb) {
  return fetch(`${shop.url}/api/bestellungen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ warenkorb }),
  });
}

test("Bestellung über die API wird mit dem richtigen Preis gespeichert", async () => {
  const antwort = await bestellen({ kaffee: 2 });

  expect(antwort.status).toBe(201);
  const bestellung = await antwort.json();
  expect(bestellung.gesamt).toBe(18.95);

  // Liegt sie wirklich mit diesem Preis in der Datenbank?
  expect(bestellungFinden(bestellung.id).gesamt).toBe(18.95);
});

test("Eine gespeicherte Bestellung kann wieder abgerufen werden", async () => {
  const neu = await (await bestellen({ brot: 1, milch: 2 })).json();

  const antwort = await fetch(`${shop.url}/api/bestellungen/${neu.id}`);

  expect(antwort.status).toBe(200);
  expect(await antwort.json()).toEqual(neu);
});

test("Unbekanntes Produkt: 400 und NICHTS wird gespeichert", async () => {
  const antwort = await bestellen({ banane: 1 });

  expect(antwort.status).toBe(400);
  expect((await antwort.json()).fehler).toContain("Unbekanntes Produkt");
  expect(alleBestellungen()).toHaveLength(0);
});

test("Zahlung abgelehnt (über 100 Euro): 402 und NICHTS wird gespeichert", async () => {
  // 20 * 7 = 140 Euro  ->  mit Rabatt 126 Euro  ->  die Test-Bank lehnt ab
  const antwort = await bestellen({ kaffee: 20 });

  expect(antwort.status).toBe(402);
  expect(alleBestellungen()).toHaveLength(0);
});

test("Bestellung, die es nicht gibt: 404", async () => {
  const antwort = await fetch(`${shop.url}/api/bestellungen/999`);

  expect(antwort.status).toBe(404);
});

test("Zwei Bestellungen bekommen unterschiedliche Bestellnummern", async () => {
  const erste = await (await bestellen({ apfel: 1 })).json();
  const zweite = await (await bestellen({ apfel: 1 })).json();

  expect(zweite.id).not.toBe(erste.id);
  expect(alleBestellungen()).toHaveLength(2);
});
