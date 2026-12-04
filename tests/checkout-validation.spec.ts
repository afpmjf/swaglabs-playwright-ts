import { test, expect } from '../fixtures/base-test';

test.describe('Checkout form validation', () => {
  test.beforeEach(async ({ inventory, cart }) => {
    await inventory.goto();
    await inventory.addProductToCart('Sauce Labs Backpack');
    await inventory.goToCart();
    await cart.proceedToCheckout();
  });

  const cases = [
    { name: 'first name', data: { firstName: '', lastName: 'Doe', postalCode: '12345' }, error: 'Error: First Name is required' },
    { name: 'last name', data: { firstName: 'John', lastName: '', postalCode: '12345' }, error: 'Error: Last Name is required' },
    { name: 'postal code', data: { firstName: 'John', lastName: 'Doe', postalCode: '' }, error: 'Error: Postal Code is required' },
  ];

  for (const { name, data, error } of cases) {
    test(`Checkout requires ${name}`, async ({ page, checkoutInformation }) => {
      await checkoutInformation.fillCheckoutInformation(data);
      await checkoutInformation.continue();

      await expect(page.locator('[data-test="error"]')).toHaveText(error);
      await expect(page).toHaveURL(/checkout-step-one/);
    });
  }
});
