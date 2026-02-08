import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  private addToCartButtons = 'button:has-text("Add to cart")';
  private cartIcon = '.shopping_cart_link';
  private sortDropdown = '.product_sort_container';

  async addFirstTwoProductsToCart() {
    await this.page.locator(this.addToCartButtons).nth(0).click();
    await this.page.locator(this.addToCartButtons).nth(1).click();
  }

  async goToCart() {
    await this.page.click(this.cartIcon);
  }

  async sortByPriceHighToLow() {
    await this.page.selectOption(this.sortDropdown, 'hilo');
  }

  async getProductPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }
}
