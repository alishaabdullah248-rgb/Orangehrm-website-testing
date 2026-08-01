# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboard\dashboard.spec.js >> Dashboard Module Tests >> TC13 - Dashboard Loads Successfully
- Location: tests\dashboard\dashboard.spec.js:27:5

# Error details

```
Error: page.screenshot: Target page, context or browser has been closed
```

# Test source

```ts
  1   | const BasePage = require('./BasePage');
  2   | 
  3   | class LoginPage extends BasePage {
  4   |     constructor(page) {
  5   |         super(page);
  6   |         
  7   |         this.usernameInput = 'input[name="username"]';
  8   |         this.passwordInput = 'input[name="password"]';
  9   |         this.loginButton = 'button[type="submit"]';
  10  |         this.userMenu = '.oxd-userdropdown-tab';
  11  |         this.userMenuName = '.oxd-userdropdown-name';
  12  |         this.logoutButton = 'text=Logout';
  13  |         this.dashboardTitle = '.oxd-topbar-header-title';
  14  |         this.errorMessage = '.oxd-alert-content--error';
  15  |         this.loginPageUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  16  |     }
  17  | 
  18  |     /**
  19  |      * Login method - handles both valid and invalid logins
  20  |      */
  21  |     async login(username, password, shouldSucceed = true) {
  22  |         try {
  23  |             console.log(`🔐 Attempting login with: ${username}`);
  24  |             
  25  |             await this.page.waitForLoadState('domcontentloaded');
  26  |             
  27  |             await this.page.waitForSelector('input[name="username"]', {
  28  |                 timeout: 30000,
  29  |                 state: 'visible'
  30  |             });
  31  |             
  32  |             console.log('✅ Username field found');
  33  |             
  34  |             await this.fill(this.usernameInput, username);
  35  |             await this.fill(this.passwordInput, password);
  36  |             
  37  |             console.log('✅ Credentials filled');
  38  |             
  39  |             await this.click(this.loginButton);
  40  |             
  41  |             console.log('✅ Login button clicked');
  42  |             
  43  |             if (shouldSucceed) {
  44  |                 await this.page.waitForURL('**/dashboard/**', {
  45  |                     timeout: 30000
  46  |                 });
  47  |                 await this.page.waitForLoadState('networkidle');
  48  |                 await this.page.locator(this.dashboardTitle).waitFor({
  49  |                     state: 'visible',
  50  |                     timeout: 10000
  51  |                 });
  52  |                 console.log('✅ Login successful!');
  53  |                 return true;
  54  |             } else {
  55  |                 await this.page.locator(this.errorMessage).waitFor({
  56  |                     state: 'visible',
  57  |                     timeout: 10000
  58  |                 });
  59  |                 console.log('✅ Invalid login - Error message displayed');
  60  |                 return false;
  61  |             }
  62  |             
  63  |         } catch (error) {
  64  |             console.error(`❌ Login failed: ${error.message}`);
> 65  |             await this.page.screenshot({ 
      |                             ^ Error: page.screenshot: Target page, context or browser has been closed
  66  |                 path: `login-failure-${Date.now()}.png`,
  67  |                 fullPage: true 
  68  |             });
  69  |             throw error;
  70  |         }
  71  |     }
  72  | 
  73  |     /**
  74  |      * Regular Logout - Click logout button
  75  |      */
  76  |     async logoutUser() {
  77  |         try {
  78  |             console.log('🔓 Attempting logout...');
  79  |             
  80  |             // Wait for user menu
  81  |             await this.page.locator(this.userMenu).waitFor({
  82  |                 state: 'visible',
  83  |                 timeout: 10000
  84  |             });
  85  |             
  86  |             // Click user menu
  87  |             await this.click(this.userMenu);
  88  |             
  89  |             // Wait for dropdown
  90  |             await this.page.waitForTimeout(1000);
  91  |             
  92  |             // Click logout button
  93  |             const logoutBtn = this.page.locator('text=Logout');
  94  |             await logoutBtn.waitFor({ state: 'visible', timeout: 5000 });
  95  |             await logoutBtn.click();
  96  |             
  97  |             console.log('✅ Logout button clicked');
  98  |             
  99  |             // Wait for login page
  100 |             await this.page.waitForURL('**/login/**', {
  101 |                 timeout: 30000
  102 |             });
  103 |             
  104 |             await this.page.waitForLoadState('networkidle');
  105 |             console.log('✅ Logout successful');
  106 |             
  107 |         } catch (error) {
  108 |             console.error(`❌ Logout failed: ${error.message}`);
  109 |             throw error;
  110 |         }
  111 |     }
  112 | 
  113 |     /**
  114 |      * ✅ FORCE LOGOUT - Clear cookies and go to login page
  115 |      * This is the method your test is trying to call
  116 |      */
  117 |     async forceLogout() {
  118 |         try {
  119 |             console.log('🔓 Force logging out...');
  120 |             
  121 |             // Clear all cookies
  122 |             const context = this.page.context();
  123 |             await context.clearCookies();
  124 |             
  125 |             // Clear localStorage
  126 |             await this.page.evaluate(() => {
  127 |                 localStorage.clear();
  128 |                 sessionStorage.clear();
  129 |             });
  130 |             
  131 |             // Go to login page
  132 |             await this.page.goto(this.loginPageUrl);
  133 |             await this.page.waitForLoadState('networkidle');
  134 |             
  135 |             console.log('✅ Force logout successful');
  136 |             
  137 |         } catch (error) {
  138 |             console.error(`❌ Force logout failed: ${error.message}`);
  139 |             throw error;
  140 |         }
  141 |     }
  142 | 
  143 |     /**
  144 |      * Check if error message is visible
  145 |      */
  146 |     async hasError() {
  147 |         try {
  148 |             await this.page.locator(this.errorMessage).waitFor({
  149 |                 state: 'visible',
  150 |                 timeout: 3000
  151 |             });
  152 |             return true;
  153 |         } catch {
  154 |             return false;
  155 |         }
  156 |     }
  157 | 
  158 |     /**
  159 |      * Get error message text
  160 |      */
  161 |     async getErrorText() {
  162 |         try {
  163 |             const error = this.page.locator(this.errorMessage);
  164 |             await error.waitFor({ state: 'visible', timeout: 3000 });
  165 |             return await error.textContent();
```