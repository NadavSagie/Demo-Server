import type { Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: /Add to cart/i }).click();
  }

  async removeProductFromCart(productName: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: /Remove/i }).click();
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }

  async getCartBadgeCount(): Promise<number> {
    const badge = this.page.locator('.shopping_cart_badge');
    if (await badge.count() === 0) return 0;
    return Number(await badge.innerText());
  }

  async sortProducts(option: string) {
    await this.page.selectOption('.product_sort_container', option);
  }

  async getProductNames() {
    return this.page.locator('.inventory_item_name').allTextContents();
  }
}