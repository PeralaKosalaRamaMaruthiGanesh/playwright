import { test, expect } from "@playwright/test";

test("Frames handling - Premium Access Page", async function ({ page }) {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    const framePage = await page.frameLocator("#courses-iframe");

    await framePage.locator("#/all-access-subscription").click();
    await expect(framePage.getByText("Premium Access Plans")).toBeVisible();

    await expect(page.getByText("Home")).toBeVisible();
});
