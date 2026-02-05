import { test } from '@playwright/test';
import { HomePage } from '../modules/home.page';
import { CartPage } from '../modules/cart.page';
import { PersonalInfo, ShippingOption } from '../models/cart';

test.describe('Muffin Shop', () => {
  let homePage: HomePage
  let cartPage: CartPage
  
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page)
    cartPage = new CartPage(page)

    await homePage.navigate()
  })

  test('Add muffins and checkout', async () => {
    const productName = 'Blueberry Burst Muffins'
    const amount = 3
    const itemPrice = 3.50
    const totalPrice = amount * itemPrice
    
    await homePage.addProductToCart(productName, amount)
    await homePage.validateCheckout(productName, amount, itemPrice)
    await homePage.checkout()

    const data: PersonalInfo = {
      address: 'Alytaus CENTRO Naujoji g',
      email: 'test@example.com',
      fullName: 'John Doe',
      phoneCountryCode: '+370',
      phoneNumber: '64545789',
      specialInstructions: 'Leave at the front door',
    }

    await cartPage.completeCheckout(totalPrice, productName, ShippingOption.Omniva, data)

  })

})
