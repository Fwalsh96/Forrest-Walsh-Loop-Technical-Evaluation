import { Page, Locator } from '@playwright/test';

export class CommonActions {
  constructor(protected page: Page) {}

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async clickElement(locator: Locator) {
    await locator.click();
  }

  async enterText(locator: Locator, text: string) {
    await locator.fill(text);
  }

  async getText(locator: Locator) {
    return await locator.innerText();
  }

  async clearText(locator: Locator) {
    return await locator.clear();
  }
}