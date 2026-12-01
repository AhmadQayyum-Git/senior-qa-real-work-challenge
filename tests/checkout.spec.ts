// Implement TC-001 and TC-002 here during your actual live coding session.
// Review docs/test-cases.md before writing the tests.
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ShopPage } from '../pages/ShopPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { user, customer, products } from '../test-data/data';

// Integer cents avoid floating-point rounding errors in price comparisons.
function cents(text: string): number {
  const match = text.match(/\$(\d+)\.(\d{2})\s*$/);

  if (!match) throw new Error(`Unexpected price format: ${text}`);

  return Number(match[1]) * 100 + Number(match[2]);
}
test('TC-001 | Complete end-to-end purchase', async ({ page }) => {
  const login = new LoginPage(page);
  const shop = new ShopPage(page);
  const checkout = new CheckoutPage(page);
  const prices: number[] = [];

  await test.step('1. Sign in and confirm inventory', async () => {
    await login.login(user.username, user.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(shop.title).toHaveText('Products');
  });

   await test.step('2. Add both products and verify the cart badge', async () => {
    for (const product of products) {
      const price = shop.item(product.name)
        .getByTestId('inventory-item-price');

      await expect(price).toBeVisible();
      prices.push(cents(await price.innerText()));

      await shop.add(product.slug);
    }

    await expect(shop.cartBadge).toHaveText('2');
  });

    await test.step('3. Review cart items, quantities and prices', async () => {
    await shop.openCart();

    await expect(shop.title).toHaveText('Your Cart');
    await expect(shop.items).toHaveCount(2);

    for (const [index, product] of products.entries()) {
      const row = shop.item(product.name);

      await expect(row.getByTestId('inventory-item-name'))
        .toHaveText(product.name);

      await expect(row.getByTestId('item-quantity'))
        .toHaveText('1');

      expect(cents(await row.getByTestId('inventory-item-price').innerText()))
        .toBe(prices[index]);
    }
  });

    await test.step('4. Provide valid checkout details', async () => {
    await shop.checkout();

    await expect(checkout.title)
      .toHaveText('Checkout: Your Information');

    await checkout.fillDetails(customer);
    await checkout.continue();

    await expect(page)
      .toHaveURL(/\/checkout-step-two\.html$/);

    await expect(checkout.title)
      .toHaveText('Checkout: Overview');
  });

    await test.step('5. Verify overview items and totals', async () => {
    await expect(shop.items).toHaveCount(2);

    for (const [index, product] of products.entries()) {
      const row = shop.item(product.name);

      await expect(row.getByTestId('inventory-item-name'))
        .toHaveText(product.name);

      await expect(row.getByTestId('item-quantity'))
        .toHaveText('1');

      expect(cents(await row.getByTestId('inventory-item-price').innerText()))
        .toBe(prices[index]);
    }

    const subtotal = cents(await checkout.subtotal.innerText());
    const tax = cents(await checkout.tax.innerText());
    const total = cents(await checkout.total.innerText());

    expect(subtotal)
      .toBe(prices.reduce((sum, price) => sum + price, 0));

    expect(total).toBe(subtotal + tax);
  });

    await test.step('6. Finish and verify confirmation', async () => {
    await checkout.finish();

    await expect(page)
      .toHaveURL(/\/checkout-complete\.html$/);

    await expect(checkout.confirmation)
      .toHaveText('Thank you for your order!');

    await expect(shop.cartBadge).toHaveCount(0);
  });
});

test('TC-002 | Empty mandatory checkout information is rejected', async ({ page }) => {
  const login = new LoginPage(page);
  const shop = new ShopPage(page);
  const checkout = new CheckoutPage(page);

    await test.step('1. Sign in and confirm inventory', async () => {
    await login.login(user.username, user.password);

    await expect(shop.title).toHaveText('Products');
  });

    await test.step('2. Add one product and proceed to checkout', async () => {
    await shop.add(products[0].slug);

    await expect(shop.cartBadge).toHaveText('1');

    await shop.openCart();
    await expect(shop.title).toHaveText('Your Cart');

    await expect(shop.item(products[0].name)).toBeVisible();

    await shop.checkout();

    await expect(checkout.title)
      .toHaveText('Checkout: Your Information');
  });

    await test.step('3. Leave all mandatory fields empty and continue', async () => {
    await checkout.fillDetails({
      firstName: '',
      lastName: '',
      postalCode: ''
    });

    await checkout.continue();
  });

    await test.step('4. Verify error and blocked progression', async () => {
    await expect(checkout.error)
      .toHaveText('Error: First Name is required');

    await expect(page)
      .toHaveURL(/\/checkout-step-one\.html$/);

    await expect(checkout.title)
      .toHaveText('Checkout: Your Information');

    await expect(page.getByTestId('finish')).toHaveCount(0);

    await expect(shop.cartBadge).toHaveText('1');
  });
});







