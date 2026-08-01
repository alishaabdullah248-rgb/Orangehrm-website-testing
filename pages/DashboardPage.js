class DashboardPage {
    constructor(page) {
        this.page = page;
        
        this.dashboardTitle = page.getByRole('heading', { name: 'Dashboard' });
        this.userMenu = page.locator('.oxd-userdropdown-tab');
        this.quickLaunch = page.locator('.oxd-topbar-header');
        this.dashboardGrid = page.locator('.orangehrm-dashboard-grid');
        this.dashboardWidgets = page.locator('.oxd-sheet');
        this.welcomeMessage = page.locator('.oxd-topbar-header-title');
        this.timeAtWork = page.locator('.oxd-amount-time');
        this.myActions = page.locator('.orangehrm-quick-launch');
        this.leaveRequest = page.locator('.orangehrm-leave-request');
        this.dashboardBreadcrumb = '.oxd-topbar-header-breadcrumb-module';
    }

    async isDashboardLoaded() {
        try {
            await this.page.waitForURL(/dashboard/);
            await this.page.waitForLoadState('networkidle');
            await this.dashboardTitle.waitFor({ state: 'visible', timeout: 10000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    async getDashboardTitle() {
        try {
            return await this.dashboardTitle.textContent();
        } catch (error) {
            return '';
        }
    }

    async isUserMenuVisible() {
        try {
            await this.userMenu.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    async isQuickLaunchVisible() {
        try {
            await this.quickLaunch.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    async isDashboardGridVisible() {
        try {
            await this.dashboardGrid.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    async getWidgetCount() {
        try {
            return await this.dashboardWidgets.count();
        } catch (error) {
            return 0;
        }
    }

    async getWelcomeMessage() {
        try {
            return await this.welcomeMessage.textContent();
        } catch (error) {
            return '';
        }
    }

    async isTimeAtWorkVisible() {
        try {
            await this.timeAtWork.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    async isMyActionsVisible() {
        try {
            await this.myActions.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    async clickQuickLaunchAction(action) {
        try {
            await this.page.locator(`text=${action}`).first().click();
            await this.page.waitForLoadState('networkidle');
        } catch (error) {
            throw error;
        }
    }

    async getEmployeeCount() {
        try {
            const countElement = this.page.locator('.oxd-amount');
            await countElement.first().waitFor({ state: 'visible', timeout: 5000 });
            const countText = await countElement.first().textContent();
            return parseInt(countText) || 0;
        } catch (error) {
            return 0;
        }
    }

    async refreshDashboard() {
        await this.page.reload();
        await this.page.waitForLoadState('networkidle');
        await this.dashboardTitle.waitFor({ state: 'visible', timeout: 10000 });
    }

    async getCurrentUrl() {
        return this.page.url();
    }

    async isOnDashboard() {
        const url = await this.getCurrentUrl();
        return url.includes('dashboard');
    }

    async verifyDashboardBreadcrumb() {
        try {
            await this.page.locator(this.dashboardBreadcrumb).waitFor({
                state: 'visible',
                timeout: 5000
            });
            const text = await this.page.locator(this.dashboardBreadcrumb).textContent();
            return text === 'Dashboard';
        } catch (error) {
            return false;
        }
    }
}

module.exports = DashboardPage;