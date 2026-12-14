import { defineConfig, devices } from "@playwright/test";

// Playwright-Konfiguration für die End-to-End-Tests (E2E)
// Ausführen: npm run test:e2e
export default defineConfig({
  // Hier liegen die E2E-Tests
  testDir: "./e2e",

  // In der Pipeline (CI) einen fehlgeschlagenen Test 2x wiederholen,
  // lokal nicht, damit du Fehler sofort siehst
  retries: process.env.CI ? 2 : 0,

  // HTML-Bericht: npx playwright show-report
  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    // Damit reicht in den Tests page.goto("/") statt der ganzen Adresse
    baseURL: "http://localhost:3000",
    // Bei einem fehlgeschlagenen Versuch eine "Aufzeichnung" (Trace) speichern
    trace: "retain-on-failure",
  },

  // Playwright startet die App selbst, bevor die Tests losgehen.
  // Läuft "npm run dev" schon, wird dieser Server einfach mitbenutzt.
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },

  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
});
