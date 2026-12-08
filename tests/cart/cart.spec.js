import { test, expect } from '../../helpers/fixtures';
import Products from '../../pages/products';
import ProductDetails from '../../pages/product-details';
import CartModal from '../../pages/cart-modal';
import Cart from '../../pages/cart';

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange: open the home page and verify it is visible
    await page.goto('https://automationexercise.com/');
    await expect(page.getByAltText('Website for automation practice')).toBeVisible();
  });

  test('Test Case 12: Add Products in Cart', async ({ page }) => {
    const productsPage = new Products(page);
    const cartModal = new CartModal(page);
    const cartPage = new Cart(page);

    // Act: navigate to the All Products page
    await page.locator('#header').getByRole('link', { name: /Products/i }).click();
    await productsPage.expectLoaded();

    // Act: read first two products info and add them to cart via hover overlay
    const firstProduct = await productsPage.getProductInfoByIndex(0);
    await productsPage.hoverAndAddToCartByIndex(0);
    await cartModal.clickContinueShopping();

    const secondProduct = await productsPage.getProductInfoByIndex(1);
    await productsPage.hoverAndAddToCartByIndex(1);
    await cartModal.clickViewCart();

    // Assert: verify both products, prices, quantities, and totals in the cart
    await cartPage.expectLoaded();
    await cartPage.expectProductCount(2);
    await cartPage.expectProductDetails({ ...firstProduct, quantity: 1 });
    await cartPage.expectProductDetails({ ...secondProduct, quantity: 1 });
  });

  test('Test Case 13: Verify Product quantity in Cart', async ({ page }) => {
    const productDetails = new ProductDetails(page);
    const cartModal = new CartModal(page);
    const cartPage = new Cart(page);
    const expectedQuantity = 4;

    // Act: open the first product details page from the home page
    await page.locator('.features_items').getByRole('link', { name: /View Product/i }).first().click();
    await productDetails.expectProductDetailsVisible();

    const product = await productDetails.getProductInfo();

    // Act: set quantity to 4, add to cart, and navigate to the Cart page
    await productDetails.setQuantity(expectedQuantity);
    await productDetails.addToCart();
    await cartModal.clickViewCart();

    // Assert: verify the product appears in the cart with exact quantity and total price
    await cartPage.expectLoaded();
    await cartPage.expectProductCount(1);
    await cartPage.expectProductDetails({ ...product, quantity: expectedQuantity });
  });
});