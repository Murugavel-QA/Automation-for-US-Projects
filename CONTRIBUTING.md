# Contributing to Automation Framework

Thank you for your interest in contributing to this automation framework! This document provides guidelines for contributing.

## Code of Conduct

- Be respectful and professional
- Provide constructive feedback
- Follow project conventions and standards

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported
2. Create a detailed bug report including:
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots (if applicable)
   - Environment details (OS, browser, Java version)

### Suggesting Enhancements

1. Check if the enhancement has already been suggested
2. Create a detailed enhancement request including:
   - Clear description of the enhancement
   - Use cases and benefits
   - Proposed implementation (if any)

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch** from `main`
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** following the coding standards
4. **Test your changes** thoroughly
5. **Commit your changes** with clear commit messages
   ```bash
   git commit -m "Add feature: description of feature"
   ```
6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Create a Pull Request** with:
   - Clear title and description
   - Reference to related issues
   - Screenshots (for UI changes)
   - Test results

## Coding Standards

### Java Code Style

- **Indentation**: 4 spaces (no tabs)
- **Line Length**: Maximum 120 characters
- **Naming Conventions**:
  - Classes: PascalCase (e.g., `LoginPage`)
  - Methods: camelCase (e.g., `clickLoginButton`)
  - Variables: camelCase (e.g., `userName`)
  - Constants: UPPER_CASE (e.g., `MAX_TIMEOUT`)
  - Packages: lowercase (e.g., `com.automation.pages`)

### Code Organization

- **One class per file**
- **Logical grouping** of methods
- **Keep methods small** and focused
- **Avoid code duplication**
- **Use meaningful names**

### Comments and Documentation

- **JavaDoc** for public classes and methods
- **Inline comments** for complex logic only
- **Keep comments up-to-date** with code changes

Example:
```java
/**
 * Performs login operation with provided credentials
 * 
 * @param username User's email address
 * @param password User's password
 * @throws IllegalArgumentException if credentials are null or empty
 */
public void login(String username, String password) {
    // Validation
    if (username == null || username.isEmpty()) {
        throw new IllegalArgumentException("Username cannot be null or empty");
    }
    
    // Login flow
    sendKeys(usernameField, username);
    sendKeys(passwordField, password);
    click(loginButton);
}
```

### Page Object Model Guidelines

- **One page class** per application page/component
- **Use @FindBy** annotations for element location
- **Initialize elements** in constructor using PageFactory
- **Create meaningful methods** representing user actions
- **Return page objects** for method chaining (optional)

Example:
```java
public class LoginPage extends BasePage {
    
    @FindBy(id = "username")
    private WebElement usernameField;
    
    public LoginPage(WebDriver driver) {
        super(driver);
    }
    
    public HomePage login(String username, String password) {
        sendKeys(usernameField, username);
        sendKeys(passwordField, password);
        click(loginButton);
        return new HomePage(driver);
    }
}
```

### Test Class Guidelines

- **Extend BaseTest** for test classes
- **Use TestNG annotations** appropriately
- **One test method** per scenario
- **Descriptive test names** that explain what is being tested
- **Add test descriptions** using @Test description parameter
- **Use proper assertions** with meaningful messages
- **Independent tests** that don't rely on execution order

Example:
```java
@Test(priority = 1, description = "Verify user can login with valid credentials")
public void testValidLogin() {
    LoginPage loginPage = new LoginPage(getDriver());
    HomePage homePage = loginPage.login("user@example.com", "password");
    
    Assert.assertTrue(homePage.isWelcomeMessageDisplayed(), 
        "Welcome message should be displayed after successful login");
}
```

### Logging

- **Use appropriate log levels**:
  - `logger.info()` - Important business actions
  - `logger.debug()` - Detailed debugging information
  - `logger.warn()` - Warning conditions
  - `logger.error()` - Error conditions

- **Log meaningful information**
- **Don't log sensitive data** (passwords, tokens, etc.)

### Test Data

- **Externalize test data** (config files, Excel, JSON)
- **No hardcoded credentials** in code
- **Use configuration files** for environment-specific data
- **Version control test data** (except sensitive data)

### Exception Handling

- **Handle exceptions appropriately**
- **Provide meaningful error messages**
- **Don't swallow exceptions**
- **Log exceptions** with context

Example:
```java
try {
    element.click();
} catch (ElementNotInteractableException e) {
    logger.error("Element not interactable: " + element, e);
    throw new RuntimeException("Failed to click element", e);
}
```

## Testing Requirements

### Before Submitting PR

- [ ] Code compiles without errors
- [ ] All existing tests pass
- [ ] New tests added for new features
- [ ] Code follows project style guidelines
- [ ] Documentation updated (if needed)
- [ ] No unnecessary commented code
- [ ] No console.log or debug statements

### Running Tests Locally

```bash
# Compile code
mvn clean compile

# Run tests
mvn clean test

# Generate reports
# Check reports/ directory after test execution
```

## Version Control Guidelines

### Commit Messages

- **Use imperative mood** ("Add feature" not "Added feature")
- **Be concise** but descriptive
- **Reference issues** when applicable

Good:
```
Add login page object and tests

- Create LoginPage with page elements and methods
- Add LoginTest with valid/invalid scenarios
- Update testng.xml to include new tests

Fixes #123
```

Bad:
```
Fixed stuff
```

### Branch Naming

- `feature/feature-name` - New features
- `bugfix/bug-name` - Bug fixes
- `hotfix/critical-fix` - Critical production fixes
- `refactor/refactor-name` - Code refactoring
- `docs/doc-update` - Documentation updates

## Review Process

1. **Automated checks** run on PR creation
2. **Code review** by maintainers
3. **Changes requested** (if needed)
4. **Approval and merge** by maintainer

## Questions?

If you have questions about contributing:
- Create an issue for discussion
- Contact: murugavel.mohan@sysarcinfomatix.com

Thank you for contributing! 🎉
