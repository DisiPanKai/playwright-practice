import { expect } from '@playwright/test';

export class Cart {
  constructor(page) {
    this.page = page;
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = this.cartTable.locator('tbody tr');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/view_cart$/);
    await expect(this.cartTable).toBeVisible();
  }

  async expectProductCount(expectedCount) {
    await expect(this.cartRows).toHaveCount(expectedCount);
  }

  async expectProductDetails({ name, unitPrice, quantity }) {
    const row = this.cartRows.filter({ hasText: name });
    const expectedTotal = `Rs. ${unitPrice * Number(quantity)}`;

    await expect(row).toBeVisible();
    await expect(row.locator('.cart_description h4 a')).toHaveText(name);
    await expect(row.locator('.cart_price p')).toHaveText(`Rs. ${unitPrice}`);
    await expect(row.locator('.cart_quantity button')).toHaveText(String(quantity));
    await expect(row.locator('.cart_total_price')).toHaveText(expectedTotal);
  }
}

export default Cart;