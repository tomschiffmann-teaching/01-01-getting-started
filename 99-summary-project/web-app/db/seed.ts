// Seed-Skript für die Web-App
//
// Was passiert hier?
//   1. Verbindung zur Datenbank aufbauen
//   2. Alle Tabellen aus den Sequelize-Models (lib/models) löschen und neu anlegen
//   3. Die Testbenutzer einfügen, Passwörter als bcrypt-Hash
//
// Aufruf (im Ordner web-app):  npm run db:seed
// Die E2E-Tests rufen das Skript selbst auf, auch im UI-Modus (e2e/global-setup.ts).

import bcrypt from "bcryptjs";
import { sequelize, Benutzer } from "../lib/models";

// Diese Benutzer gibt es nach dem Seed. Die E2E-Tests melden sich damit an.
const BENUTZER = [
  { username: "max", passwort: "geheim123", anzeigename: "Max Mustermann" },
  { username: "anna", passwort: "passwort456", anzeigename: "Anna Schmidt" },
];

async function main() {
  try {
    await sequelize.authenticate();
  } catch (fehler) {
    console.error("❌ Keine Verbindung zur Datenbank:", (fehler as Error).message);
    console.error("   Läuft der Container? -> npm run db:start");
    process.exit(1);
  }

  // force: true = vorhandene Tabellen löschen und nach den Models neu anlegen
  await sequelize.sync({ force: true });
  console.log("✅ Tabellen aus den Models neu angelegt");

  for (const b of BENUTZER) {
    await Benutzer.create({
      username: b.username,
      passwortHash: await bcrypt.hash(b.passwort, 10),
      anzeigename: b.anzeigename,
    });
    console.log(`✅ Benutzer angelegt: ${b.username} / ${b.passwort}`);
  }
}

main()
  .catch((fehler) => {
    console.error("❌ Seed fehlgeschlagen:", fehler.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
