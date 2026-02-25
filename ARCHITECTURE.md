# Framework Architecture

This document describes the architecture and design patterns used in the Automation Framework Template.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         TEST EXECUTION LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │  LoginTest   │  │  SearchTest  │  │  OrderTest   │  ... More Tests  │
│  └──────────────┘  └──────────────┘  └──────────────┘                  │
└─────────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      PAGE OBJECT MODEL LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │  LoginPage   │  │  HomePage    │  │  ProductPage │  ... More Pages  │
│  └──────────────┘  └──────────────┘  └──────────────┘                  │
└─────────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                         BASE CLASSES LAYER                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │   BaseTest   │  │   BasePage   │  │DriverManager │                  │
│  └──────────────┘  └──────────────┘  └──────────────┘                  │
└─────────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                    UTILITIES & CONFIGURATION                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │ScreenshotUtil│  │  ExcelUtil   │  │ConfigReader  │                  │
│  └──────────────┘  └──────────────┘  └──────────────┘                  │
└─────────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                    LISTENERS & REPORTING                                 │
│  ┌──────────────┐  ┌──────────────┐                                     │
│  │ TestListener │  │ExtentReporter│                                     │
│  └──────────────┘  └──────────────┘                                     │
└─────────────────────────────────────────────────────────────────────────┘
                                ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                         CORE FRAMEWORKS                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │   Selenium   │  │    TestNG    │  │    Log4j2    │                  │
│  └──────────────┘  └──────────────┘  └──────────────┘                  │
└─────────────────────────────────────────────────────────────────────────┘
```

## Design Patterns

### 1. Page Object Model (POM)

**Purpose**: Separation of test logic from UI elements

**Implementation**:
- Each page is represented by a class
- Elements are defined using `@FindBy` annotations
- Page actions are methods
- Extends `BasePage` for common functionality

**Example**:
```java
public class LoginPage extends BasePage {
    @FindBy(id = "username")
    private WebElement usernameField;
    
    public void login(String user, String pass) {
        sendKeys(usernameField, user);
        // ...
    }
}
```

**Benefits**:
- Easy maintenance
- Reusable components
- Clear separation of concerns
- Reduced code duplication

### 2. Factory Pattern

**Purpose**: Centralized driver creation and management

**Implementation**: `DriverManager` class
```java
public class DriverManager {
    private static ThreadLocal<WebDriver> driver = new ThreadLocal<>();
    
    public static void initDriver(String browser) {
        // Factory logic for creating drivers
    }
}
```

**Benefits**:
- Browser abstraction
- Easy to add new browsers
- Centralized configuration
- Thread-safe for parallel execution

### 3. Singleton Pattern

**Purpose**: Single instance of configuration reader

**Implementation**: `ConfigReader` class
```java
public class ConfigReader {
    private static Properties properties;
    
    static {
        // Load properties once
    }
}
```

**Benefits**:
- Single source of truth
- Lazy initialization
- Memory efficient
- Global access

### 4. Template Method Pattern

**Purpose**: Define test structure with customizable steps

**Implementation**: `BaseTest` class
```java
public class BaseTest {
    @BeforeMethod
    public void setUp() {
        // Standard setup
    }
    
    @AfterMethod
    public void tearDown() {
        // Standard teardown
    }
}
```

**Benefits**:
- Consistent test structure
- Reusable setup/teardown
- Easy to override
- Reduces boilerplate

### 5. Strategy Pattern

**Purpose**: Interchangeable browser strategies

**Implementation**: Browser selection in `DriverManager`
```java
switch (browser) {
    case "chrome": 
        return new ChromeDriver(options);
    case "firefox": 
        return new FirefoxDriver(options);
}
```

**Benefits**:
- Runtime browser selection
- Easy to extend
- Flexible configuration

## Component Responsibilities

### Test Layer
```
┌────────────────────────────────────────┐
│         LoginTest.java                 │
├────────────────────────────────────────┤
│ Responsibilities:                      │
│ • Test case logic                      │
│ • Test data setup                      │
│ • Assertions                           │
│ • Test flow orchestration              │
└────────────────────────────────────────┘
```

### Page Object Layer
```
┌────────────────────────────────────────┐
│         LoginPage.java                 │
├────────────────────────────────────────┤
│ Responsibilities:                      │
│ • Element definitions (@FindBy)        │
│ • Page-specific methods                │
│ • Business logic for page actions      │
│ • Return next page objects             │
└────────────────────────────────────────┘
```

### Base Classes Layer
```
┌────────────────────────────────────────┐
│         BasePage.java                  │
├────────────────────────────────────────┤
│ Responsibilities:                      │
│ • Common element interactions          │
│ • Wait strategies                      │
│ • Element visibility checks            │
│ • JavaScript interactions              │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│         BaseTest.java                  │
├────────────────────────────────────────┤
│ Responsibilities:                      │
│ • Test setup (@BeforeMethod)           │
│ • Test teardown (@AfterMethod)         │
│ • Driver initialization                │
│ • Navigation to base URL               │
└────────────────────────────────────────┘
```

### Driver Management
```
┌────────────────────────────────────────┐
│       DriverManager.java               │
├────────────────────────────────────────┤
│ Responsibilities:                      │
│ • WebDriver creation                   │
│ • Browser options configuration        │
│ • Thread-safe driver storage           │
│ • Driver lifecycle management          │
└────────────────────────────────────────┘
```

## Data Flow

### Test Execution Flow
```
1. TestNG reads testng.xml
2. TestListener.onStart() triggered
3. BaseTest.setUp() runs
   ├─ DriverManager.initDriver()
   ├─ ConfigReader.getBaseUrl()
   └─ Navigate to application
4. Test method executes
   ├─ Creates page objects
   ├─ Calls page methods
   └─ Performs assertions
5. BaseTest.tearDown() runs
   └─ DriverManager.quitDriver()
6. TestListener.onFinish() triggered
7. ExtentReports generated
```

### Configuration Flow
```
config.properties
       ↓
ConfigReader (static initialization)
       ↓
    Properties object
       ↓
   Test classes
```

### Reporting Flow
```
Test Execution
       ↓
TestListener (logging)
       ↓
ExtentReportListener
   ├─ Create test node
   ├─ Log steps
   ├─ Capture screenshots (on failure)
   └─ Update report
       ↓
HTML Report Generated
```

## Threading Model

For parallel test execution:

```
┌─────────────────────────────────────────┐
│         TestNG Thread Pool              │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐ │
│  │ Thread1 │  │ Thread2 │  │ Thread3 │ │
│  └─────────┘  └─────────┘  └─────────┘ │
└─────────────────────────────────────────┘
       ↓              ↓              ↓
┌───────────┐  ┌───────────┐  ┌───────────┐
│ Driver1   │  │ Driver2   │  │ Driver3   │
│(ThreadLocal)│(ThreadLocal)│(ThreadLocal)│
└───────────┘  └───────────┘  └───────────┘
```

**ThreadLocal ensures**:
- Each thread has its own driver
- No conflicts between parallel tests
- Thread-safe execution

## Configuration Management

```
Environment-Specific Config
├── config-qa.properties
├── config-staging.properties
└── config-prod.properties
         ↓
System Property: -Denv=qa
         ↓
ConfigReader selects correct file
         ↓
Tests use environment-specific data
```

## Error Handling Strategy

```
Test Method
    ↓
Try {
    Page Method
        ↓
    Element Interaction
} Catch {
    Screenshot Capture
    Log Error
    Throw Exception
}
    ↓
TestListener captures failure
    ↓
ExtentReport shows failure with screenshot
```

## Extensibility Points

### Adding New Page Objects
```
1. Create class extending BasePage
2. Define @FindBy elements
3. Implement page methods
4. Use in test classes
```

### Adding New Utilities
```
1. Create utility class in utils package
2. Implement static methods
3. Use across framework
```

### Adding New Listeners
```
1. Implement ITestListener
2. Override required methods
3. Register in testng.xml
```

### Adding API Testing
```
1. Add REST Assured dependency
2. Create api.base package
3. Implement BaseApiTest
4. Create API test classes
```

## Best Practices Enforced

1. **Single Responsibility**: Each class has one purpose
2. **Don't Repeat Yourself**: Common code in base classes
3. **Separation of Concerns**: Tests, pages, utilities separated
4. **Dependency Injection**: Driver passed to page objects
5. **Configuration Over Code**: Properties files for config
6. **Fail Fast**: Clear error messages and quick failures
7. **Test Independence**: Each test can run standalone
8. **Meaningful Names**: Clear, descriptive naming
9. **Logging**: Comprehensive logging at all levels
10. **Documentation**: Well-documented code and structure

## Framework Advantages

✅ **Maintainability**: Easy to update and modify  
✅ **Scalability**: Can handle large test suites  
✅ **Reusability**: Common components shared  
✅ **Readability**: Clear, well-organized code  
✅ **Reliability**: Stable and consistent execution  
✅ **Flexibility**: Easy to customize and extend  
✅ **Portability**: Works on different OS and browsers  
✅ **Testability**: Framework itself is testable  

## Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Test Framework | TestNG | 7.8.0 | Test organization & execution |
| Automation | Selenium WebDriver | 4.16.1 | Browser automation |
| Driver Management | WebDriverManager | 5.6.3 | Automatic driver downloads |
| Reporting | ExtentReports | 5.1.1 | HTML test reports |
| Logging | Log4j2 | 2.22.1 | Application logging |
| Build Tool | Maven | 3.6+ | Dependency & build management |
| Data Handling | Apache POI | 5.2.5 | Excel file operations |
| JSON Processing | Jackson | 2.16.1 | JSON data handling |
| Language | Java | 11+ | Programming language |

---

This architecture provides a solid foundation for scalable, maintainable test automation that can grow with your project needs.
