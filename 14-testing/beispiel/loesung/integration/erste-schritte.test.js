// =============================================================
//  Dein erster Integrationstest
// =============================================================
//
//  Ein Unit-Test ruft EINE Funktion direkt auf.
//  Dieser Test startet den ganzen Webserver und schickt ihm echte
//  HTTP-Anfragen, so wie es später eine Webseite oder App tut.
//  Geprüft wird: Arbeiten Server, Kasse und Datenbank zusammen?
// =============================================================

const { starteTestServer } = require("./testserver");
const { bestellungFinden, datenbankLeeren } = require("../server/datenbank");

let shop;

// Einmal vor allen Tests: Server starten
beforeAll(async () => {
  shop = await starteTestServer();
});

// Einmal nach allen Tests: Server stoppen
afterAll(async () => {
  await shop.stoppen();
});

// Vor JEDEM Test: leere Datenbank, damit sich die Tests nicht gegenseitig stören
beforeEach(() => {
  datenbankLeeren();
});

test("GET /api/produkte liefert alle 5 Produkte", async () => {
  // Ausführen: echte HTTP-Anfrage an den Server
  const antwort = await fetch(`${shop.url}/api/produkte`);

  // Prüfen: Statuscode 200 = "OK"
  expect(antwort.status).toBe(200);
  const produkte = await antwort.json();
  expect(produkte).toHaveLength(5);
  expect(produkte).toContainEqual({ name: "brot", preis: 2 });
});

test("Eine Bestellung wird wirklich in der Datenbank gespeichert", async () => {
  // Ausführen: Bestellung über die API aufgeben
  const antwort = await fetch(`${shop.url}/api/bestellungen`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ warenkorb: { brot: 3 } }),
  });

  // Prüfen 1: Der Server meldet 201 = "angelegt"
  expect(antwort.status).toBe(201);
  const bestellung = await antwort.json();

  // Prüfen 2: Ein direkter Blick in die Datenbank, ob sie wirklich dort liegt
  const gespeichert = bestellungFinden(bestellung.id);
  expect(gespeichert).toBeDefined();
  expect(gespeichert.warenkorb).toEqual({ brot: 3 });
});
