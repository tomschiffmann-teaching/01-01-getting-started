// =============================================================
//  Die Shop-API: ein kleiner Webserver (Aufgabe 10)
// =============================================================
//
//  Starten:  npm start   ->  http://localhost:3014/api/produkte
//
//  Adressen (Endpunkte):
//    GET  /api/produkte          -> Liste aller Produkte mit Preis
//    POST /api/bestellungen      -> Bestellung aufgeben, z. B. { "warenkorb": { "kaffee": 2 } }
//                                   201 = gespeichert, 400 = falsche Eingabe, 402 = Zahlung abgelehnt
//    GET  /api/bestellungen/1    -> eine gespeicherte Bestellung lesen (404, wenn es sie nicht gibt)
// =============================================================

const http = require("node:http");
const { PREISE } = require("../src/warenkorb");
const { kassieren } = require("./kasse");
const { bestellungSpeichern, bestellungFinden } = require("./datenbank");

// Eine Test-Bank ("Sandbox"): bucht kein echtes Geld ab.
// Sie lehnt alles über 100 Euro ab, damit man auch den Fehlerfall ausprobieren kann.
const testBank = {
  abbuchen(betrag) {
    return betrag > 100 ? "abgelehnt" : "ok";
  },
};

function sendeJson(antwort, status, daten) {
  antwort.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  antwort.end(JSON.stringify(daten));
}

// Liest den mitgeschickten JSON-Text einer Anfrage ein.
function leseJson(anfrage) {
  return new Promise((resolve, reject) => {
    let text = "";
    anfrage.on("data", (stueck) => (text += stueck));
    anfrage.on("end", () => {
      try {
        resolve(JSON.parse(text || "{}"));
      } catch (fehler) {
        reject(fehler);
      }
    });
    anfrage.on("error", reject);
  });
}

async function bearbeiten(anfrage, antwort) {
  if (anfrage.method === "GET" && anfrage.url === "/api/produkte") {
    const produkte = Object.keys(PREISE).map((name) => ({ name, preis: PREISE[name] }));
    return sendeJson(antwort, 200, produkte);
  }

  if (anfrage.method === "POST" && anfrage.url === "/api/bestellungen") {
    let daten;
    try {
      daten = await leseJson(anfrage);
    } catch {
      return sendeJson(antwort, 400, { fehler: "Ungültiges JSON" });
    }

    const warenkorb = daten.warenkorb || {};
    let ergebnis;
    try {
      ergebnis = kassieren(warenkorb, testBank);
    } catch (fehler) {
      return sendeJson(antwort, 400, { fehler: fehler.message });
    }

    if (!ergebnis.bezahlt) {
      return sendeJson(antwort, 402, { fehler: "Zahlung abgelehnt" });
    }

    const { bezahlt, ...preise } = ergebnis;
    const bestellung = bestellungSpeichern({ warenkorb, ...preise });
    return sendeJson(antwort, 201, bestellung);
  }

  const treffer = anfrage.url.match(/^\/api\/bestellungen\/(\d+)$/);
  if (anfrage.method === "GET" && treffer) {
    const bestellung = bestellungFinden(Number(treffer[1]));
    if (!bestellung) {
      return sendeJson(antwort, 404, { fehler: "Bestellung nicht gefunden" });
    }
    return sendeJson(antwort, 200, bestellung);
  }

  sendeJson(antwort, 404, { fehler: "Diese Adresse gibt es nicht" });
}

// Baut den Server, startet ihn aber noch nicht. So können Tests ihn selbst starten.
function erstelleServer() {
  return http.createServer((anfrage, antwort) => {
    bearbeiten(anfrage, antwort).catch(() => sendeJson(antwort, 500, { fehler: "Serverfehler" }));
  });
}

// Nur wenn die Datei direkt mit "node server/server.js" gestartet wird:
if (require.main === module) {
  const port = process.env.PORT || 3014;
  erstelleServer().listen(port, () => {
    console.log(`Shop-API läuft auf http://localhost:${port}/api/produkte`);
  });
}

module.exports = { erstelleServer };
