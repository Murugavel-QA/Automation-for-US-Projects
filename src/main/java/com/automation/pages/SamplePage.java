package com.automation.pages;

import com.automation.base.BasePage;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

/**
 * SamplePage - Example Page Object Model class
 * Replace this with your actual page objects
 */
public class SamplePage extends BasePage {
    
    // Page elements using @FindBy annotation
    @FindBy(id = "search")
    private WebElement searchBox;
    
    @FindBy(xpath = "//button[@type='submit']")
    private WebElement searchButton;
    
    @FindBy(css = ".result-title")
    private WebElement resultTitle;
    
    // Constructor
    public SamplePage(WebDriver driver) {
        super(driver);
    }
    
    // Page methods
    public void enterSearchText(String searchText) {
        sendKeys(searchBox, searchText);
        logger.info("Entered search text: " + searchText);
    }
    
    public void clickSearchButton() {
        click(searchButton);
        logger.info("Clicked search button");
    }
    
    public String getResultTitle() {
        String title = getText(resultTitle);
        logger.info("Result title: " + title);
        return title;
    }
    
    public void performSearch(String searchText) {
        enterSearchText(searchText);
        clickSearchButton();
        logger.info("Performed search for: " + searchText);
    }
    
    public boolean isSearchBoxDisplayed() {
        return isElementDisplayed(searchBox);
    }
}
