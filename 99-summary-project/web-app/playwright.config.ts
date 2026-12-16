import { defineConfig, devices } from "@playwright/test";

// Port der App. Standard 3000, änderbar z. B. mit  PORT=3100 npm run test:e2e
const PORT = process.env.PORT ?? "3000";

// Playwright-Konfiguration für die End-to-End-Tests (E2E)
// Ausführen: npm run test:e2e
export default defineConfig({
  // Hier liegen die E2E-Tests
  testDir: "./e2e",

  // Vor den Tests: Postgres-Container starten und Testbenutzer anlegen (Seed)
  // Läuft auch im UI-Modus (npm run test:e2e:ui), siehe e2e/global-setup.ts
  globalSetup: "./e2e/global-setup.ts",
  // Danach: Container herunterfahren und Daten löschen, auch bei Strg+C
  // (siehe e2e/global-teardown.ts)
  globalTeardown: "./e2e/global-teardown.ts",

  // In der Pipeline (CI) einen fehlgeschlagenen Test 2x wiederholen,
  // lokal nicht, damit du Fehler sofort siehst
  retries: process.env.CI ? 2 : 0,

  // HTML-Bericht: npx playwright show-report
  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    // Damit reicht in den Tests page.goto("/") statt der ganzen Adresse
    baseURL: `http://localhost:${PORT}`,
    // Bei einem fehlgeschlagenen Versuch eine "Aufzeichnung" (Trace) speichern
    trace: "retain-on-failure",
  },

  // Playwright startet die App selbst, bevor die Tests losgehen.
  // Läuft "npm run dev" schon, wird dieser Server einfach mitbenutzt.
  webServer: {
    command: `npm run dev -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },

  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
});
