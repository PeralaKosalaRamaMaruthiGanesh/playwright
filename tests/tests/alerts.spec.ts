import { test, expect } from "@playwright/test";

test("Handling alerts", async ({ page }) => {

    await page.goto("https://demoqa.com/alerts");

    page.on('dialog', async dialog => {
        const msg = dialog.message();
        expect(msg).toBe("You clicked a button");
        await dialog.accept();
    });

    await page.locator("#alertButton").click();

});

