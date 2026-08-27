const { Before, After, AfterStep, BeforeStep, Status } = require("@cucumber/cucumber");
const playwright = require('@playwright/test');
const { POManager } = require("../../pageobjects/POManager");

Before(async function () {
  this.browser = await playwright.chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });

  this.context = await this.browser.newContext({
    viewport: null,
  });

  this.page = await this.context.newPage();
  this.poManager = new POManager(this.page);
});

BeforeStep(async function () {


  
});

AfterStep(async function ({ result }) {

  if (result.status === Status.FAILED) {

    await this.page.screenshot({path:'screenshot1.png'});

    //await this.attach(buffer.toString("base64"), "base64:image/png");

    console.log("Screenshot logged");
  }
});


After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});
