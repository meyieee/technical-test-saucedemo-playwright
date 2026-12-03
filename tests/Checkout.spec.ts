import { test, expect } from '@playwright/test';

const USER = { username: 'standard_user', password: 'secret_sauce' };
const PRODUCT = { name: 'Sauce Labs Backpack', slug: 'sauce-labs-backpack' };

test.describe('SauceDemo - Flow Login sampai Checkout', () => {
  test('User berhasil login, add to cart, buka cart, dan klik checkout', async ({ page }) => {
    await test.step('a. Login ke homepage', async () => {
      await page.goto('/');
      await page.getByTestId('username').fill(USER.username);
      await page.getByTestId('password').fill(USER.password);
      await page.getByTestId('login-button').click();

      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(page.locator('.title')).toHaveText('Products');
    });

    await test.step('b. Klik "Add to cart" pada suatu barang', async () => {
      await page.getByTestId(`add-to-cart-${PRODUCT.slug}`).click();

      // Tombol berubah menjadi "Remove" dan badge cart bertambah menjadi 1
      await expect(page.getByTestId(`remove-${PRODUCT.slug}`)).toBeVisible();
      await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

    await test.step('c. Klik icon "Cart" untuk redirect ke page Cart', async () => {
      await page.locator('.shopping_cart_link').click();

      await expect(page).toHaveURL(/\/cart\.html$/);
      await expect(page.locator('.title')).toHaveText('Your Cart');
      await expect(page.locator('.cart_item')).toHaveCount(1);
      await expect(page.locator('.cart_item .inventory_item_name')).toHaveText(PRODUCT.name);
    });

    await test.step('d. Klik button "Checkout"', async () => {
      await page.getByTestId('checkout').click();

      await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
      await expect(page.locator('.title')).toHaveText('Checkout: Your Information');

      // Jeda supaya halaman terakhir terlihat jelas di video
      await page.waitForTimeout(2000);
    });
  });

  // Negative case
  test('User yang di-lock tidak bisa login', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill('locked_out_user');
    await page.getByTestId('password').fill(USER.password);
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('Sorry, this user has been locked out');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
});