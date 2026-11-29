
import { test, expect } from '@playwright/test';
const { registerUser, deleteUser } = require('../../helpers/user');

test('Register a new user', async ({ page }) => {

    // Register new user
    const user = await registerUser(page);

    // Verify successful login
    await expect(
        page.getByText(`Logged in as ${user.name}`)
    ).toBeVisible();

    await deleteUser(page);
});

test('Register a user with existing email', async ({ page }) => {

    // Register new user
    const user = await registerUser(page);

    // Verify successful login
    await expect(
        page.getByText(`Logged in as ${user.name}`)
    ).toBeVisible();

    // 2. Logout
    await page.locator('a[href="/logout"]').click();

    // 3. Navigate to Signup / Login
    await page.locator('a[href="/login"]').click();

    // 4. Enter the existing name and email
    await page.locator('[data-qa="signup-name"]').fill(user.name);
    await page.locator('[data-qa="signup-email"]').fill(user.email);

    // 4. Click Signup
    await page.locator('[data-qa="signup-button"]').click();

    // Verify successful 
    await expect(
        page.getByText(`Email Address already exist!`)
    ).toBeVisible();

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
