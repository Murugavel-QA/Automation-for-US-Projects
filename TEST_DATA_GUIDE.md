# Test Data Management

This document explains how to manage test data in the automation framework.

## Test Data Formats

The framework supports multiple test data formats:

### 1. Properties File (config.properties)

**Location**: `src/test/resources/config/config.properties`

**Usage**: Application configuration and environment settings

**Example**:
```properties
base.url=https://www.example.com
browser=chrome
environment=qa
test.username=testuser@example.com
test.password=Test@123
```

**Access in Code**:
```java
String baseUrl = ConfigReader.getBaseUrl();
String username = ConfigReader.getProperty("test.username");
```

### 2. JSON File

**Location**: `src/test/resources/testdata/*.json`

**Usage**: Structured test data, complex objects

**Example** (testdata.json):
```json
{
  "users": [
    {
      "username": "testuser1@example.com",
      "password": "Test@123",
      "role": "admin"
    },
    {
      "username": "testuser2@example.com",
      "password": "Test@456",
      "role": "user"
    }
  ],
  "products": [
    {
      "name": "Product 1",
      "price": 99.99,
      "category": "Electronics"
    }
  ]
}
```

**Access in Code**:
```java
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.File;

ObjectMapper mapper = new ObjectMapper();
JsonNode root = mapper.readTree(new File("src/test/resources/testdata/testdata.json"));
String username = root.get("users").get(0).get("username").asText();
```

### 3. Excel File (.xlsx)

**Location**: `src/test/resources/testdata/*.xlsx`

**Usage**: Data-driven testing, large datasets

**Excel Structure Example**:

**Sheet: LoginTestData**
| TestCaseID | Username | Password | ExpectedResult | Description |
|------------|----------|----------|----------------|-------------|
| TC001 | valid@test.com | Test@123 | Success | Valid login |
| TC002 | invalid@test.com | Wrong@123 | Failure | Invalid credentials |

**Access in Code**:
```java
import com.automation.utils.ExcelUtil;

ExcelUtil excel = new ExcelUtil("src/test/resources/testdata/testdata.xlsx", "LoginTestData");

// Get specific cell
String username = excel.getCellData(1, "Username");

// Get all data
List<Map<String, String>> allData = excel.getAllData();
for (Map<String, String> row : allData) {
    String testCaseId = row.get("TestCaseID");
    String username = row.get("Username");
    String password = row.get("Password");
}

excel.close();
```

## Excel Test Data Template

### Recommended Sheet Structure

#### 1. Login Test Data
| TestCaseID | Username | Password | ExpectedResult | Description |
|------------|----------|----------|----------------|-------------|
| TC_LOGIN_001 | valid@test.com | Pass@123 | Pass | Valid login |
| TC_LOGIN_002 | invalid@test.com | Wrong@123 | Fail | Invalid credentials |

#### 2. Registration Test Data
| TestCaseID | FirstName | LastName | Email | Password | Phone | ExpectedResult |
|------------|-----------|----------|-------|----------|-------|----------------|
| TC_REG_001 | John | Doe | john@test.com | Pass@123 | 1234567890 | Pass |

#### 3. Search Test Data
| TestCaseID | SearchTerm | ExpectedResults | Description |
|------------|------------|-----------------|-------------|
| TC_SEARCH_001 | laptop | >0 | Valid search |
| TC_SEARCH_002 | xyzabc123 | 0 | No results |

## Creating Excel Test Data Files

### Using Microsoft Excel or LibreOffice

1. Create a new Excel file (.xlsx)
2. Create sheets for different test scenarios
3. First row should be column headers
4. Add test data starting from row 2
5. Save in `src/test/resources/testdata/`

### Best Practices for Excel Test Data

- **Use meaningful sheet names** (LoginData, ProductData, etc.)
- **Use clear column headers** (no spaces, use camelCase or PascalCase)
- **One test scenario per row**
- **Include TestCaseID** for traceability
- **Include Description** column for clarity
- **Mark expected results** clearly
- **Use data validation** where applicable

## Data-Driven Testing with TestNG

### Using Excel Data Provider

```java
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

public class DataDrivenTest extends BaseTest {
    
    @DataProvider(name = "loginData")
    public Object[][] getLoginData() {
        ExcelUtil excel = new ExcelUtil(
            "src/test/resources/testdata/testdata.xlsx", 
            "LoginTestData"
        );
        
        int rowCount = excel.getRowCount();
        Object[][] data = new Object[rowCount - 1][3];
        
        for (int i = 1; i < rowCount; i++) {
            data[i-1][0] = excel.getCellData(i, "Username");
            data[i-1][1] = excel.getCellData(i, "Password");
            data[i-1][2] = excel.getCellData(i, "ExpectedResult");
        }
        
        excel.close();
        return data;
    }
    
    @Test(dataProvider = "loginData")
    public void testLogin(String username, String password, String expectedResult) {
        logger.info("Testing login with: " + username);
        
        LoginPage loginPage = new LoginPage(getDriver());
        loginPage.login(username, password);
        
        if (expectedResult.equals("Pass")) {
            Assert.assertTrue(/* verify success */);
        } else {
            Assert.assertTrue(/* verify failure */);
        }
    }
}
```

### Using JSON Data Provider

```java
@DataProvider(name = "jsonData")
public Object[][] getJsonData() throws IOException {
    ObjectMapper mapper = new ObjectMapper();
    JsonNode root = mapper.readTree(
        new File("src/test/resources/testdata/testdata.json")
    );
    
    JsonNode users = root.get("users");
    Object[][] data = new Object[users.size()][2];
    
    for (int i = 0; i < users.size(); i++) {
        data[i][0] = users.get(i).get("username").asText();
        data[i][1] = users.get(i).get("password").asText();
    }
    
    return data;
}

@Test(dataProvider = "jsonData")
public void testLoginWithJson(String username, String password) {
    // Test implementation
}
```

## Environment-Specific Data

### Using Multiple Config Files

Create environment-specific configuration files:

```
src/test/resources/config/
├── config-qa.properties
├── config-staging.properties
└── config-prod.properties
```

**Load based on environment**:
```java
String env = System.getProperty("env", "qa");
String configFile = "src/test/resources/config/config-" + env + ".properties";
```

**Run with specific environment**:
```bash
mvn test -Denv=staging
```

## Sensitive Data Management

### Never Commit Sensitive Data

- Add to `.gitignore`:
```
# Sensitive test data
src/test/resources/testdata/sensitive/
**/credentials.properties
**/passwords.txt
```

### Using Environment Variables

```java
String password = System.getenv("TEST_PASSWORD");
```

Set environment variable:
```bash
export TEST_PASSWORD="YourPassword"
mvn test
```

### Using Encrypted Data

For sensitive data, consider encryption:

1. Encrypt sensitive values
2. Decrypt at runtime
3. Never log decrypted values

## Test Data Organization

### Directory Structure

```
src/test/resources/testdata/
├── common/
│   ├── users.xlsx
│   └── common-data.json
├── module1/
│   ├── module1-testdata.xlsx
│   └── module1-config.json
├── module2/
│   └── module2-testdata.xlsx
└── testdata.json
```

## Best Practices

1. **Keep test data separate** from test code
2. **Use version control** for test data (except sensitive data)
3. **Document test data** format and structure
4. **Validate test data** before tests
5. **Maintain test data** - keep it up-to-date
6. **Use meaningful names** for test data files
7. **Avoid hardcoding** test data in code
8. **Create reusable** data sets
9. **Clean up test data** after tests (if creating data)
10. **Use data providers** for data-driven testing

## Troubleshooting

### Common Issues

**Excel file not found**
- Verify file path is correct
- Use absolute paths or paths relative to project root

**Data not loading correctly**
- Check Excel sheet name matches code
- Verify column headers match exactly
- Ensure no empty rows in Excel

**JSON parsing errors**
- Validate JSON syntax
- Check for special characters
- Verify file encoding (UTF-8)

## Examples

### Complete Data-Driven Test Example

```java
package com.automation.tests;

import com.automation.base.BaseTest;
import com.automation.pages.LoginPage;
import com.automation.utils.ExcelUtil;
import org.testng.Assert;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

public class LoginDataDrivenTest extends BaseTest {
    
    @DataProvider(name = "loginData")
    public Object[][] getLoginData() {
        ExcelUtil excel = new ExcelUtil(
            "src/test/resources/testdata/login-testdata.xlsx",
            "LoginData"
        );
        
        int rows = excel.getRowCount() - 1; // Exclude header
        Object[][] data = new Object[rows][4];
        
        for (int i = 1; i <= rows; i++) {
            data[i-1][0] = excel.getCellData(i, "TestCaseID");
            data[i-1][1] = excel.getCellData(i, "Username");
            data[i-1][2] = excel.getCellData(i, "Password");
            data[i-1][3] = excel.getCellData(i, "ExpectedResult");
        }
        
        excel.close();
        return data;
    }
    
    @Test(dataProvider = "loginData")
    public void testLoginScenarios(String testCaseId, String username, 
                                   String password, String expectedResult) {
        logger.info("Executing: " + testCaseId);
        
        LoginPage loginPage = new LoginPage(getDriver());
        loginPage.login(username, password);
        
        if (expectedResult.equalsIgnoreCase("Pass")) {
            Assert.assertTrue(loginPage.isLoginSuccessful(),
                testCaseId + " - Login should succeed");
        } else {
            Assert.assertTrue(loginPage.isErrorMessageDisplayed(),
                testCaseId + " - Error message should be displayed");
        }
    }
}
```

This comprehensive test data management approach ensures maintainable, scalable, and data-driven automation testing.
