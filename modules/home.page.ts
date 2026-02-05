import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
    readonly url = 'https://lightgrey-antelope-m7vwozwl8xf7l3y2.builder-preview.com/'
    readonly productName: Locator;
    readonly addToBagButton: Locator;
    readonly checkOutButton: Locator;
    readonly openCartButton: Locator;
    readonly productAmountInput: Locator;
    readonly selectedProductName: Locator;
    readonly shoppingCartItemName: Locator;
    readonly shoppingCartItemAmount: Locator;
    readonly shoppingCartTotalPrice: Locator;



  constructor(page: Page) {
    this.page = page;
    this.productName = page.locator('h6[data-qa="product-list-section-item-title"]')
    this.selectedProductName = page.locator('h1[data-qa="builder-product-section-title"]')
    this.productAmountInput = page.locator('input[data-qa="productpage-text-qty"]')
    this.addToBagButton = page.locator('button').getByText('Add to Bag')
    this.checkOutButton = page.locator('button[data-qa="shoppingcart-btn-checkout"]')
    this.openCartButton = page.locator('button[data-qa="header-btn-shoppingbag"]')
    this.shoppingCartItemName = page.locator('p[data-qa="shoppingcart-text-product"]')
    this.shoppingCartItemAmount = page.locator('input[data-qa="shoppingcart-text-qty"]')
    this.shoppingCartTotalPrice = page.locator('//p[@data-qa="shoppingcart-text-subtotal"]//span')

  }

  async navigate() {
    await this.page.goto(this.url)
  }

  async addProductToCart(productName: string, amount: number) {
    await this.productName.filter({ hasText: productName }).first().click()
    await this.productAmountInput.waitFor()

    expect(await this.selectedProductName.innerText()).toBe(productName)

    await this.productAmountInput.fill(amount.toString())
    await this.addToBagButton.click()
  }

  async validateCheckout(productName: string, amount: number, itemPrice: number) {
    if(!await this.checkOutButton.isVisible()) {
      await this.openCartButton.click()
    }

    expect(await this.shoppingCartItemName.innerText()).toBe(productName)
    expect(await this.shoppingCartItemAmount.inputValue()).toBe(amount.toString())
    expect(await this.shoppingCartTotalPrice.innerText()).toBe(`€${(amount * itemPrice).toFixed(2)}`)
  }

  async checkout() {
    if(!await this.checkOutButton.isVisible()) {
      await this.openCartButton.click()
    }

    await this.checkOutButton.click()
    await this.page.waitForLoadState('networkidle')
  }
  
}