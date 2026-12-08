import { expect } from '@playwright/test';

export class CartModal {
  constructor(page) {
    this.page = page;
    this.modal = page.locator('#cartModal');
    this.continueShoppingButton = this.modal.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = this.modal.getByRole('link', { name: 'View Cart' });
  }

  async clickContinueShopping() {
    await expect(this.modal).toBeVisible();
    await this.continueShoppingButton.click();
    await expect(this.modal).toBeHidden();
  }

  async clickViewCart() {
    await expect(this.modal).toBeVisible();
    await this.viewCartLink.click();
  }
}

export default CartModal;