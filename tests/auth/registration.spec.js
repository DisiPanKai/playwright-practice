
import { test, expect } from '../../helpers/fixtures';
const { registerUser, deleteUser } = require('../../helpers/user');

test('Test Case 1: Register a new user', async ({ page }) => {

    // Register new user
    const user = await registerUser(page);

    // Verify successful login
    await expect(
        page.getByText(`Logged in as ${user.name}`)
    ).toBeVisible({
        timeout: 15000,
    });

    // Deleting user
    await deleteUser(page);
});

test('Test Case 5: Register a user with existing email', async ({ page }) => {

    // Register new user
    const user = await registerUser(page);

    // Verify successful login
    await expect(
        page.getByText(`Logged in as ${user.name}`)
    ).toBeVisible({
        timeout: 15000,
    });

    // Logout
    await page.locator('a[href="/logout"]').click();

    // Navigate to Signup / Login
    await page.locator('a[href="/login"]').click();

    // Enter the existing name and email
    await page.locator('[data-qa="signup-name"]').fill(user.name);
    await page.locator('[data-qa="signup-email"]').fill(user.email);

    // Click Signup
    await page.locator('[data-qa="signup-button"]').click();

    // Verify successful 
    await expect(
        page.getByText(`Email Address already exist!`)
    ).toBeVisible({
        timeout: 15000,
    });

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
