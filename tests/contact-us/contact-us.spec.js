
import { test, expect } from '../../helpers/fixtures';
const path = require('path');

test('Test Case 6: Contact Us form - successful submission', async ({ page }) => {

    // Open website
    await page.goto('https://www.automationexercise.com/');

    // Open Contact Us page
    await page.locator('a[href="/contact_us"]').click();

    // Verify page title
    await expect(
        page.getByRole('heading', { name: 'Get In Touch' })
    ).toBeVisible({
        timeout: 15000,
    });

    // Fill out the form
    await page.locator('[name="name"]').fill('QA Tester');
    await page.locator('[name="email"]').fill('qa.tester@example.com');
    await page.locator('[name="subject"]').fill('Test message');
    await page.locator('[name="message"]').fill(
        'This is an automated test message created with Playwright.'
    );

    // Upload a file
    const filePath = path.join(__dirname, 'test-file.txt');
    await page.locator('input[name="upload_file"]').setInputFiles(filePath);

    // Submit the form
    page.once('dialog', dialog => dialog.accept());
    await page.locator('[data-qa="submit-button"]').click();

    // Verify successful submission
    await expect(
        page.locator('#contact-page')
            .getByText('Success! Your details have been submitted successfully.')
    ).toBeVisible({
        timeout: 15000,
    });

    // Return to home page
    await page.locator('.btn-success').click();

    await expect(page).toHaveURL('https://www.automationexercise.com/');
});
