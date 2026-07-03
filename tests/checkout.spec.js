import { test, expect } from "@playwright/test";

import { LoginPage } from "../pages/LoginPage.js";
import { InventoryPage } from "../pages/InventoryPage.js";
import { CartPage } from "../pages/CartPage.js";
import { CheckoutPage } from "../pages/CheckoutPage.js";
import { users } from "../fixtures/users.js";

test.describe("Checkout", () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
    inventoryPage = await loginPage.login(
      users.standard.username,
      users.standard.password,
    );
  });

  test("should complete checkout successfully for Sauce Labs Backpack", async () => {
    await inventoryPage.addBackpackToCart();
    const cartPage = await inventoryPage.openCart();
    const checkoutPage = await cartPage.openCheckout();

    await checkoutPage.fillCustomerInformation("First", "Last", "12345");
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    await expect(checkoutPage.orderCompleteTitle).toBeVisible();
  });
});
