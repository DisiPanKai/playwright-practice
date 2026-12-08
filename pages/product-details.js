import { expect } from '../helpers/fixtures';

class ProductDetails {
  constructor(page) {
    this.page = page;
    this.detailsContainer = page.locator('.product-information');
    this.productName = this.detailsContainer.locator('h2');
    this.category = this.detailsContainer.getByText(/^Category:/);
    this.price = this.detailsContainer.getByText(/Rs\.\s*\d+/);
    this.availability = this.detailsContainer.getByText(/^Availability:/);
    this.condition = this.detailsContainer.getByText(/^Condition:/);
    this.brand = this.detailsContainer.getByText(/^Brand:/);
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.getByRole('button', { name: /Add to cart/i });
  }

  async expectProductDetailsVisible() {
    await expect(this.page).toHaveURL(/\/product_details\/\d+/);
    await expect(this.productName).toBeVisible();
    await expect(this.productName).not.toBeEmpty();
    await expect(this.category).toBeVisible();
    await expect(this.price).toBeVisible();
    await expect(this.availability).toBeVisible();
    await expect(this.condition).toBeVisible();
    await expect(this.brand).toBeVisible();
  }

  async getProductInfo() {
    const name = (await this.productName.textContent()).trim();
    const priceText = (await this.price.textContent()).trim();
    const unitPrice = Number(priceText.replace(/\D/g, ''));

    return { name, unitPrice };
  }

  async setQuantity(quantity) {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}

export default ProductDetails;