import { test, expect } from '@playwright/test';

test("WINDOW HANDLE/POPUP HANDLE", async function ({ page }) {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await page.locator("#opentab").click();

    const newPage = await page.waitForEvent('popup');

    await expect(newPage).toHaveTitle(/Rahul Shetty Academy/);

    await newPage.getByRole("link", { name: "Courses" }).click();
    await page.bringToFront();
    await page.getByText("Home", { exact: true }).click();

});


