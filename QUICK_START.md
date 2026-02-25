# Quick Start Guide

This is a quick reference for getting started with the Automation Framework Template.

## ⚡ Quick Setup (5 Minutes)

### 1. Prerequisites Check
```bash
java -version    # Should be 11 or higher
mvn -version     # Should be 3.6 or higher
```

### 2. Clone and Setup
```bash
git clone https://github.com/Murugavel-QA/Automation-for-US-Projects.git
cd Automation-for-US-Projects
mvn clean install -DskipTests
```

### 3. Configure
Edit `src/test/resources/config/config.properties`:
```properties
base.url=https://your-app-url.com
browser=chrome
```

### 4. Run Sample Test
```bash
mvn clean test
```

## 📂 Project Structure

```
Automation-for-US-Projects/
├── src/main/java/com/automation/
│   ├── base/              → BaseTest, BasePage, DriverManager
│   ├── config/            → ConfigReader
│   ├── pages/             → Page Object Models (add your pages here)
│   ├── utils/             → ScreenshotUtil, ExcelUtil
│   └── listeners/         → TestListener, ExtentReportListener
├── src/test/java/com/automation/tests/
│   └── SampleTest.java    → Test Classes (add your tests here)
├── src/test/resources/
│   ├── config/            → config.properties
│   └── testdata/          → Test data files (JSON, Excel)
├── pom.xml                → Maven dependencies
├── testng.xml             → TestNG suite configuration
├── log4j2.xml             → Logging configuration
├── README.md              → Full documentation
├── TEMPLATE_GUIDE.md      → How to use as template
└── CONTRIBUTING.md        → Coding guidelines
```

## 🎯 Create Your First Test

### Step 1: Create Page Object
Create `src/main/java/com/automation/pages/LoginPage.java`:
```java
package com.automation.pages;

import com.automation.base.BasePage;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

public class LoginPage extends BasePage {
    @FindBy(id = "username")
    private WebElement usernameField;
    
    @FindBy(id = "password")
    private WebElement passwordField;
    
    @FindBy(id = "loginBtn")
    private WebElement loginButton;
    
    public LoginPage(WebDriver driver) {
        super(driver);
    }
    
    public void login(String username, String password) {
        sendKeys(usernameField, username);
        sendKeys(passwordField, password);
        click(loginButton);
    }
}
```

### Step 2: Create Test Class
Create `src/test/java/com/automation/tests/LoginTest.java`:
```java
package com.automation.tests;

import com.automation.base.BaseTest;
import com.automation.pages.LoginPage;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {
    
    @Test(description = "Verify successful login")
    public void testValidLogin() {
        LoginPage loginPage = new LoginPage(getDriver());
        loginPage.login("user@test.com", "password");
        // Add assertions
    }
}
```

### Step 3: Update testng.xml
```xml
<test name="Login Tests">
    <classes>
        <class name="com.automation.tests.LoginTest"/>
    </classes>
</test>
```

### Step 4: Run
```bash
mvn clean test
```

## 🔧 Common Commands

```bash
# Compile project
mvn clean compile

# Run all tests
mvn clean test

# Run specific test class
mvn clean test -Dtest=LoginTest

# Run with specific browser
mvn clean test -Dbrowser=firefox

# Run with custom suite
mvn clean test -DsuiteXmlFile=regression.xml

# Skip tests during build
mvn clean install -DskipTests

# Clean project
mvn clean
```

## 📊 Find Reports

After running tests, check these locations:
- **ExtentReports**: `reports/ExtentReport_[timestamp].html`
- **Logs**: `logs/automation.log`
- **Screenshots**: `screenshots/`
- **TestNG Reports**: `target/surefire-reports/`

## 🎨 Customize for Your Project

1. **Update pom.xml** - Change groupId, artifactId, name
2. **Update config.properties** - Set your app URL
3. **Delete sample files**:
   - `src/main/java/com/automation/pages/SamplePage.java`
   - `src/test/java/com/automation/tests/SampleTest.java`
4. **Create your pages** in `pages/` package
5. **Create your tests** in `tests/` package
6. **Update testng.xml** with your test classes

## 🐛 Troubleshooting

**Browser driver not found**
- WebDriverManager auto-downloads drivers
- Check internet connection

**Tests failing**
- Verify base.url in config.properties
- Check element locators in page objects
- Increase wait times if needed

**Compilation errors**
- Run `mvn clean install`
- Check Java version (must be 11+)
- Verify Maven installation

**Reports not generated**
- Check `reports/` directory is created
- Verify listeners in testng.xml

## 📚 Documentation

- **Full Documentation**: [README.md](README.md)
- **Template Usage**: [TEMPLATE_GUIDE.md](TEMPLATE_GUIDE.md)
- **Test Data Guide**: [TEST_DATA_GUIDE.md](TEST_DATA_GUIDE.md)
- **Contributing**: [CONTRIBUTING.md](CONTRIBUTING.md)

## 🆘 Need Help?

- Check the README.md for detailed documentation
- Create an issue on GitHub
- Contact: murugavel.mohan@sysarcinfomatix.com

## ✅ Framework Features

✓ Selenium WebDriver 4  
✓ TestNG Framework  
✓ Page Object Model  
✓ ExtentReports  
✓ Log4j2 Logging  
✓ WebDriverManager  
✓ Data-Driven Testing  
✓ Screenshot on Failure  
✓ Cross-Browser Support  
✓ Parallel Execution  
✓ CI/CD Ready  

---
**Happy Testing! 🚀**
