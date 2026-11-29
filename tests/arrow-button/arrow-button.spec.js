import { test, expect } from '../../helpers/fixtures';

test('Verify Scroll Up using Arrow button and Scroll Down functionality', async ({ page }) => {

    // Open website
    await page.goto('https://www.automationexercise.com/');

    // Verify home page is visible
    await expect(page).toHaveURL('https://www.automationexercise.com/');

    const homePageHeading = page.getByText(
        'Full-Fledged practice website for Automation Engineers',
        { exact: false }
    ).first();

    await expect(homePageHeading).toBeVisible({
        timeout: 15000,
    });

    // Scroll down to the bottom of the page
    await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
    });

    // Verify Subscription section is visible
    const subscriptionHeading = page.getByRole('heading', {
        name: 'Subscription',
        exact: true
    });

    await expect(subscriptionHeading).toBeInViewport();

    // Click the scroll-up arrow button
    const scrollUpButton = page.locator('#scrollUp');

    await expect(scrollUpButton).toBeVisible({
        timeout: 15000,
    });
    await scrollUpButton.click();

    // Verify page is scrolled back to the top
    await expect(homePageHeading).toBeInViewport();

    // Verify scroll position
    await expect.poll(async () => {
        return page.evaluate(() => window.scrollY);
    }).toBeLessThan(100);

});

test('Verify Scroll Up without Arrow button and Scroll Down functionality', async ({ page }) => {

    // Open website
    await page.goto('https://www.automationexercise.com/');

    // Verify home page is visible
    await expect(page).toHaveURL('https://www.automationexercise.com/');

    const homePageHeading = page.getByText(
        'Full-Fledged practice website for Automation Engineers',
        { exact: false }
    ).first();

    await expect(homePageHeading).toBeVisible({
        timeout: 15000,
    });

    // Scroll down using mouse wheel
    await page.mouse.wheel(0, 10000);

    // Verify Subscription section is in viewport
    const subscriptionHeading = page.getByRole('heading', {
        name: 'Subscription',
        exact: true
    });

    await expect(subscriptionHeading).toBeInViewport({
        timeout: 15000,
    });

    // Scroll up using mouse wheel (without Arrow button)
    await page.mouse.wheel(0, -10000);

    // Verify home page heading is back in viewport
    await expect(homePageHeading).toBeInViewport({
        timeout: 15000,
    });

    // Verify scroll position is at the top
    await expect.poll(async () => {
        return page.evaluate(() => window.scrollY);
    }).toBeLessThan(100);

});
