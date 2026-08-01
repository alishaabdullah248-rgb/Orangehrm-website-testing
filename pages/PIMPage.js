const BasePage = require('./BasePage');

class PIMPage extends BasePage {
    constructor(page) {
        super(page);

        // Navigation
        this.pimMenu = 'text=PIM';
        this.pimBreadcrumb = '.oxd-topbar-header-breadcrumb-module';
        
        // Add Employee
        this.addEmployeeBtn = 'button:has-text("Add")';
        this.firstName = 'input[name="firstName"]';
        this.middleName = 'input[name="middleName"]';
        this.lastName = 'input[name="lastName"]';
        this.employeeId = 'input[class*="employeeId"]';
        this.saveBtn = 'button:has-text("Save")';
        
        // Personal Details
        this.personalDetailsTitle = '.oxd-text--h6.orangehrm-main-title';
        this.personalDetailsForm = '.orangehrm-edit-employee-content';
        
        // Search
        this.searchInput = 'input[placeholder="Type for hints..."]';
        this.searchButton = 'button[type="submit"]';
        this.resetButton = 'button:has-text("Reset")';
        this.employeeListTable = '.oxd-table';
        this.tableRows = '.oxd-table-row';
        
        // Edit/Delete
        this.editButton = '.oxd-icon-button:has(.bi-pencil)';
        this.deleteButton = '.oxd-icon-button:has(.bi-trash)';
        this.confirmDeleteButton = '.oxd-button--label-danger';
        
        // Employee details
        this.employeeName = '.oxd-userdropdown-name';
        this.employeeProfileImage = '.employee-image';
        this.employeeListUrl = '/web/index.php/pim/viewEmployeeList';
    }

    async openPIM() {
        await this.click(this.pimMenu);
        await this.page.waitForLoadState('networkidle');
        await this.wait(this.pimBreadcrumb);
    }

    async clickAdd() {
        await this.click(this.addEmployeeBtn);
        await this.page.waitForLoadState('networkidle');
    }

    async addEmployee(firstName, middleName, lastName, employeeId = '') {
        await this.click(this.addEmployeeBtn);
        await this.page.waitForLoadState('networkidle');
        
        await this.fill(this.firstName, firstName);
        if (middleName) {
            await this.fill(this.middleName, middleName);
        }
        await this.fill(this.lastName, lastName);
        
        if (employeeId) {
            await this.fill(this.employeeId, employeeId);
        }
        
        await this.click(this.saveBtn);
        await this.page.waitForLoadState('networkidle');
        
     
        await this.page.locator('.orangehrm-edit-employee-content').waitFor({
            state: 'visible',
            timeout: 10000
        });
    }

    async searchEmployee(name) {
        await this.fill(this.searchInput, name);
        await this.page.waitForTimeout(1000);
        await this.page.locator('.oxd-autocomplete-option').first().click();
        await this.click(this.searchButton);
        await this.page.waitForLoadState('networkidle');
    }

    async searchEmployeeById(employeeId) {
        await this.fill(this.employeeId, employeeId);
        await this.click(this.searchButton);
        await this.page.waitForLoadState('networkidle');
    }

    async isEmployeeListVisible() {
        try {
            await this.page.locator(this.employeeListTable).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async getEmployeeCount() {
        try {
            const rows = await this.page.locator(this.tableRows).all();
            return Math.max(0, rows.length - 1);
        } catch (error) {
            return 0;
        }
    }

    async editFirstEmployee(updates) {
        try {
            const rows = await this.page.locator(this.tableRows).all();
            if (rows.length > 1) {
                const firstRow = rows[1];
                const editBtn = firstRow.locator(this.editButton);
                await editBtn.click();
                await this.page.waitForLoadState('networkidle');
                
                if (updates.firstName) {
                    await this.clear(this.firstName);
                    await this.fill(this.firstName, updates.firstName);
                }
                
                if (updates.middleName) {
                    await this.clear(this.middleName);
                    await this.fill(this.middleName, updates.middleName);
                }
                
                if (updates.lastName) {
                    await this.clear(this.lastName);
                    await this.fill(this.lastName, updates.lastName);
                }
                
                await this.click(this.saveBtn);
                await this.page.waitForLoadState('networkidle');
                return true;
            }
            return false;
        } catch (error) {
            return false;
        }
    }

    async deleteFirstEmployee() {
        try {
            const rows = await this.page.locator(this.tableRows).all();
            if (rows.length > 1) {
                const firstRow = rows[1];
                const deleteBtn = firstRow.locator(this.deleteButton);
                await deleteBtn.click();
                await this.page.waitForTimeout(500);
                await this.click(this.confirmDeleteButton);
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
            await this.page.locator(this.addEmployeeBtn).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async getEmployeeDetails() {
        try {
            return {
                firstName: await this.page.locator(this.firstName).inputValue(),
                middleName: await this.page.locator(this.middleName).inputValue(),
                lastName: await this.page.locator(this.lastName).inputValue(),
                employeeId: await this.page.locator(this.employeeId).inputValue()
            };
        } catch (error) {
            return null;
        }
    }

    async isEmployeeInList(name) {
        try {
            await this.page.locator(`.oxd-table-body >> text="${name}"`)
                .waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    async resetEmployeeSearch() {
        await this.click(this.resetButton);
        await this.page.waitForLoadState('networkidle');
    }

    async getFirstEmployee() {
        try {
            const rows = await this.page.locator(this.tableRows).all();
            if (rows.length > 1) {
                const firstRow = rows[1];
                const columns = await firstRow.locator('.oxd-table-cell').all();
                return {
                    firstName: await columns[1]?.textContent() || '',
                    lastName: await columns[2]?.textContent() || '',
                    employeeId: await columns[0]?.textContent() || ''
                };
            }
            return null;
        } catch (error) {
            return null;
        }
    }

    async waitForEmployeeDetails() {
        await this.page.locator('.orangehrm-edit-employee-content').waitFor({
            state: 'visible',
            timeout: 10000
        });
        await this.page.waitForLoadState('networkidle');
    }

    async isProfileImageVisible() {
        try {
            await this.page.locator(this.employeeProfileImage).waitFor({
                state: 'visible',
                timeout: 5000
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    async verifyPIMPage() {
        await this.wait(this.pimBreadcrumb);
        const breadcrumb = await this.page.locator(this.pimBreadcrumb).textContent();
        return breadcrumb === 'PIM';
    }

    async goToEmployeeList() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = PIMPage;