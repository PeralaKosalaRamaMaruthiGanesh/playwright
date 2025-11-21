import { Page, Locator } from '@playwright/test';

export class LoginPage {
 page: Page;
 username: Locator;
 password: Locator;
 loginBtn: Locator;
 errorMessage: Locator;
 homePageIdentifier: Locator;
 emailRequired: Locator;
 passwordRequired: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = this.page.getByPlaceholder('email@example.com');
    this.password = this.page.getByPlaceholder('enter your password');
    this.loginBtn = this.page.getByRole('button', { name: 'Login' });
    this.homePageIdentifier = this.page.locator("[routerlink='/dashboard/']");
    this.errorMessage = this.page.locator('.error'); 
    this.emailRequired = this.page.getByText('Email is required');
    this.passwordRequired = this.page.getByText('Password is required');
  }
  async launchURL(url: string) {
    await this.page.goto(url);
  }
  async loginIntoApplication(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }
}


