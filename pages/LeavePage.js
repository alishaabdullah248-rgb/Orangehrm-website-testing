const BasePage = require('./BasePage');

class LeavePage extends BasePage {
    constructor(page) {
        super(page);

        // Navigation
        this.leaveMenu = 'a[href*="leave"]';
        this.leaveBreadcrumb = '.oxd-topbar-header-breadcrumb-module';
        
        // Tabs
        this.applyTab = 'a[href*="applyLeave"]';
        this.leaveListTab = 'a[href*="leaveList"]';
        this.assignLeaveTab = 'a[href*="assignLeave"]';
        this.entitlementsTab = 'text=Entitlements';
        this.reportsTab = 'text=Reports';
        this.configureTab = 'text=Configure';
        
        // Navigation bar
        this.topbarNav = '.oxd-topbar-body-nav';
        
        // Search
        this.searchButton = 'button[type="submit"]';
        this.resetButton = 'button:has-text("Reset")';
        this.leaveTable = '.oxd-table';
        
        // Filters
        this.leaveTypeDropdown = '.oxd-select-wrapper:first-child';
        this.leaveStatusDropdown = '.oxd-select-wrapper:nth-child(2)';
        this.fromDate = 'input[placeholder="From"]';
        this.toDate = 'input[placeholder="To"]';
        
        // Apply Leave
        this.leaveTypeSelect = '.oxd-select-wrapper:first-child';
        this.fromDateInput = 'input[placeholder="yyyy-mm-dd"]:first-child';
        this.toDateInput = 'input[placeholder="yyyy-mm-dd"]:nth-child(2)';
        this.leaveComment = 'textarea';
        this.applyButton = 'button:has-text("Apply")';
    }

    async openLeave() {
        await this.page.locator(this.leaveMenu).first().click();
        await this.page.waitForLoadState('networkidle');
        await this.wait(this.leaveBreadcrumb);
    }

    async clickApplyLeave() {
        await this.click(this.applyTab);
        await this.page.waitForLoadState('networkidle');
    }

    async clickLeaveList() {
        await this.click(this.leaveListTab);
        await this.page.waitForLoadState('networkidle');
    }

    async clickAssignLeave() {
        await this.click(this.assignLeaveTab);
        await this.page.waitForLoadState('networkidle');
    }

    async searchLeaveRecords() {
        await this.click(this.searchButton);
        await this.page.waitForLoadState('networkidle');
    }

    async isLeaveTableVisible() {
        try {
            await this.page.locator(this.leaveTable).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async isNavBarVisible() {
        try {
            await this.page.locator(this.topbarNav).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async isTabVisible(tabName) {
        try {
            const tabSelectors = {
                'Apply': this.applyTab,
                'Leave List': this.leaveListTab,
                'Assign Leave': this.assignLeaveTab,
                'Entitlements': this.entitlementsTab,
                'Reports': this.reportsTab,
                'Configure': this.configureTab
            };
            
            const selector = tabSelectors[tabName];
            if (!selector) return false;
            
            await this.page.locator(selector).first().waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async selectLeaveType(leaveType) {
        await this.click(this.leaveTypeSelect);
        await this.page.waitForTimeout(500);
        await this.page.locator(`text=${leaveType}`).click();
    }

    async selectLeaveStatus(status) {
        await this.click(this.leaveStatusDropdown);
        await this.page.waitForTimeout(500);
        await this.page.locator(`text=${status}`).click();
    }

    async applyForLeave(leaveData) {
        await this.clickApplyLeave();
        
        if (leaveData.leaveType) {
            await this.selectLeaveType(leaveData.leaveType);
        }
        
        if (leaveData.fromDate) {
            await this.fill(this.fromDateInput, leaveData.fromDate);
        }
        
        if (leaveData.toDate) {
            await this.fill(this.toDateInput, leaveData.toDate);
        }
        
        if (leaveData.comment) {
            await this.fill(this.leaveComment, leaveData.comment);
        }
        
        await this.click(this.applyButton);
        await this.page.waitForLoadState('networkidle');
    }

    async getLeaveBalance(leaveType) {
        try {
            const balanceElement = this.page.locator(
                `.oxd-table-cell:has-text("${leaveType}") .oxd-amount`
            );
            await balanceElement.waitFor({ state: 'visible', timeout: 5000 });
            const balanceText = await balanceElement.textContent();
            return parseFloat(balanceText) || 0;
        } catch (error) {
            return 0;
        }
    }

    async resetLeaveSearch() {
        await this.click(this.resetButton);
        await this.page.waitForLoadState('networkidle');
    }

    async isStatusFilterVisible() {
        try {
            await this.page.locator(this.leaveStatusDropdown).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async verifyLeavePage() {
        await this.wait(this.leaveBreadcrumb);
        const breadcrumb = await this.page.locator(this.leaveBreadcrumb).textContent();
        return breadcrumb === 'Leave';
    }
}

module.exports = LeavePage;