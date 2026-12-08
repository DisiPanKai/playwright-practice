import { test, expect } from '../../helpers/fixtures';
import { Footer } from '../../pages/footer';

test.describe('Subscription', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange: open the home page and verify it is visible
    await page.goto('https://automationexercise.com/');
    await expect(page.getByAltText('Website for automation practice')).toBeVisible();
  });

  test('Test Case 10: Verify Subscription in home page', async ({ page }) => {
    const footer = new Footer(page);
    const testEmail = `qa_${Date.now()}@example.com`;

    // Act: scroll down to the footer and verify the Subscription section
    await footer.scrollToFooter();
    await footer.expectSubscriptionVisible();

    // Act: enter an email address and click the subscribe button
    await footer.subscribe(testEmail);

    // Assert: verify the success message is visible
    await footer.expectSubscriptionSuccess();
  });

  test('Test Case 11: Verify Subscription in Cart page', async ({ page }) => {
    const footer = new Footer(page);
    const testEmail = `qa_${Date.now()}@example.com`;

    // Act: navigate to the Cart page
    await page.locator('#header').getByRole('link', { name: /Cart/i }).click();
    await expect(page).toHaveURL(/\/view_cart$/);

    // Act: scroll down to the footer and verify the Subscription section
    await footer.scrollToFooter();
    await footer.expectSubscriptionVisible();

    // Act: enter an email address and click the subscribe button
    await footer.subscribe(testEmail);

    // Assert: verify the success message is visible
    await footer.expectSubscriptionSuccess();
  });
});