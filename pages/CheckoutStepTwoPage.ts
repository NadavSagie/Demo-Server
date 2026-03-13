import type { Page } from '@playwright/test';

export class CheckoutStepTwoPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async finishCheckout() {
    await this.page.click('#finish');
  }

  async cancelCheckout() {
    await this.page.click('#cancel');
  }

  async getItemTotal() {
    const text = await this.page.locator('.summary_subtotal_label').textContent();
    return text?.replace('Item total: $', '') || '0';
  }

  async getTax() {
    const text = await this.page.locator('.summary_tax_label').textContent();
    return text?.replace('Tax: $', '') || '0';
  }

  async getTotal() {
    const text = await this.page.locator('.summary_total_label').textContent();
    return text?.replace('Total: $', '') || '0';
  }

  async getCartItemsCount() {
    return this.page.locator('.cart_item').count();
  }
}