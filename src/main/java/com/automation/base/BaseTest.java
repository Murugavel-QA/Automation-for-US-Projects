package com.automation.base;

import com.automation.config.ConfigReader;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.annotations.*;

/**
 * BaseTest - Base class for all test classes
 * Contains setup and teardown methods
 */
public class BaseTest {
    protected static final Logger logger = LogManager.getLogger(BaseTest.class);
    
    @BeforeMethod(alwaysRun = true)
    @Parameters({"browser"})
    public void setUp(@Optional("chrome") String browser) {
        logger.info("Starting test execution...");
        logger.info("Browser: " + browser);
        logger.info("Environment: " + ConfigReader.getEnvironment());
        
        DriverManager.initDriver(browser);
        WebDriver driver = DriverManager.getDriver();
        driver.get(ConfigReader.getBaseUrl());
        logger.info("Navigated to: " + ConfigReader.getBaseUrl());
    }
    
    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        logger.info("Test execution completed. Closing browser...");
        DriverManager.quitDriver();
    }
    
    protected WebDriver getDriver() {
        return DriverManager.getDriver();
    }
}
