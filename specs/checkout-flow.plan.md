# Checkout Flow Test Plan

## Overview
This plan covers the **critical checkout flow** against the Sauce Demo app (https://www.saucedemo.com). It validates that a user can log in, add items to their cart, complete checkout, and see a confirmation.

## Goals
- Verify that valid login credentials allow access to the product catalog.
- Verify items can be added to and removed from the cart.
- Verify the checkout process accepts user information and completes an order.
- Verify the final confirmation page displays expected success message.

---

## Test Suite: Checkout Flow

### 1) Login
- **Precondition**: User is on the login page.
- **Steps**:
  1. Fill in username: `standard_user`
  2. Fill in password: `secret_sauce`
  3. Click the login button.
- **Expectations**:
  - User lands on the inventory page.
  - Inventory list is visible.

### 2) Add items to cart
- **Precondition**: User is authenticated and on the inventory page.
- **Steps**:
  1. Add two distinct products to the cart.
  2. Click the cart icon.
- **Expectations**:
  - Cart badge shows `2`.
  - Cart page lists the two selected products.

### 3) Checkout information
- **Precondition**: User is on the cart page with items.
- **Steps**:
  1. Click `Checkout`.
  2. Fill in first name: `Test`
  3. Fill in last name: `User`
  4. Fill in postal code: `12345`
  5. Click `Continue`.
- **Expectations**:
  - Checkout overview page displays the selected items.
  - Subtotal / total summary is visible.

### 4) Complete purchase
- **Precondition**: User is on the checkout overview page.
- **Steps**:
  1. Click `Finish`.
- **Expectations**:
  - User lands on the checkout complete page.
  - A “THANK YOU FOR YOUR ORDER” message is displayed.

---

## Notes
- Tests should be resilient to timing variances (use Playwright waits/assertions).
- The tests should work against the stable `standard_user` account provided by Sauce Demo.
