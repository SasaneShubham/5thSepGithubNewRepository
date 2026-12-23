// pages/BasePage.js  — VERSION 1 (just shared waits, no logging yet)
import { ROUTES } from "../utils/constants";
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  _resolve(locator) {
    return typeof locator === "string" ? this.page.locator(locator) : locator;
  }

  async goto(path = "/") {
    await this.page.goto(path);
    

}

  getUrl() {
    return this.page.url();
  }

  // Safe click: wait until visible, THEN click
  async click(locator) {
    const element = this._resolve(locator);
    await element.waitFor({ state: "visible" });
    await element.click();
  }

  // Safe fill: wait until visible, THEN type
  async fill(locator, text) {
    const element = this._resolve(locator);
    await element.waitFor({ state: "visible" });
    await element.fill(text);
  }

  async getText(locator) {
    const element = this._resolve(locator);
    await element.waitFor({ state: "visible" });
    return (await element.innerText()).trim();
  }
}

export default BasePage;
