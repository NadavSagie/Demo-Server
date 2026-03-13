import type { Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async getSuccessMessage() {
    return this.page.locator('.complete-header').textContent();
  }

  async getSuccessText() {
    return this.page.locator('.complete-text').textContent();
  }

  async backHome() {
    await this.page.click('#back-to-products');
  }
}