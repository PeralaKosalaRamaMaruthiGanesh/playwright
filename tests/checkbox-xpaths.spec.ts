test("GUI Elements - Radio & Checkbox validation using 5 XPath locators", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//input[@id='female']").click();
    await expect(page.locator("//input[@id='female']")).toBeChecked();

    await page.locator("//input[@value='male']").click();
    await expect(page.locator("//input[@value='male']")).toBeChecked();

    await page.locator("//input[contains(@id,'monday')]").click();
    await expect(page.locator("//input[contains(@id,'monday')]")).toBeChecked();

    await page.locator("//label[text()='Tuesday']").click();
    await expect(page.locator("//input[@id='tuesday']")).toBeChecked();

    await page.locator("(//input[@type='checkbox'])[3]").click();
    await expect(page.locator("(//input[@type='checkbox'])[3]")).toBeChecked();
});


