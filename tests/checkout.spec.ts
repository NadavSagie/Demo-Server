import { test, expect } from '@playwright/test';
import { LoginPage, InventoryPage, CartPage, CheckoutStepOnePage, CheckoutStepTwoPage, CheckoutCompletePage } from '../pages';

const STANDARD_USER = 'standard_user';
const STANDARD_PASS = 'secret_sauce';

const PRODUCTS_TO_BUY = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

test.describe('Sauce Demo checkout flow', () => {
  test('login with standard_user works', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(STANDARD_USER, STANDARD_PASS);

    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('complete a purchase from cart to order confirmation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutStepOne = new CheckoutStepOnePage(page);
    const checkoutStepTwo = new CheckoutStepTwoPage(page);
    const checkoutComplete = new CheckoutCompletePage(page);

    await loginPage.goto();
    await loginPage.login(STANDARD_USER, STANDARD_PASS);

    for (const product of PRODUCTS_TO_BUY) {
      await inventoryPage.addProductToCart(product);
    }

    await inventoryPage.openCart();
    await expect(page.locator('.shopping_cart_badge')).toHaveText(String(PRODUCTS_TO_BUY.length));

    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(PRODUCTS_TO_BUY.length);

    await cartPage.startCheckout();
    await checkoutStepOne.fillCheckoutInformation('Test', 'User', '12345');

    // Verify overview shows the same number of items.
    await expect(page.locator('.cart_item')).toHaveCount(PRODUCTS_TO_BUY.length);

    await checkoutStepTwo.finishCheckout();

    await expect(page.locator('.complete-header')).toHaveText(/thank you for your order/i);
  });
});
