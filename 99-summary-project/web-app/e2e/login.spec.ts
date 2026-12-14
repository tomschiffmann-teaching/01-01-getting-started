import { test, expect } from "@playwright/test";

// =============================================================
//  End-to-End-Tests (E2E) für die Login-Seite
// =============================================================
//
//  Playwright steuert einen echten Browser: Seite öffnen, tippen,
//  klicken und prüfen, was der Mensch am Bildschirm sehen würde.
//  Die App läuft dabei komplett, so wie in echt.
// =============================================================

test.describe("Login-Seite", () => {
  // Vor jedem Test: die Startseite öffnen
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("zeigt Username, Passwort und Login-Button", async ({ page }) => {
    await expect(page.getByPlaceholder("Username")).toBeVisible();
    await expect(page.getByPlaceholder("Password")).toBeVisible();
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("das Passwort wird beim Tippen verdeckt", async ({ page }) => {
    const passwort = page.getByPlaceholder("Password");

    await passwort.fill("geheim123");

    // type="password" sorgt für die Punkte statt Klartext
    await expect(passwort).toHaveAttribute("type", "password");
    await expect(passwort).toHaveValue("geheim123");
  });

  test("der Username bleibt nach dem Tippen im Feld stehen", async ({ page }) => {
    const username = page.getByPlaceholder("Username");

    await username.fill("max");

    await expect(username).toHaveValue("max");
  });

  test("Login zeigt die Eingaben im Hinweisfenster und öffnet das Profil", async ({ page }) => {
    // 1. Vorbereiten: Felder ausfüllen
    await page.getByPlaceholder("Username").fill("max");
    await page.getByPlaceholder("Password").fill("geheim123");

    // Das alert()-Fenster abfangen: Text merken und auf "OK" klicken
    let meldung = "";
    page.once("dialog", async (dialog) => {
      meldung = dialog.message();
      await dialog.accept();
    });

    // 2. Ausführen: auf Login klicken
    await page.getByRole("button", { name: "Login" }).click();

    // 3. Prüfen: Wir landen auf /profile ...
    await expect(page).toHaveURL("/profile");
    await expect(page.getByRole("button", { name: "Logout" })).toBeVisible();
    // ... und im Hinweisfenster stand der Username
    expect(meldung).toContain("Username: max");
  });
});

test.describe("Profil-Seite", () => {
  test("Logout führt zurück zur Login-Seite", async ({ page }) => {
    // Direkt auf die Profilseite springen
    await page.goto("/profile");

    // alert("Logging out...") mit OK bestätigen
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Logout" }).click();

    await expect(page).toHaveURL("/");
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("kompletter Ablauf: Login -> Profil -> Logout", async ({ page }) => {
    // Alle Hinweisfenster in diesem Test automatisch bestätigen
    page.on("dialog", (dialog) => dialog.accept());

    await page.goto("/");
    await page.getByPlaceholder("Username").fill("max");
    await page.getByPlaceholder("Password").fill("geheim123");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL("/profile");

    await page.getByRole("button", { name: "Logout" }).click();
    await expect(page).toHaveURL("/");
  });
});
