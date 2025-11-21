import { test, expect } from '@playwright/test';

test("Multiple File Upload Handling", async function ({ page }) {
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    await page.locator("input[type='file']").setInputFiles([
        "C:/Users/pg82482/Videos/CyientPW/TestData/image1.png",
        "C:/Users/pg82482/Videos/CyientPW/TestData/sample.pdf",
        "C:/Users/pg82482/Videos/CyientPW/TestData/testfile.txt"
    ]);
    await expect(page.locator("#fileList")).toBeVisible();

    await expect(page.locator("#fileList li").first()).toContainText("image1");

});
