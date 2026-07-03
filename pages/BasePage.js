/**
 * BasePage contains shared page actions and helpers.
 * All page objects should extend this class.
 */
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a path relative to the base URL.
   * @param {string} path
   */
  async navigate(path = "/") {
    await this.page.goto(path);
  }

  async getTitle() {
    return await this.page.title();
  }

  async reload() {
    await this.page.reload();
  }
}
