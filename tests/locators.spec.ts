import { test, expect } from "@playwright/test";

test("Practice Form - 10 Locators + Submit", async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");

  // 1. First Name
  await page.locator("input[placeholder='First Name']").fill("");

  // 2. Last Name
  await page.locator("input[placeholder='Last Name']").fill("Ganesh");

  // 3. Email
  await page.locator("input[placeholder='name@example.com']").fill("test@mail.com");

  // 4. Gender - Male
  await page.locator("text=Male").click();

  // 5. Mobile Number
  await page.locator("input[placeholder='Mobile Number']").fill("9876543210");

  // 6. Date of Birth
  await page.locator("#dateOfBirthInput").click();

  // 7. Subjects
  await page.locator("#subjectsInput").fill("Maths");
  await page.keyboard.press("Enter");

  // 8. Hobbies
  await page.locator("text=Sports").click();

  // 9. Upload Picture
  await page.locator("#uploadPicture").setInputFiles("tests/data/test.png");

  // 10. Current Address
  await page.locator("#currentAddress").fill("Hyderabad, India");

  // 11. Submit Button (added)
  await page.locator("#submit").click();

  await expect(page).toHaveURL(/automation-practice-form/);
});

