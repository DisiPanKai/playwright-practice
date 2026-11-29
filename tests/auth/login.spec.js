
import { test, expect } from '@playwright/test';
const { registerUser, deleteUser } = require('../../helpers/user');

test('Login/logout with correct email and password', async ({ page }) => {

    // 1. Register a new user
    const user = await registerUser(page);

    // 2. Logout
    await page.locator('a[href="/logout"]').click();

    // 3. Verify login page
    await expect(
        page.getByText('Login to your account', { exact: true })
    ).toBeVisible();

    // 4. Enter registered email and password
    await page.locator('[data-qa="login-email"]').fill(user.email);
    await page.locator('[data-qa="login-password"]').fill(user.password);

    // 5. Click Login
    await page.locator('[data-qa="login-button"]').click();

    // 6. Verify successful login
    await expect(
        page.getByText(`Logged in as ${user.name}`)
    ).toBeVisible();

    await deleteUser(page);

});

test('Login with incorrect email and password', async ({ page }) => {

    // Test data
    const email = 'wrong_email_123@example.com';
    const password = 'WrongPassword123!';

    // 1. Open website
    await page.goto('https://www.automationexercise.com/');

    // 2. Verify homepage
    await expect(page).toHaveTitle(/Automation Exercise/i);

    // 3. Navigate to Login page
    await page.locator('a[href="/login"]').click();

    // 4. Verify Login section
    await expect(
        page.getByText('Login to your account', { exact: true })
    ).toBeVisible();

    // 5. Enter incorrect email and password
    await page.locator('[data-qa="login-email"]').fill(email);
    await page.locator('[data-qa="login-password"]').fill(password);

    // 6. Click Login button
    await page.locator('[data-qa="login-button"]').click();

    // 7. Verify error message
    await expect(
        page.getByText('Your email or password is incorrect!')
    ).toBeVisible();

});
