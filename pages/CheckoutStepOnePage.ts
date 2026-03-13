import type { Page } from '@playwright/test';

export class CheckoutStepOnePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', postalCode);
    await this.page.click('#continue');
  }

  async cancelCheckout() {
    await this.page.click('#cancel');
  }

  async getErrorMessage() {
    return this.page.locator('[data-test="error"]').textContent();
  }
}