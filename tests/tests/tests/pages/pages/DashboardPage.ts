import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly products: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('.product-card');
    this.searchInput = page.locator('input[placeholder="Search"], input[data-test="search"]');
  }

  async goto() {
    await this.page.goto('/dashboard');
    await expect(this.page).toHaveURL(/dashboard/);
  }

  async searchProduct(name: string) {
    await this.searchInput.fill(name);
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }
  async searchAndAddProductToCart(productName: string) {
    await this.products.last().waitFor();      
    const count = await this.products.count();  

    for (let i = 0; i < count; i++) {
      const productText = (await this.products.nth(i).locator('b').innerText()).trim();
      if (productText === productName) {
        await this.products.nth(i).locator('button').last().click();
        break;
      }
    }
  }
  async searchAndViewProductDetails(productName: string) {
    await this.products.last().waitFor();
    const count = await this.products.count();

    for (let i = 0; i < count; i++) {
      const productText = (await this.products.nth(i).locator('b').innerText()).trim();
      if (productText === productName) {
        await this.products.nth(i).locator('button').first().click();
        break;
      }
    }
  }
}