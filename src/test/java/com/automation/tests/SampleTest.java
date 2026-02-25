package com.automation.tests;

import com.automation.base.BaseTest;
import com.automation.pages.SamplePage;
import org.testng.Assert;
import org.testng.annotations.Test;

/**
 * SampleTest - Example test class
 * Replace this with your actual test cases
 */
public class SampleTest extends BaseTest {
    
    @Test(priority = 1, description = "Verify page title")
    public void verifyPageTitle() {
        logger.info("Starting test: verifyPageTitle");
        
        String actualTitle = getDriver().getTitle();
        logger.info("Page title: " + actualTitle);
        
        // Add your assertion here
        Assert.assertNotNull(actualTitle, "Page title should not be null");
        
        logger.info("Test completed successfully");
    }
    
    @Test(priority = 2, description = "Verify search functionality", enabled = false)
    public void verifySearchFunctionality() {
        logger.info("Starting test: verifySearchFunctionality");
        
        SamplePage samplePage = new SamplePage(getDriver());
        
        // Verify search box is displayed
        Assert.assertTrue(samplePage.isSearchBoxDisplayed(), "Search box should be displayed");
        
        // Perform search
        samplePage.performSearch("test query");
        
        // Add your assertions here
        // String resultTitle = samplePage.getResultTitle();
        // Assert.assertTrue(resultTitle.contains("test query"), "Result should contain search query");
        
        logger.info("Test completed successfully");
    }
    
    @Test(priority = 3, description = "Sample test to demonstrate framework", enabled = false)
    public void sampleTest() {
        logger.info("Starting test: sampleTest");
        
        // This is a placeholder test
        // Add your test logic here
        
        logger.info("Test completed successfully");
    }
}
