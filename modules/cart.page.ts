import { expect, type Locator, type Page } from '@playwright/test';
import { PersonalInfo, ShippingOption } from '../models/cart';

export class CartPage {
  readonly page: Page;
    readonly productName: Locator;
    readonly shippingOptions: Locator;
    readonly dropdownOptions: Locator;
    readonly selectAddressDropdown: Locator;
    readonly continueButton: Locator;
    readonly emailInput: Locator;
    readonly fullNameInput: Locator;
    readonly phoneNumberInput: Locator;
    readonly specialInstructionsInput: Locator;
    readonly phoneCountryCodeDropdown: Locator;
    readonly countryCodeOptions: Locator;
    readonly subtotalPrice: Locator;
    readonly placeOrderButton: Locator;
    

  constructor(page: Page) {
    this.page = page;
    this.productName = page.getByRole('heading')
    this.shippingOptions = page.getByRole('radiogroup')
    this.selectAddressDropdown = page.getByPlaceholder('Choose address')
    this.dropdownOptions = page.getByRole('option')
    this.continueButton = page.locator('button').getByText('Continue')
    this.emailInput = page.getByRole('textbox', { name: 'Email' })
    this.fullNameInput = page.getByRole('textbox', { name: 'Your full name' })
    this.phoneCountryCodeDropdown = page.getByRole('button', { name: 'Country Code Selector' })
    this.countryCodeOptions = this.phoneCountryCodeDropdown.getByRole('option')
    this.phoneNumberInput = page.getByRole('textbox', { name: 'Your phone number' })
    this.specialInstructionsInput = page.getByRole('textbox', { name: 'Your comment' })
    this.subtotalPrice = page.locator('p[data-qa="checkout-cartsummary-subtotalprice-value"]')
    this.placeOrderButton = page.locator('button[data-qa="checkout-paymentmethods-placeorder"]')

  }


  async completeCheckout(price: number, productName: string, shippingOption: ShippingOption, data: PersonalInfo) {
    await this.continueButton.waitFor();

    expect(await this.productName.innerText()).toBe(productName)
    expect(await this.subtotalPrice.innerText()).toBe(`€${price.toFixed(2)}`)

    await this.shippingOptions.filter({ hasText: shippingOption }).click()

    await this.selectAddressDropdown.click();
    await this.dropdownOptions.filter({ hasText: data.address }).click();

    await this.continueButton.click();

    await this.emailInput.fill(data.email);
    await this.fullNameInput.fill(data.fullName);

    await this.phoneCountryCodeDropdown.click();
    await this.countryCodeOptions.filter({ hasText: data.phoneCountryCode }).click();

    await this.phoneNumberInput.fill(data.phoneNumber);
    await this.specialInstructionsInput.fill(data.specialInstructions);
    
    await this.continueButton.click();
    await this.placeOrderButton.click();

    await this.page.waitForLoadState('networkidle')
    expect(this.page.getByText('Thank you for your order')).toBeVisible()

  }

}