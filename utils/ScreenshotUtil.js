class ScreenshotUtil {
    static async attachScreenshot(page, testInfo, name = 'screenshot') {
        const screenshot = await page.screenshot({
            fullPage: true
        });
        await testInfo.attach(name, {
            body: screenshot,
            contentType: 'image/png'
        });
    }

    static async saveScreenshot(page, fileName) {
        await page.screenshot({
            path: `test-results/screenshots/${fileName}.png`,
            fullPage: true
        });
    }

    static async attachElementScreenshot(page, selector, testInfo, name = 'element') {
        try {
            const element = page.locator(selector).first();
            await element.waitFor({ state: 'visible', timeout: 5000 });
            const screenshot = await element.screenshot();
            await testInfo.attach(name, {
                body: screenshot,
                contentType: 'image/png'
            });
        } catch (error) {
            console.error(`Failed to take element screenshot: ${error.message}`);
        }
    }
}

module.exports = ScreenshotUtil;