const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test.beforeAll(async () => {

    console.log(' Starting OrangeHRM Test Execution');
    console.log(` Date: ${new Date().toLocaleString()}`);
    console.log(` URL: https://opensource-demo.orangehrmlive.com`);
    
    // Create test results directory
    const testResultsDir = path.join(__dirname, '../test-results');
    if (!fs.existsSync(testResultsDir)) {
        fs.mkdirSync(testResultsDir, { recursive: true });
    }
    
    // Create screenshots directory
    const screenshotsDir = path.join(testResultsDir, 'screenshots');
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }
});

test.afterAll(async () => {

    console.log(' All Tests Completed');

    console.log(` Completed at: ${new Date().toLocaleString()}`);
    console.log(' Check test-results for detailed reports');
});

test.afterEach(async ({ page }, testInfo) => {
    const status = testInfo.status;
    const expectedStatus = testInfo.expectedStatus;
    const isPassed = status === expectedStatus;
    
    if (isPassed) {
        console.log(` PASS: ${testInfo.title}`);
    } else {
        console.log(` FAIL: ${testInfo.title}`);
        console.log(`   └─ Error: ${testInfo.error?.message || 'Unknown error'}`);
    }
    
    // Take screenshot on failure
    if (status !== expectedStatus) {
        try {
            const screenshot = await page.screenshot({ fullPage: true });
            await testInfo.attach('Failure Screenshot', {
                body: screenshot,
                contentType: 'image/png'
            });
            console.log(`    Screenshot attached for failure`);
        } catch (error) {
            console.error(`    Failed to capture screenshot: ${error.message}`);
        }
    }
    
    console.log(`    Duration: ${testInfo.duration}ms`);
    console.log('   ' + '-'.repeat(40));
});

test.beforeEach(async ({ page }, testInfo) => {
    console.log(`\n Starting Test: ${testInfo.title}`);
    console.log(`    File: ${testInfo.file}`);
    
    // Add console error monitoring
    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.log(`    Console Error: ${msg.text()}`);
        }
    });
});