
import { test, expect } from '../../helpers/fixtures';
const { registerUser, deleteUser } = require('../../helpers/user');

test('Test Case 2 and 4: Login/logout with correct email and password', async ({ page }) => {

    // Register a new user
    const user = await registerUser(page);

    // Logout
    await page.locator('a[href="/logout"]').click();

    // Verify login page
    await expect(
        page.getByText('Login to your account', { exact: true })
    ).toBeVisible({
        timeout: 15000,
    });

    // Enter registered email and password
    await page.locator('[data-qa="login-email"]').fill(user.email);
    await page.locator('[data-qa="login-password"]').fill(user.password);

    // Click Login
    await page.locator('[data-qa="login-button"]').click();

    // Verify successful login
    await expect(
        page.getByText(`Logged in as ${user.name}`)
    ).toBeVisible({
        timeout: 15000,
    });

    await deleteUser(page);

});

test('Test Case 3: Login with incorrect email and password', async ({ page }) => {

    // Test data
    const email = 'wrong_email_123@example.com';
    const password = 'WrongPassword123!';

    // Open website
    await page.goto('https://www.automationexercise.com/');

    // Verify homepage
    await expect(page).toHaveTitle(/Automation Exercise/i);

    // Navigate to Login page
    await page.locator('a[href="/login"]').click();

    // Verify Login section
    await expect(
        page.getByText('Login to your account', { exact: true })
    ).toBeVisible();

    // Enter incorrect email and password
    await page.locator('[data-qa="login-email"]').fill(email);
    await page.locator('[data-qa="login-password"]').fill(password);

    // Click Login button
    await page.locator('[data-qa="login-button"]').click();

    // Verify error message
    await expect(
        page.getByText('Your email or password is incorrect!')
    ).toBeVisible();

});
