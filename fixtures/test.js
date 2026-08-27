const { test: base, expect } = require('@playwright/test');

const test = base.extend({

  page: async ({ page }, use, testInfo) => {

    await use(page);

    const screenshot = await page.screenshot();

    await testInfo.attach('page-screenshot', {
      body: screenshot,
      contentType: 'image/png'
    });
  }

});

module.exports = { test, expect };