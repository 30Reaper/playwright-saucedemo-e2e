import { BasePage } from "./BasePage.js";
import { CartPage } from "./CartPage.js";

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);

    // Page locators
    this.inventoryTitle = this.page.locator(".title");
    this.cartBadge = this.page.locator(".shopping_cart_badge");
    this.cartLink = this.page.locator("a.shopping_cart_link");
    this.backpackAddButton = this.page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]',
    );
  }

  async addBackpackToCart() {
    await this.backpackAddButton.click();
  }

  /**
   * Opens the cart page and returns its page object.
   */
  async openCart() {
    await this.cartLink.click();
    return new CartPage(this.page);
  }
}
