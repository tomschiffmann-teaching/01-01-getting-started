// =============================================================
//  Hilfsdatei für die Integrationstests (kein Test, nur Werkzeug)
// =============================================================
//
//  starteTestServer() startet die Shop-API auf einem freien Port
//  und gibt zurück:
//    shop.url        -> z. B. "http://localhost:53124"
//    shop.stoppen()  -> fährt den Server wieder herunter
// =============================================================

const { erstelleServer } = require("../server/server");

async function starteTestServer() {
  const server = erstelleServer();
  // Port 0 heißt: "Betriebssystem, such mir einen freien Port aus".
  await new Promise((fertig) => server.listen(0, fertig));

  return {
    url: `http://localhost:${server.address().port}`,
    stoppen: () => new Promise((fertig) => server.close(fertig)),
  };
}

module.exports = { starteTestServer };
