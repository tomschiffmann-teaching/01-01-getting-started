import { execSync } from "node:child_process";

// =============================================================
//  Globales Setup: läuft EINMAL, bevor Tests starten
// =============================================================
//
//  1. Postgres-Container starten (passiert nichts, wenn er schon läuft)
//  2. Seed: Tabellen aus den Sequelize-Models neu anlegen und Testbenutzer einfügen
//
//  Wann genau?
//    - npm run test:e2e     -> vor jedem Testlauf
//    - npm run test:e2e:ui  -> einmal beim Öffnen des UI-Fensters
//                              (danach kannst du beliebig oft auf ▶ klicken)
//
//  Warum kein Setup-PROJEKT (datenbank.setup.ts) mehr?
//    Im UI-Modus ist beim ersten Öffnen nur das ERSTE Projekt angehakt. Das war
//    das Seed-Projekt, deshalb stand links nur der Seed. Und Abhängigkeiten
//    ("dependencies") laufen im UI-Modus nur, wenn ihr Projekt auch angehakt ist.
//    globalSetup läuft dagegen immer, im Terminal und im UI-Modus.
//
//  Aufgeräumt wird in e2e/global-teardown.ts.
// =============================================================

export default function globalSetup() {
  execSync("npm run db:start", { stdio: "inherit" });
  execSync("npm run db:seed", { stdio: "inherit" });
}
