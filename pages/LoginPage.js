const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        
        this.usernameInput = 'input[name="username"]';
        this.passwordInput = 'input[name="password"]';
        this.loginButton = 'button[type="submit"]';
        this.userMenu = '.oxd-userdropdown-tab';
        this.userMenuName = '.oxd-userdropdown-name';
        this.logoutButton = 'text=Logout';
        this.dashboardTitle = '.oxd-topbar-header-title';
        this.errorMessage = '.oxd-alert-content--error';
        this.loginPageUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    }

    /**
     * Login method - handles both valid and invalid logins
     */
    async login(username, password, shouldSucceed = true) {
        try {
            console.log(` Attempting login with: ${username}`);
            
            await this.page.waitForLoadState('domcontentloaded');
            
            await this.page.waitForSelector('input[name="username"]', {
                timeout: 30000,
                state: 'visible'
            });
            
            console.log(' Username field found');
            
            await this.fill(this.usernameInput, username);
            await this.fill(this.passwordInput, password);
            
            console.log(' Credentials filled');
            
            await this.click(this.loginButton);
            
            console.log(' Login button clicked');
            
            if (shouldSucceed) {
                await this.page.waitForURL('**/dashboard/**', {
                    timeout: 30000
                });
                await this.page.waitForLoadState('networkidle');
                await this.page.locator(this.dashboardTitle).waitFor({
                    state: 'visible',
                    timeout: 10000
                });
                console.log(' Login successful!');
                return true;
            } else {
                await this.page.locator(this.errorMessage).waitFor({
                    state: 'visible',
                    timeout: 10000
                });
                console.log(' Invalid login - Error message displayed');
                return false;
            }
            
        } catch (error) {
            console.error(` Login failed: ${error.message}`);
            await this.page.screenshot({ 
                path: `login-failure-${Date.now()}.png`,
                fullPage: true 
            });
            throw error;
        }
    }

    async logoutUser() {
        try {
            console.log('🔓 Attempting logout...');
            
            // Wait for user menu
            await this.page.locator(this.userMenu).waitFor({
                state: 'visible',
                timeout: 10000
            });
            
            // Click user menu
            await this.click(this.userMenu);
            
            // Wait for dropdown
            await this.page.waitForTimeout(1000);
            
            // Click logout button
            const logoutBtn = this.page.locator('text=Logout');
            await logoutBtn.waitFor({ state: 'visible', timeout: 5000 });
            await logoutBtn.click();
            
            console.log(' Logout button clicked');
            
            // Wait for login page
            await this.page.waitForURL('**/login/**', {
                timeout: 30000
            });
            
            await this.page.waitForLoadState('networkidle');
            console.log(' Logout successful');
            
        } catch (error) {
            console.error(` Logout failed: ${error.message}`);
            throw error;
        }
    }

    async forceLogout() {
        try {
            console.log(' Force logging out...');
            
            // Clear all cookies
            const context = this.page.context();
            await context.clearCookies();
            
            // Clear localStorage
            await this.page.evaluate(() => {
                localStorage.clear();
                sessionStorage.clear();
            });
            
            // Go to login page
            await this.page.goto(this.loginPageUrl);
            await this.page.waitForLoadState('networkidle');
            
            console.log(' Force logout successful');
            
        } catch (error) {
            console.error(` Force logout failed: ${error.message}`);
            throw error;
        }
    }

    async hasError() {
        try {
            await this.page.locator(this.errorMessage).waitFor({
                state: 'visible',
                timeout: 3000
            });
            return true;
        } catch {
            return false;
        }
    }

    async getErrorText() {
        try {
            const error = this.page.locator(this.errorMessage);
            await error.waitFor({ state: 'visible', timeout: 3000 });
            return await error.textContent();
        } catch {
            return '';
        }
    }

    async isLoggedIn() {
        try {
            await this.page.locator(this.userMenu).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch {
            return false;
        }
    }

    async isOnLoginPage() {
        try {
            await this.page.locator('input[name="username"]').waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch {
            return false;
        }
    }
}

module.exports = LoginPage;