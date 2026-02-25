# Template Usage Guide

This guide explains how to use this repository as a template for creating new automation projects.

## 🎯 Purpose

This repository serves as a standardized template for all US Projects automation initiatives. It provides:
- Consistent structure across all automation projects
- Pre-configured best practices and patterns
- Reusable components and utilities
- Standardized reporting and logging

## 📋 Using This Template

### Option 1: GitHub Template (Recommended)

1. **Navigate to the repository** on GitHub
2. **Click "Use this template"** button (green button near the top)
3. **Enter your new repository details**:
   - Repository name (e.g., `Project-Name-Automation`)
   - Description
   - Choose Public or Private
4. **Click "Create repository from template"**
5. **Clone your new repository**:
   ```bash
   git clone https://github.com/YOUR-ORG/YOUR-NEW-REPO.git
   cd YOUR-NEW-REPO
   ```

### Option 2: Manual Clone and Customize

1. **Clone this template**:
   ```bash
   git clone https://github.com/Murugavel-QA/Automation-for-US-Projects.git
   cd Automation-for-US-Projects
   ```

2. **Remove existing git history**:
   ```bash
   rm -rf .git
   git init
   ```

3. **Create new remote repository** on GitHub

4. **Add remote and push**:
   ```bash
   git remote add origin https://github.com/YOUR-ORG/YOUR-NEW-REPO.git
   git add .
   git commit -m "Initial commit from template"
   git branch -M main
   git push -u origin main
   ```

## 🔧 Customization Steps

After creating your project from this template, follow these steps:

### 1. Update Project Information

#### pom.xml
```xml
<groupId>com.yourcompany</groupId>
<artifactId>your-project-automation</artifactId>
<version>1.0.0</version>
<name>Your Project Automation</name>
<description>Automation framework for Your Project</description>
```

#### README.md
- Update project title and description
- Update repository URLs
- Update contact information
- Add project-specific information

### 2. Configure Application Settings

#### src/test/resources/config/config.properties
```properties
# Update with your application details
base.url=https://your-application-url.com
environment=qa

# Update browser preferences
browser=chrome
headless.mode=false

# Adjust timeouts as needed for your application
implicit.wait=10
explicit.wait=20
page.load.timeout=30
```

### 3. Remove Sample Code

Delete or modify these example files:
- `src/main/java/com/automation/pages/SamplePage.java`
- `src/test/java/com/automation/tests/SampleTest.java`
- `src/test/resources/testdata/testdata.json` (update with your test data)

### 4. Create Your Page Objects

Create page objects for your application in `src/main/java/com/automation/pages/`:

**Example: LoginPage.java**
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
    
    @FindBy(xpath = "//button[@type='submit']")
    private WebElement loginButton;
    
    public LoginPage(WebDriver driver) {
        super(driver);
    }
    
    public void enterUsername(String username) {
        sendKeys(usernameField, username);
    }
    
    public void enterPassword(String password) {
        sendKeys(passwordField, password);
    }
    
    public void clickLogin() {
        click(loginButton);
    }
    
    public void login(String username, String password) {
        enterUsername(username);
        enterPassword(password);
        clickLogin();
    }
}
```

### 5. Create Your Test Cases

Create test classes in `src/test/java/com/automation/tests/`:

**Example: LoginTest.java**
```java
package com.automation.tests;

import com.automation.base.BaseTest;
import com.automation.pages.LoginPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {
    
    @Test(priority = 1, description = "Verify successful login with valid credentials")
    public void testValidLogin() {
        logger.info("Starting test: testValidLogin");
        
        LoginPage loginPage = new LoginPage(getDriver());
        loginPage.login("testuser@example.com", "Test@123");
        
        // Add your assertions
        String currentUrl = getDriver().getCurrentUrl();
        Assert.assertTrue(currentUrl.contains("dashboard"), "Should navigate to dashboard");
        
        logger.info("Test completed successfully");
    }
    
    @Test(priority = 2, description = "Verify login fails with invalid credentials")
    public void testInvalidLogin() {
        logger.info("Starting test: testInvalidLogin");
        
        LoginPage loginPage = new LoginPage(getDriver());
        loginPage.login("invalid@example.com", "Wrong@123");
        
        // Add your assertions
        // Assert error message is displayed
        
        logger.info("Test completed successfully");
    }
}
```

### 6. Update TestNG Suite

Update `testng.xml` with your test classes:
```xml
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd" >
<suite name="Your Project Test Suite" verbose="1" parallel="tests" thread-count="3">
    
    <parameter name="browser" value="chrome"/>
    <parameter name="environment" value="qa"/>
    
    <listeners>
        <listener class-name="com.automation.listeners.TestListener"/>
        <listener class-name="com.automation.listeners.ExtentReportListener"/>
    </listeners>
    
    <test name="Login Tests">
        <classes>
            <class name="com.automation.tests.LoginTest"/>
        </classes>
    </test>
    
    <test name="Search Tests">
        <classes>
            <class name="com.automation.tests.SearchTest"/>
        </classes>
    </test>
    
</suite>
```

### 7. Add Test Data

#### JSON Test Data (src/test/resources/testdata/testdata.json)
```json
{
  "loginData": {
    "validUser": {
      "username": "testuser@example.com",
      "password": "Test@123"
    },
    "invalidUser": {
      "username": "invalid@example.com",
      "password": "Wrong@123"
    }
  }
}
```

#### Excel Test Data
Create Excel files in `src/test/resources/testdata/` for data-driven tests.

### 8. Package Naming Convention

Rename packages to match your organization:
```java
com.automation.*     →  com.yourcompany.projectname.*
```

Use IDE refactoring tools (Right-click → Refactor → Rename) to update all references.

## 📦 Directory Structure Customization

### Adding New Modules

You can organize tests by feature/module:

```
src/test/java/com/automation/tests/
├── login/
│   ├── LoginTest.java
│   └── LogoutTest.java
├── search/
│   ├── BasicSearchTest.java
│   └── AdvancedSearchTest.java
└── checkout/
    ├── AddToCartTest.java
    └── PaymentTest.java
```

### Adding API Tests (Optional)

If your project needs API testing:

1. Add REST Assured dependency to `pom.xml`:
```xml
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>rest-assured</artifactId>
    <version>5.4.0</version>
</dependency>
```

2. Create API test structure:
```
src/test/java/com/automation/
├── api/
│   ├── base/
│   │   └── BaseApiTest.java
│   ├── tests/
│   │   └── UserApiTest.java
│   └── utils/
│       └── ApiUtil.java
```

### Adding Mobile Tests (Optional)

For mobile automation using Appium:

1. Add Appium dependency to `pom.xml`
2. Create mobile test structure
3. Add mobile-specific configuration

## 🎨 Customization Options

### Custom Utilities

Add project-specific utilities in `src/main/java/com/automation/utils/`:
- DateUtil.java
- StringUtil.java
- FileUtil.java
- DatabaseUtil.java
- ApiUtil.java

### Custom Listeners

Add project-specific listeners in `src/main/java/com/automation/listeners/`:
- RetryAnalyzer.java (for test retries)
- CustomReportListener.java
- SlackNotificationListener.java

### Custom Annotations

Create custom annotations for test categorization:
```java
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface Smoke {
}

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface Regression {
}
```

## 🚀 Running Your Tests

### Local Execution
```bash
# Run all tests
mvn clean test

# Run specific suite
mvn clean test -DsuiteXmlFile=testng.xml

# Run with specific browser
mvn clean test -Dbrowser=firefox

# Run specific test group
mvn clean test -Dgroups=smoke
```

### CI/CD Integration

#### GitHub Actions
Create `.github/workflows/test.yml`:
```yaml
name: Automation Tests

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    - name: Set up JDK 11
      uses: actions/setup-java@v2
      with:
        java-version: '11'
        distribution: 'adopt'
    - name: Run tests
      run: mvn clean test
    - name: Upload reports
      uses: actions/upload-artifact@v2
      with:
        name: test-reports
        path: reports/
```

#### Jenkins
Create `Jenkinsfile`:
```groovy
pipeline {
    agent any
    
    tools {
        maven 'Maven-3.6'
        jdk 'JDK-11'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Test') {
            steps {
                sh 'mvn clean test'
            }
        }
        
        stage('Report') {
            steps {
                publishHTML([
                    reportDir: 'reports',
                    reportFiles: '*.html',
                    reportName: 'Test Report'
                ])
            }
        }
    }
}
```

## 📊 Best Practices

1. **Maintain Template Updates**: Periodically sync with the template repository for improvements
2. **Document Changes**: Keep README updated with project-specific information
3. **Code Reviews**: Implement peer review process for test code
4. **Version Control**: Use semantic versioning for releases
5. **Test Organization**: Group tests logically (smoke, regression, etc.)
6. **Data Management**: Keep test data separate from code
7. **Logging**: Use appropriate log levels (INFO, DEBUG, ERROR)
8. **Screenshots**: Capture on failures for debugging
9. **Assertions**: Use meaningful assertion messages
10. **Cleanup**: Remove unused imports and commented code

## 🔄 Keeping Up-to-Date

To get updates from the template:

1. **Add template as upstream**:
   ```bash
   git remote add template https://github.com/Murugavel-QA/Automation-for-US-Projects.git
   ```

2. **Fetch template changes**:
   ```bash
   git fetch template
   ```

3. **Merge template updates** (carefully):
   ```bash
   git merge template/main --allow-unrelated-histories
   ```

4. **Resolve conflicts** and commit

## 📞 Support

For questions or issues with the template:
- Create an issue in the template repository
- Contact: murugavel.mohan@sysarcinfomatix.com

## ✅ Checklist for New Projects

- [ ] Create repository from template
- [ ] Update pom.xml with project details
- [ ] Update README.md with project information
- [ ] Configure config.properties with application URL
- [ ] Remove sample page objects and tests
- [ ] Create your page objects
- [ ] Create your test cases
- [ ] Update testng.xml with your tests
- [ ] Add test data files
- [ ] Verify local execution works
- [ ] Set up CI/CD pipeline
- [ ] Document project-specific setup
- [ ] Train team on framework usage

## 🎯 Success Criteria

Your automation project is ready when:
- ✅ All dependencies install successfully
- ✅ Sample test executes successfully
- ✅ Reports generate correctly
- ✅ Logs are created properly
- ✅ Screenshots capture on failures
- ✅ Team can run tests locally
- ✅ CI/CD pipeline is configured
- ✅ Documentation is complete

---

**Remember**: This template is designed to save time and ensure consistency. Customize it to fit your project needs while maintaining the core structure and best practices.