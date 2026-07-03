import { test, expect } from "@playwright/test";

import { LoginPage } from "../pages/LoginPage.js";
import { InventoryPage } from "../pages/InventoryPage.js";
import { CartPage } from "../pages/CartPage.js";
import { users } from "../fixtures/users.js";

test.describe("Cart", () => {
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

  test("should add Sauce Labs Backpack to the cart", async () => {
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

    const cartPage = await inventoryPage.openCart();
    await expect(cartPage.cartItems).toContainText("Sauce Labs Backpack");
    await expect(cartPage.cartItems).toHaveCount(1);
  });

  test("should remove product from the cart and leave it empty", async () => {
    await inventoryPage.addBackpackToCart();
    const cartPage = await inventoryPage.openCart();

    await cartPage.removeBackpack();
    await expect(cartPage.cartItems).toHaveCount(0);
  });
});
