
const { test, expect } = require('@playwright/test');

test('Verify Scroll Up using Arrow button and Scroll Down functionality', async ({ page }) => {

    // 1. Open website
    await page.goto('https://www.automationexercise.com/');

    // 2. Verify home page is visible
    await expect(page).toHaveURL('https://www.automationexercise.com/');

    const homePageHeading = page.getByText(
        'Full-Fledged practice website for Automation Engineers',
        { exact: false }
    ).first();

    await expect(homePageHeading).toBeVisible();

    // 3. Scroll down to the bottom of the page
    await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
    });

    // 4. Verify Subscription section is visible
    const subscriptionHeading = page.getByRole('heading', {
        name: 'Subscription',
        exact: true
    });

    await expect(subscriptionHeading).toBeInViewport();

    // 5. Click the scroll-up arrow button
    const scrollUpButton = page.locator('#scrollUp');

    await expect(scrollUpButton).toBeVisible();
    await scrollUpButton.click();

    // 6. Verify page is scrolled back to the top
    await expect(homePageHeading).toBeInViewport();

    // 7. Verify scroll position
    await expect.poll(async () => {
        return page.evaluate(() => window.scrollY);
    }).toBeLessThan(100);

});

test('Test Case 26: Verify Scroll Up without Arrow button and Scroll Down functionality', async ({ page }) => {

    // 1. Open website
    await page.goto('https://www.automationexercise.com/');

    // 2. Verify home page is visible
    await expect(page).toHaveURL('https://www.automationexercise.com/');

    const homePageHeading = page.getByText(
        'Full-Fledged practice website for Automation Engineers',
        { exact: false }
    ).first();

    await expect(homePageHeading).toBeVisible();

    // 3. Scroll down using mouse wheel
    await page.mouse.wheel(0, 10000);

    // 4. Verify Subscription section is in viewport
    const subscriptionHeading = page.getByRole('heading', {
        name: 'Subscription',
        exact: true
    });

    await expect(subscriptionHeading).toBeInViewport();

    // 5. Scroll up using mouse wheel (without Arrow button)
    await page.mouse.wheel(0, -10000);

    // 6. Verify home page heading is back in viewport
    await expect(homePageHeading).toBeInViewport();

    // 7. Verify scroll position is at the top
    await expect.poll(async () => {
        return page.evaluate(() => window.scrollY);
    }).toBeLessThan(100);

});
