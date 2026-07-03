import { BasePage } from "./BasePage.js";

/**
 * CheckoutPage encapsulates checkout step actions and locators.
 */
export class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);

    // Page locators
    this.firstNameInput = this.page.getByPlaceholder("First Name");
    this.lastNameInput = this.page.getByPlaceholder("Last Name");
    this.postalCodeInput = this.page.getByPlaceholder("Zip/Postal Code");
    this.continueButton = this.page.getByRole("button", { name: "Continue" });
    this.finishButton = this.page.getByRole("button", { name: "Finish" });
    this.orderCompleteTitle = this.page.getByRole("heading", {
      name: "Thank you for your order!",
    });
  }

  /**
   * Fill the checkout form with customer details.
   */
  async fillCustomerInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }
}
