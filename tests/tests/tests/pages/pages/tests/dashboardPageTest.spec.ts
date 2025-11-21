import { test } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { ProductPage } from '../pages/product.page';

test.describe('Dashboard page - mentor style tests', () => {

  test('Practice: select a product (not iPhone) and view details', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    const productToSelect = 'Samsung Galaxy S21';
    await dashboard.searchAndViewProductDetails(productToSelect);
    await page.locator('h1, h2, [data-test="product-title"]').waitFor();
    await page.locator('h1, h2, [data-test="product-title"]').containsText(productToSelect);
  });

  test('Data-driven (small inline sample) - open multiple products', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
    const products = [
      'Samsung Galaxy S21',
      'OnePlus 9'
    ];

    for (const prod of products) {
      await dashboard.goto();
      await dashboard.searchAndViewProductDetails(prod);

      await page.locator('h1, h2, [data-test="product-title"]').waitFor();
      await page.locator('h1, h2, [data-test="product-title"]').containsText(prod);
    }
  });

  test('Practice: add a product to cart (mentor-style)', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    const productToAdd = 'Samsung Galaxy S21';

    await dashboard.searchAndAddProductToCart(productToAdd);

  });
});

