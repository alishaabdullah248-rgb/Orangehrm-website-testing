class BasePage {
    constructor(page) {
        this.page = page;
        this.timeout = 30000;
    }

    async click(locator) {
        try {
            const element = this.page.locator(locator).first();
            await element.waitFor({
                state: 'visible',
                timeout: this.timeout
            });
            await element.click();
        } catch (error) {
            console.error(` Failed to click: ${locator}`);
            console.error(`   Error: ${error.message}`);
            throw error;
        }
    }

    async fill(locator, value) {
        try {
            const element = this.page.locator(locator).first();
            await element.waitFor({
                state: 'visible',
                timeout: this.timeout
            });
            await element.clear();
            await element.fill(value);
        } catch (error) {
            console.error(` Failed to fill: ${locator} with value: ${value}`);
            console.error(`   Error: ${error.message}`);
            throw error;
        }
    }

    async wait(locator) {
        try {
            await this.page.locator(locator).first().waitFor({
                state: 'visible',
                timeout: this.timeout
            });
        } catch (error) {
            console.error(` Failed to wait for: ${locator}`);
            console.error(`   Error: ${error.message}`);
            throw error;
        }
    }

    // Add this new method for debugging
    async getText(locator) {
        try {
            const element = this.page.locator(locator).first();
            await element.waitFor({
                state: 'visible',
                timeout: this.timeout
            });
            return await element.textContent();
        } catch (error) {
            console.error(` Failed to get text from: ${locator}`);
            return '';
        }
    }
}

module.exports = BasePage;