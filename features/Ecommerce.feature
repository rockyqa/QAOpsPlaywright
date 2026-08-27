Feature: Ecommerce validations

  @regression
  Scenario: Placing the Order
    Given a login to Ecommerce application with "rajqa@mailinator.com" and "Qaworld@1"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Enter valid details and Place the Order
    Then Verify order is present in the OrderHistory

  @validation
  Scenario Outline: Say hello
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed

    Examples:
      | username          | password    |
      | anshika@gmail.com | Iamking@000 |
      | hello@123.com     | Iamhello@12 |
