import { execSync } from "node:child_process";

// =============================================================
//  Globales Aufräumen: Container herunterfahren und Daten löschen
// =============================================================
//
//  Wann genau?
//    - npm run test:e2e     -> am Ende des Laufs, auch bei roten Tests
//                              und wenn du mit Strg+C abbrichst
//    - npm run test:e2e:ui  -> wenn du das UI-Fenster schließt (oder Strg+C)
//
//  "-v" löscht auch das Volume, damit keine Testdaten (z. B. Sessions) liegen bleiben.
//
//  Datenbank für die Entwicklung danach wieder starten:
//    npm run db:start && npm run db:seed
// =============================================================

export default function globalTeardown() {
  execSync("docker compose down -v", { stdio: "inherit" });
}
