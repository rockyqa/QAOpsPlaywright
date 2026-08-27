const { When, Given, Then } = require('@cucumber/cucumber');
const { POManager } = require('../../pageobjects/POManager');
const { expect } = require('@playwright/test');


Given('a login to Ecommerce application with {string} and {string}',{ timeout: 100 * 1000 },async function (username, password) {

    const loginPage = this.poManager.getLoginPage();

    await loginPage.goTo();

    await loginPage.validLogin(username, password);

  }

);


When('Add {string} to Cart',{ timeout: 100 * 1000 },async function (productName) {

    this.dashboardPage = this.poManager.getDashboardPage();

    await this.dashboardPage.searchProductAddCart(productName);

    await this.dashboardPage.navigateToCart();

  }
);


Then('Verify {string} is displayed in the Cart',{ timeout: 100 * 1000 },async function (productName) {

    const cartPage =
      this.poManager.getCartPage();

    await cartPage.VerifyProductIsDisplayed(productName);

    await cartPage.Checkout();

  }
);


When('Enter valid details and Place the Order',{ timeout: 100 * 1000 },async function () {

    const ordersReviewPage =
      this.poManager.getOrdersReviewPage();

    await ordersReviewPage.searchCountryAndSelect("ind","India");

    this.orderId =
      await ordersReviewPage.SubmitAndGetOrderId();

    console.log(this.orderId);

  }
);


Then('Verify order is present in the OrderHistory',{ timeout: 100 * 1000 },async function () {

    await this.dashboardPage.navigateToOrders();

    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();

    await ordersHistoryPage.searchOrderAndSelect(this.orderId);

    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
  }
);

Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
      
      const userName = this.page.locator('#username');
      const signIn = this.page.locator("#signInBtn");
      await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      console.log(await this.page.title());
      //css 
      await userName.fill(username);
      await this.page.locator("[type='password']").fill(password);
      await signIn.click();
      
});

Then('Verify Error message is displayed', async function () {
      console.log(await this.page.locator("[style*='block']").textContent());
      await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});