// tests/productSelectionTest.spec.ts
import { test } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('Dashboard Product Selection Tests', () => {

  test('Select a product (not iPhone) and open details page', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    const productToSelect = 'Samsung Galaxy S21';

    await dashboard.searchAndViewProductDetails(productToSelect);

    await page.locator('h1, h2, [data-test="product-title"]').waitFor();
    await page.locator('h1, h2, [data-test="product-title"]').containsText(productToSelect);
  });

  test('Add product to cart (mentor style)', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    const productToAdd = 'Samsung Galaxy S21';

    await dashboard.searchAndAddProductToCart(productToAdd);

    // If your UI has a toast or cart badge, validate it here.
    // Example (adjust selector):
    // await expect(page.locator('.cart-count')).toHaveText('1');
  });

  test('Select multiple products (data-driven simple array)', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    const products = [
      'Samsung Galaxy S21',
      'OnePlus 9'
    ];

    for (const p of products) {
      await dashboard.goto();
      await dashboard.searchAndViewProductDetails(p);

      await page.locator('h1, h2, [data-test="product-title"]').waitFor();
      await page.locator('h1, h2, [data-test="product-title"]').containsText(p);
    }
  });

});
