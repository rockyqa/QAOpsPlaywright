class DashboardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
    }

    async searchProductAddCart(productName) {

        await this.products.first().waitFor({
            state: "visible"
        });

        const count = await this.products.count();

        for (let i = 0; i < count; ++i) {

            const productTitle =
                await this.products
                    .nth(i)
                    .locator("b")
                    .textContent();

            if (
                productTitle.trim().toLowerCase() ===
                productName.trim().toLowerCase()
            ) {

                await this.products
                    .nth(i)
                    .locator("text=Add To Cart")
                    .click();

                break;
            }
        }
    }

    async navigateToCart() {

        await this.cart.click();

        await this.page.waitForURL(/cart/);
    }

    async navigateToOrders() {

        await this.orders.click();

        await this.page.waitForURL(/myorders/);
    }

}

module.exports = { DashboardPage };