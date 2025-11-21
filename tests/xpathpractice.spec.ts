import { test, expect } from "@playwright/test";

test("Practice Form - 5 XPath Locators", async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");

  await page.locator("//input[@placeholder='First Name']").fill("Maruthi");

  await page.locator("//input[@placeholder='Last Name']").fill("Ganesh");

  await page.locator("//input[@id='userEmail']").fill("test@mail.com");

  await page.locator("//label[@for='gender-radio-1']").click();

  await page.locator("//input[@id='userNumber']").fill("9876543210");

  await expect(page).toHaveURL(/automation-practice-form/);
});
