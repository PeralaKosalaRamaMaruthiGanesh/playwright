import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly products: Locator;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('.card'); 
  }
  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/client');
    await expect(this.page).toHaveURL(/rahulshettyacademy.com\/client/);
    await this.products.first().waitFor({ state: 'visible', timeout: 8000 });
  }
  async searchAndAddProductToCart(productName: string) {
    await this.products.first().waitFor({ state: 'visible', timeout: 8000 });
    const count = await this.products.count();

    for (let i = 0; i < count; i++) {
      const titleLocator = this.products.nth(i).locator('b, h4, .card-title');
      const title = (await titleLocator.innerText()).trim();

      if (title === productName) {
        await this.products.nth(i).locator('button').last().click();
        break;
      }
    }
  }
  async searchAndViewProductDetails(productName: string) {
    await this.products.first().waitFor({ state: 'visible', timeout: 8000 });
    const count = await this.products.count();

    for (let i = 0; i < count; i++) {
      const titleLocator = this.products.nth(i).locator('b, h4, .card-title');
      const title = (await titleLocator.innerText()).trim();

      if (title === productName) {
        await this.products.nth(i).locator('button').first().click();
        break;
      }
    }
  }
  getProductPageTitleLocator() {
    return this.page.locator('h1, h2, [data-test="product-title"], .product-title');
  }
}
