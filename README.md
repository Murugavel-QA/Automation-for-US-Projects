# Automation Framework Template

A comprehensive Selenium-based test automation framework template for US Projects. This framework provides a solid foundation for creating robust, maintainable, and scalable automation projects.

## 🚀 Framework Features

- **Page Object Model (POM)** - Improved code reusability and maintainability
- **TestNG Integration** - Powerful test configuration and parallel execution
- **ExtentReports** - Beautiful HTML test reports with screenshots
- **WebDriverManager** - Automatic browser driver management
- **Log4j2** - Comprehensive logging mechanism
- **Data-Driven Testing** - Support for Excel and JSON test data
- **Screenshot on Failure** - Automatic screenshot capture for failed tests
- **Configuration Management** - Centralized configuration via properties file
- **Reusable Components** - Base classes and utility methods
- **Cross-Browser Support** - Chrome, Firefox, Edge
- **Headless Execution** - Support for headless browser testing

## 📋 Prerequisites

- Java JDK 11 or higher
- Maven 3.6 or higher
- IDE (IntelliJ IDEA, Eclipse, or VS Code)
- Git

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Murugavel-QA/Automation-for-US-Projects.git
cd Automation-for-US-Projects
```

### 2. Install Dependencies
```bash
mvn clean install -DskipTests
```

### 3. Configure the Framework
Update the configuration file at `src/test/resources/config/config.properties`:
- Set your application URL
- Choose browser (chrome, firefox, edge)
- Configure timeout values
- Set environment (qa, staging, production)

### 4. Verify Setup
```bash
mvn clean test
```

## 📁 Project Structure

```
Automation-for-US-Projects/
├── src/
│   ├── main/
│   │   └── java/
│   │       └── com/
│   │           └── automation/
│   │               ├── base/              # Base classes
│   │               │   ├── BaseTest.java
│   │               │   ├── BasePage.java
│   │               │   └── DriverManager.java
│   │               ├── config/            # Configuration readers
│   │               │   └── ConfigReader.java
│   │               ├── pages/             # Page Object Models
│   │               │   └── SamplePage.java
│   │               ├── utils/             # Utility classes
│   │               │   ├── ScreenshotUtil.java
│   │               │   └── ExcelUtil.java
│   │               └── listeners/         # TestNG listeners
│   │                   ├── TestListener.java
│   │                   └── ExtentReportListener.java
│   └── test/
│       ├── java/
│       │   └── com/
│       │       └── automation/
│       │           └── tests/             # Test classes
│       │               └── SampleTest.java
│       └── resources/
│           ├── config/                    # Configuration files
│           │   └── config.properties
│           └── testdata/                  # Test data files
│               └── testdata.json
├── pom.xml                                # Maven configuration
├── testng.xml                             # TestNG suite configuration
├── log4j2.xml                             # Logging configuration
├── .gitignore                             # Git ignore file
└── README.md                              # This file
```

## 🎯 Usage

### Running Tests

#### Run all tests
```bash
mvn clean test
```

#### Run specific test suite
```bash
mvn clean test -DsuiteXmlFile=testng.xml
```

#### Run with specific browser
```bash
mvn clean test -Dbrowser=chrome
```

#### Run in headless mode
Update `config.properties` and set `headless.mode=true`, then:
```bash
mvn clean test
```

#### Run specific test class
```bash
mvn clean test -Dtest=SampleTest
```

#### Run specific test method
```bash
mvn clean test -Dtest=SampleTest#verifyPageTitle
```

### Creating New Tests

#### 1. Create a Page Object
Create a new class in `src/main/java/com/automation/pages/`:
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

#### 2. Create a Test Class
Create a new class in `src/test/java/com/automation/tests/`:
```java
package com.automation.tests;

import com.automation.base.BaseTest;
import com.automation.pages.LoginPage;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {
    
    @Test
    public void verifySuccessfulLogin() {
        LoginPage loginPage = new LoginPage(getDriver());
        loginPage.login("testuser@example.com", "Test@123");
        // Add assertions
    }
}
```

#### 3. Update TestNG Suite
Add your test class to `testng.xml`:
```xml
<test name="Login Tests">
    <classes>
        <class name="com.automation.tests.LoginTest"/>
    </classes>
</test>
```

## 📊 Reports

### ExtentReports
After test execution, HTML reports are generated in the `reports/` directory.
Open the latest HTML file in a browser to view detailed test results with screenshots.

### Logs
Detailed logs are available in the `logs/` directory.

### Screenshots
Failed test screenshots are automatically captured in the `screenshots/` directory.

## ⚙️ Configuration

### Browser Configuration
Edit `src/test/resources/config/config.properties`:
```properties
browser=chrome           # chrome, firefox, edge
headless.mode=false      # true for headless execution
```

### Timeout Configuration
```properties
implicit.wait=10         # Implicit wait in seconds
explicit.wait=20         # Explicit wait in seconds
page.load.timeout=30     # Page load timeout in seconds
```

### Parallel Execution
Edit `testng.xml` to configure parallel execution:
```xml
<suite name="Test Suite" parallel="tests" thread-count="3">
```

## 🔧 Customization

### Adding New Utility Classes
Create utility classes in `src/main/java/com/automation/utils/`

### Adding New Listeners
Create listener classes in `src/main/java/com/automation/listeners/` and register them in `testng.xml`

### Adding Test Data
- **JSON**: Add files to `src/test/resources/testdata/`
- **Excel**: Add files to `src/test/resources/testdata/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 Best Practices

1. **Follow Page Object Model** - Keep page elements and methods in page classes
2. **Use Descriptive Names** - Test methods and variables should be self-explanatory
3. **Implement Wait Strategies** - Use explicit waits instead of Thread.sleep()
4. **Write Atomic Tests** - Each test should be independent
5. **Use Test Data Files** - Avoid hardcoding test data
6. **Add Proper Logging** - Log important actions and verifications
7. **Handle Exceptions** - Implement proper exception handling
8. **Keep Tests Maintainable** - Write clean, readable code
9. **Use Assertions Wisely** - Add meaningful assertions
10. **Document Your Code** - Add comments for complex logic

## 🐛 Troubleshooting

### Common Issues

**Browser driver not found**
- Solution: WebDriverManager automatically downloads drivers. Ensure you have internet connection.

**Tests failing on different machines**
- Solution: Check configuration in `config.properties`, ensure all paths are relative.

**Element not found exceptions**
- Solution: Increase wait times in `config.properties` or add explicit waits.

**Report not generated**
- Solution: Ensure `reports/` directory exists or will be created automatically.

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support and questions, please contact:
- Email: murugavel.mohan@sysarcinfomatix.com
- Repository: https://github.com/Murugavel-QA/Automation-for-US-Projects

## 🎓 Resources

- [Selenium Documentation](https://www.selenium.dev/documentation/)
- [TestNG Documentation](https://testng.org/doc/documentation-main.html)
- [ExtentReports Documentation](https://www.extentreports.com/docs/versions/5/java/index.html)
- [Maven Documentation](https://maven.apache.org/guides/) 
