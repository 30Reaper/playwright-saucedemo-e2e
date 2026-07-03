import { BasePage } from "./BasePage.js";
import { InventoryPage } from "./InventoryPage.js";

/**
 * LoginPage encapsulates the login page actions and locators.
 */
export class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Page locators
    this.usernameInput = this.page.getByPlaceholder("Username");
    this.passwordInput = this.page.getByPlaceholder("Password");
    this.errorMessage = this.page.getByText("Epic sadface", { exact: false });

    // Buttons
    this.loginBtn = this.page.getByRole("button", {
      name: "Login",
    });
  }

  async open() {
    await this.navigate();
  }

  /**
   * Fill login credentials.
   * @param {string} username
   */
  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.loginBtn.click();
  }

  async login(username, password) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
    return new InventoryPage(this.page);
  }

  /**
   * Returns the current error message text.
   */
  async getErrorMessage() {
    return await this.errorMessage.innerText();
  }
}
