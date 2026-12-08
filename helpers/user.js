import { test as base, expect } from '@playwright/test';

async function registerUser(page) {

    // Generate unique user data
    const user = {
        name: 'QA Test User',
        email: `qa_test_${Date.now()}@example.com`,
        password: 'TestPassword123!'
    };

    // Open website
    await page.goto('https://www.automationexercise.com/');

    // Navigate to Signup / Login
    await page.locator('a[href="/login"]').click();

    // Enter name and email
    await page.locator('[data-qa="signup-name"]').fill(user.name);
    await page.locator('[data-qa="signup-email"]').fill(user.email);

    // Click Signup
    await page.locator('[data-qa="signup-button"]').click();

    // Verify account information section
    await expect(
        page.getByText('ENTER ACCOUNT INFORMATION')
    ).toBeVisible({
        timeout: 15000,
    });

    // Fill account information
    await page.locator('#id_gender1').check();
    await page.locator('#password').fill(user.password);

    await page.locator('#days').selectOption('1');
    await page.locator('#months').selectOption('1');
    await page.locator('#years').selectOption('2000');

    await page.locator('#newsletter').check();
    await page.locator('#optin').check();

    // Fill address information
    await page.locator('#first_name').fill('QA');
    await page.locator('#last_name').fill('Tester');
    await page.locator('#company').fill('Test Company');
    await page.locator('#address1').fill('123 Test Street');
    await page.locator('#address2').fill('Apartment 1408');

    await page.locator('#country').selectOption({ label: 'New Zealand' });

    await page.locator('#state').fill('Test State');
    await page.locator('#city').fill('Test City');
    await page.locator('#zipcode').fill('12345');
    await page.locator('#mobile_number').fill('1234567890');

    // Create account
    await page.locator('[data-qa="create-account"]').click();

    // Verify successful registration
    await expect(
        page.getByText('Account Created!', { exact: true })
    ).toBeVisible({
        timeout: 15000,
    });

    // Continue
    await page.locator('[data-qa="continue-button"]').click();

    // Return user credentials
    return user;
}

async function deleteUser(page) {
    // Delete account
    await page.locator('a[href="/delete_account"]').click();

    // Verify account deletion
    await expect(
        page.getByText('Account Deleted!', { exact: true })
    ).toBeVisible({
        timeout: 15000,
    });

    // Continue
    await page.locator('[data-qa="continue-button"]').click();
}


module.exports = {
    registerUser,
    deleteUser
};
