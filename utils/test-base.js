const base = require("@playwright/test");

exports.customtest = base.test.extend(
    {

    testDataForOrder: {
    username: "rajqa@mailinator.com",
    password: "Qaworld@1",
    productName: "ZARA COAT 3"
  }


});
