// tests/dashboardPageTest.spec.ts
import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import fs from 'fs';
import path from 'path';

// Helper to load products from JSON
function loadProductsFromJson(): string[] {
  const file = path.join(__dirname, '..', 'data', 'products.json');
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, 'utf-8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed.products) ? parsed.products : [];
}

test.describe('Dashboard page - selection practice & data-driven', () => {

  test('Practice: select a single product (not iPhone) and view details', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    // Choose any product that exists on the dashboard (example: Samsung Galaxy S21)
    const productToSelect = 'Samsung Galaxy S21';
    // Use mentor-style view product
    await dashboard.searchAndViewProductDetails(productToSelect);

    // Assert product page shows the product title
    const titleLocator = dashboard.getProductPageTitleLocator();
    await titleLocator.waitFor({ state: 'visible', timeout: 5000 });
    await expect(titleLocator).toContainText(productToSelect);
  });

  test('Data-driven: open product details for each product from JSON', async ({ page }) => {
    const products = loadProductsFromJson();
    if (products.length === 0) {
      test.info().log('No products found in data/products.json — skipping data-driven test.');
      return;
    }

    for (const p of products) {
      const dashboard = new DashboardPage(page);
      await dashboard.goto();

      await dashboard.searchAndViewProductDetails(p);
      const titleLocator = dashboard.getProductPageTitleLocator();
      await titleLocator.waitFor({ state: 'visible', timeout: 5000 });
      await expect(titleLocator).toContainText(p);
    }
  });

  test('Practice: add a product to cart (mentor style)', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    const productToAdd = 'Samsung Galaxy S21';
    await dashboard.searchAndAddProductToCart(productToAdd);
    const toast = page.locator('.toast-success, .alert-success, .toast');
    await expect(toast).toBeVisible();
  });
});
