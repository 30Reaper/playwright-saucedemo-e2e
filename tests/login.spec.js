import { test, expect } from "@playwright/test";

import { LoginPage } from "../pages/LoginPage.js";
import { users } from "../fixtures/users.js";
import { messages } from "../fixtures/messages.js";

test.describe("Login", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("should login successfully with standard_user credentials", async ({
    page,
  }) => {
    const { username, password } = users.standard;
    const inventoryPage = await loginPage.login(username, password);

    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.inventoryTitle).toBeVisible();
  });

  test("should display an error for invalid login credentials", async ({
    page,
  }) => {
    await loginPage.fillUsername(users.invalid.username);
    await loginPage.fillPassword(users.invalid.password);
    await loginPage.clickLoginButton();

    await expect(loginPage.errorMessage).toHaveText(
      messages.invalidCredentials,
    );
    await expect(page).toHaveURL("https://www.saucedemo.com/");
  });

  test("should block a locked out user from logging in", async ({ page }) => {
    await loginPage.fillUsername(users.locked.username);
    await loginPage.fillPassword(users.locked.password);
    await loginPage.clickLoginButton();

    await expect(loginPage.errorMessage).toHaveText(messages.lockedUser);
    await expect(page).toHaveURL("https://www.saucedemo.com/");
  });
});
