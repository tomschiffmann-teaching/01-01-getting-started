import { test, expect, type Page } from "@playwright/test";

// =============================================================
//  End-to-End-Tests (E2E) für Login und Profil
// =============================================================
//
//  Playwright steuert einen echten Browser. Dahinter läuft alles echt:
//    Browser -> Next.js-Seite -> /api/login (Server) -> Postgres (Docker)
//
//  Die Testbenutzer legt das Seed-Skript db/seed.ts an (mit Sequelize),
//  bevor die Tests starten, auch im UI-Modus (siehe e2e/global-setup.ts).
// =============================================================

const MAX = { username: "max", passwort: "geheim123", name: "Max Mustermann" };
const ANNA = {
  username: "anna",
  passwort: "passwort456",
  name: "Anna Schmidt",
};

// Hilfsfunktion: Login-Formular ausfüllen und abschicken
async function einloggen(page: Page, username: string, passwort: string) {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill(passwort);
  await page.getByRole("button", { name: "Login" }).click();
}

test.describe("Login-Seite", () => {
  test("zeigt Username, Passwort und Login-Button", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByPlaceholder("Username")).toBeVisible();
    await expect(page.getByPlaceholder("Password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("das Passwort wird beim Tippen verdeckt", async ({ page }) => {
    await page.goto("/");
    const passwort = page.getByPlaceholder("Password");

    await passwort.fill("geheim123");

    await expect(passwort).toHaveAttribute("type", "password");
  });

  test("Login mit richtigen Daten öffnet das Profil", async ({ page }) => {
    // Vorbereiten + Ausführen
    await einloggen(page, MAX.username, MAX.passwort);

    // Prüfen: Profilseite mit dem Namen AUS DER DATENBANK
    await expect(page).toHaveURL("/profile");
    await expect(
      page.getByRole("heading", { name: `Willkommen, ${MAX.name}` }),
    ).toBeVisible();
  });

  test("ein zweiter Benutzer aus dem Seed kann sich ebenfalls anmelden", async ({
    page,
  }) => {
    await einloggen(page, ANNA.username, ANNA.passwort);

    await expect(
      page.getByRole("heading", { name: `Willkommen, ${ANNA.name}` }),
    ).toBeVisible();
  });

  test("falsches Passwort zeigt eine Fehlermeldung", async ({ page }) => {
    await einloggen(page, MAX.username, "falsch");

    await expect(
      page.getByText("Benutzername oder Passwort falsch"),
    ).toBeVisible();
    // Wir bleiben auf der Login-Seite
    await expect(page).toHaveURL("/");
  });

  test("unbekannter Benutzer zeigt dieselbe Fehlermeldung", async ({
    page,
  }) => {
    await einloggen(page, "gibtesnicht", "egal");

    await expect(
      page.getByText("Benutzername oder Passwort falsch"),
    ).toBeVisible();
  });

  test("leere Felder zeigen einen Hinweis", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(
      page.getByText("Bitte Benutzername und Passwort eingeben"),
    ).toBeVisible();
  });
});

test.describe("Profil-Seite", () => {
  test("ist ohne Login nicht erreichbar", async ({ page }) => {
    await page.goto("/profile");

    // Der Server leitet zur Login-Seite um
    await expect(page).toHaveURL("/");
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("Logout meldet ab: danach ist das Profil wieder gesperrt", async ({
    page,
  }) => {
    await einloggen(page, MAX.username, MAX.passwort);
    await expect(page).toHaveURL("/profile");

    await page.getByRole("button", { name: "Logout" }).click();
    await expect(page).toHaveURL("/");

    // Direkt wieder /profile aufrufen: Die Session ist gelöscht -> Umleitung
    await page.goto("/profile");
    await expect(page).toHaveURL("/");
  });
});
