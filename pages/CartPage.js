import { BasePage } from "./BasePage.js";
import { CheckoutPage } from "./CheckoutPage.js";

export class CartPage extends BasePage {
  constructor(page) {
    super(page);

    // Page locators
    this.cartItems = this.page.locator(".cart_item");
    this.removeBackpackButton = this.page.locator(
      '[data-test="remove-sauce-labs-backpack"]',
    );
    this.checkoutButton = this.page.locator('[data-test="checkout"]');
  }

  /**
   * Remove the Backpack product from the cart.
   */
  async removeBackpack() {
    await this.removeBackpackButton.click();
  }

  /**
   * Navigate to the checkout step-one page.
   */
  async openCheckout() {
    await this.checkoutButton.click();
    return new CheckoutPage(this.page);
  }
}
