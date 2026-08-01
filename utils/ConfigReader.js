class ConfigReader {
    static get baseUrl() {
        // Use the correct URL (without trailing slash)
        return 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    }

    static get username() {
        return 'Admin';
    }

    static get password() {
        return 'admin123';
    }

    static getTestData(fileName) {
        try {
            const fs = require('fs');
            const path = require('path');
            const filePath = path.join(__dirname, '../testData', `${fileName}.json`);
            if (fs.existsSync(filePath)) {
                const data = fs.readFileSync(filePath, 'utf8');
                return JSON.parse(data);
            }
            return {};
        } catch (error) {
            console.error(`Error reading test data: ${error.message}`);
            return {};
        }
    }

    static get employeeData() {
        return this.getTestData('employeeData');
    }

    static get leaveData() {
        return this.getTestData('leaveData');
    }

    static get loginData() {
        return this.getTestData('loginData');
    }
}

module.exports = ConfigReader;