import { expect } from '../helpers/fixtures';

class Products {
  constructor(page) {
    this.page = page;
    this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
    this.searchedProductsHeading = page.getByRole('heading', { name: /Searched Products/i });
    this.productsList = page.locator('.features_items');
    this.productCards = this.productsList.locator('.product-image-wrapper');
    this.productTitles = this.productsList.locator('.productinfo p');
    this.firstViewProductLink = this.productsList
      .getByRole('link', { name: /View Product/i })
      .first();

    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/products$/);
    await expect(this.allProductsHeading).toBeVisible();
    await expect(this.productsList).toBeVisible();
    expect(await this.productCards.count()).toBeGreaterThan(0);
  }

  async openFirstProductDetails() {
    await this.firstViewProductLink.click();
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async expectSearchedProductsVisible(expectedQuery) {
    await expect(this.page).toHaveURL(
      new RegExp(`/products\\?search=${encodeURIComponent(expectedQuery)}`, 'i')
    );
    await expect(this.searchedProductsHeading).toBeVisible();
    await expect(this.productCards.first()).toBeVisible();

    const count = await this.productCards.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      await expect(this.productCards.nth(i)).toBeVisible();
      await expect(this.productTitles.nth(i)).toContainText(new RegExp(expectedQuery, 'i'));
    }
  }

  async getProductInfoByIndex(index) {
    const card = this.productCards.nth(index);
    const name = (await card.locator('.productinfo p').textContent()).trim();
    const priceText = (await card.locator('.productinfo h2').textContent()).trim();
    const unitPrice = Number(priceText.replace(/\D/g, ''));

    return { name, unitPrice };
  }

  async hoverAndAddToCartByIndex(index) {
    const card = this.productCards.nth(index);
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    await card.locator('.product-overlay .add-to-cart').click();
  }
}

export default Products;