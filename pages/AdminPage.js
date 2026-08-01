const BasePage = require('./BasePage');

class AdminPage extends BasePage {
    constructor(page) {
        super(page);

        // Navigation
        this.adminMenu = 'text=Admin';
        this.adminBreadcrumb = '.oxd-topbar-header-breadcrumb-module';
        
        // Search
        this.searchInput = '(//input[@class="oxd-input oxd-input--active"])[2]';
        this.searchButton = 'button[type="submit"]';
        this.resetButton = 'button:has-text("Reset")';
        this.addButton = 'button:has-text("Add")';
        this.deleteButton = 'button:has-text("Delete")';
        
        // Dropdowns
        this.userRoleDropdown = '.oxd-select-wrapper:first-child';
        this.statusDropdown = '.oxd-select-wrapper:nth-child(2)';
        
        // Table
        this.adminTable = '.oxd-table';
        this.tableBody = '.oxd-table-body';
        this.tableRows = '.oxd-table-row';
        this.recordsFound = '.orangehrm-records-found';
        
        // Search form
        this.searchForm = '.orangehrm-paper-container';
        
        // Employee name
        this.employeeNameInput = '(//input[@placeholder="Type for hints..."])[1]';
        this.employeeNameAutoComplete = '.oxd-autocomplete-option';
        
        // System user page
        this.systemUserTitle = '.oxd-text--h6';
        
        // Alert messages
        this.successMessage = '.oxd-alert-content--success';
        this.errorMessage = '.oxd-alert-content--error';
    }

    async openAdmin() {
        await this.click(this.adminMenu);
        await this.page.waitForLoadState('networkidle');
        await this.wait(this.adminBreadcrumb);
    }

    async searchUser(username) {
        await this.fill(this.searchInput, username);
        await this.click(this.searchButton);
        await this.page.waitForLoadState('networkidle');
    }

    async resetSearch() {
        await this.click(this.resetButton);
        await this.page.waitForLoadState('networkidle');
    }

    async clickAdd() {
        await this.click(this.addButton);
        await this.page.waitForLoadState('networkidle');
        await this.wait(this.systemUserTitle);
    }

    async selectUserRole(role) {
        await this.click(this.userRoleDropdown);
        await this.page.waitForTimeout(500);
        await this.page.locator(`.oxd-select-option:has-text("${role}")`).click();
    }

    async selectStatus(status) {
        await this.click(this.statusDropdown);
        await this.page.waitForTimeout(500);
        await this.page.locator(`.oxd-select-option:has-text("${status}")`).click();
    }

    async fillEmployeeName(name) {
        await this.fill(this.employeeNameInput, name);
        await this.page.waitForTimeout(1000);
        await this.page.locator(this.employeeNameAutoComplete).first().click();
    }

    async searchWithFilters(filters) {
        if (filters.username) {
            await this.fill(this.searchInput, filters.username);
        }
        
        if (filters.userRole) {
            await this.selectUserRole(filters.userRole);
        }
        
        if (filters.status) {
            await this.selectStatus(filters.status);
        }
        
        if (filters.employeeName) {
            await this.fillEmployeeName(filters.employeeName);
        }
        
        await this.click(this.searchButton);
        await this.page.waitForLoadState('networkidle');
    }

    async getResultsCount() {
        try {
            const text = await this.page.locator(this.recordsFound).textContent();
            const match = text.match(/\d+/);
            return match ? parseInt(match[0]) : 0;
        } catch (error) {
            return 0;
        }
    }

    async hasRecords() {
        const count = await this.getResultsCount();
        return count > 0;
    }

    async getTableData() {
        try {
            const rows = await this.page.locator(this.tableRows).all();
            const data = [];
            
            for (let i = 1; i < rows.length; i++) {
                const columns = await rows[i].locator('.oxd-table-cell').all();
                data.push({
                    username: await columns[1]?.textContent() || '',
                    userRole: await columns[2]?.textContent() || '',
                    employeeName: await columns[3]?.textContent() || '',
                    status: await columns[4]?.textContent() || ''
                });
            }
            
            return data;
        } catch (error) {
            return [];
        }
    }

    async getFirstRowData() {
        try {
            const rows = await this.page.locator(this.tableRows).all();
            if (rows.length > 1) {
                const firstRow = rows[1];
                const columns = await firstRow.locator('.oxd-table-cell').all();
                return {
                    username: await columns[1]?.textContent() || '',
                    userRole: await columns[2]?.textContent() || '',
                    employeeName: await columns[3]?.textContent() || '',
                    status: await columns[4]?.textContent() || ''
                };
            }
            return null;
        } catch (error) {
            return null;
        }
    }

    async isTableDisplayed() {
        try {
            await this.page.locator(this.adminTable).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async deleteFirstUser() {
        try {
            const rows = await this.page.locator(this.tableRows).all();
            if (rows.length > 1) {
                const firstRow = rows[1];
                const deleteBtn = firstRow.locator('.oxd-icon-button:has(.bi-trash)');
                await deleteBtn.click();
                await this.page.waitForTimeout(500);
                await this.click('.oxd-button--label-danger');
                await this.page.waitForLoadState('networkidle');
                return true;
            }
            return false;
        } catch (error) {
            return false;
        }
    }

    async isAddButtonVisible() {
        try {
            await this.page.locator(this.addButton).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async isResetButtonVisible() {
        try {
            await this.page.locator(this.resetButton).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async getSearchInputValue() {
        try {
            return await this.page.locator(this.searchInput).inputValue();
        } catch (error) {
            return '';
        }
    }

    async verifyAdminPage() {
        await this.wait(this.adminBreadcrumb);
        const breadcrumb = await this.page.locator(this.adminBreadcrumb).textContent();
        return breadcrumb === 'Admin';
    }
}

module.exports = AdminPage;