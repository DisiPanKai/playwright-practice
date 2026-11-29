import { test, expect } from '@playwright/test';

test('Verify Test Cases Page', async ({ page }) => {

    // Open website
    await page.goto('https://www.automationexercise.com/');

    // Open Contact Us page
    await page.getByRole('link', { name: 'Test Cases', exact: true }).first().click();

    //Verify the Test Cases page
     await expect(
        page.getByRole('heading', { name: 'Test Cases', exact: true })
    ).toBeVisible();
});