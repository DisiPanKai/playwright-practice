import { test, expect } from '../../helpers/fixtures';
import Products from '../../pages/products';
import ProductDetails from '../../pages/product-details';

test.describe('Products', () => {
  test('Test Case 8: Verify All Products and product detail page', async ({ page }) => {
    const products = new Products(page);
    const productDetails = new ProductDetails(page);

    // Arrange: відкрити головну сторінку та переконатися, що вона завантажилась
    await page.goto('https://automationexercise.com/');
    await expect(page.getByAltText('Website for automation practice')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Full-Fledged practice website for Automation Engineers' })
    ).toBeVisible();

    // Act: перейти на сторінку Products
    await page.getByRole('link', { name: /Products/i }).click();

    // Assert: сторінка All Products і список товарів видимі
    await products.expectLoaded();

    // Act: відкрити деталі першого товару
    await products.openFirstProductDetails();

    // Assert: відображаються всі основні деталі товару
    await productDetails.expectProductDetailsVisible();
  });

  test('Test Case 9: Search Product', async ({ page }) => {
    const productsPage = new Products(page);
    const searchQuery = 'Jeans';

    // Arrange: open the home page and verify it is visible
    await page.goto('https://automationexercise.com/');
    await expect(page.getByAltText('Website for automation practice')).toBeVisible();

    // Act: navigate to the All Products page
    await page.getByRole('link', { name: /Products/i }).click();
    await productsPage.expectLoaded();

    // Act: search for a product by name
    await productsPage.searchProduct(searchQuery);

    // Assert: verify "Searched Products" heading and matching products are visible
    await productsPage.expectSearchedProductsVisible(searchQuery);
  });
});