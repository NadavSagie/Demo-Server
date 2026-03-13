import type { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async startCheckout() {
    await this.page.click('#checkout');
  }

  async continueShopping() {
    await this.page.click('#continue-shopping');
  }

  async removeItem(productName: string) {
    const item = this.page.locator('.cart_item').filter({ hasText: productName });
    await item.getByRole('button', { name: /Remove/i }).click();
  }

  async getCartItemsCount() {
    return this.page.locator('.cart_item').count();
  }

  async getCartItemNames() {
    return this.page.locator('.inventory_item_name').allTextContents();
  }
}