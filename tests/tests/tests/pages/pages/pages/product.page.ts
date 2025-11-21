import { Page, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async assertProductOpened(name: string): Promise<void> {
    const title = this.page.locator('h1, h2, [data-test="product-title"]');
    await expect(title).toContainText(name, { timeout: 5000 });
  }

  async assertPrimaryActionsVisible(): Promise<void> {
    await expect(this.page.locator('button:has-text("Add to Cart")')).toBeVisible();
  }
}
