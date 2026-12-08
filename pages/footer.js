import { expect } from '@playwright/test';

export class Footer {
  constructor(page) {
    this.page = page;
    this.root = page.locator('#footer');
    this.subscriptionHeading = this.root.getByRole('heading', { name: /Subscription/i });
    this.emailInput = this.root.getByPlaceholder('Your email address');
    this.subscribeButton = this.root.locator('#subscribe');
    this.successMessage = this.root.getByText('You have been successfully subscribed!');
  }

  async scrollToFooter() {
    await this.root.scrollIntoViewIfNeeded();
  }

  async expectSubscriptionVisible() {
    await expect(this.subscriptionHeading).toBeVisible();
  }

  async subscribe(email) {
    await this.emailInput.fill(email);
    await this.subscribeButton.click();
  }

  async expectSubscriptionSuccess() {
    await expect(this.successMessage).toBeVisible();
  }
}

export default Footer;