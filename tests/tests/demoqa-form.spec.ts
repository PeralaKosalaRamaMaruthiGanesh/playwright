import { test, expect } from '@playwright/test';

test('DemoQA Practice Form using Codegen style', async ({ page }) => {

  await page.goto('https://demoqa.com/automation-practice-form');

  // Name
  await page.getByPlaceholder('First Name').fill('Ganesh');
  await page.getByPlaceholder('Last Name').fill('Maruthi');

  // Email
  await page.getByPlaceholder('name@example.com').fill('ganesh@example.com');

  // Gender - Male
  await page.getByText('Male', { exact: true }).click();

  // Mobile Number
  await page.getByPlaceholder('Mobile Number').fill('9876543210');

  // Subjects
  await page.locator('#subjectsInput').fill('Maths');
  await page.keyboard.press('Enter');

  // Hobbies - Sports
  await page.getByText('Sports').click();

  // Address
  await page.getByPlaceholder('Current Address').fill('Hyderabad, Telangana');

  // State dropdown
  await page.locator('#state').click();
  await page.getByText('NCR', { exact: true }).click();

  // City dropdown
  await page.locator('#city').click();
  await page.getByText('Delhi', { exact: true }).click();

  // Submit button
  await page.getByRole('button', { name: 'Submit' }).click();

  // Validation popup
  await expect(page.getByText('Thanks for submitting the form')).toBeVisible();

});

