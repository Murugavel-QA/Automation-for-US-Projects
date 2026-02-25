import {Locator,Page} from "@playwright/test"
import { test, expect } from '@playwright/test';
import { AddNewApplication } from '@pages/purchase_flow/household-information-page'

export class Approver {

    page: Page // New
    clickAssignMyGrp: Locator
    clickMyWorkInProgress: Locator
    clickConditionalCommitments: Locator
    clickPostFunding: Locator
    applicationNumber: Locator
    sortIcon: Locator
    duplicatePopupTitle: Locator

constructor(page: Page) {
    this.page = page
    this.clickAssignMyGrp = this.page.getByText('Assigned to my Group')
    this.clickMyWorkInProgress = this.page.getByText('My Work in Progress')
    this.clickConditionalCommitments = this.page.getByText('Conditional Commitments')
    this.clickPostFunding = this.page.getByText('Post Funding')
    this.applicationNumber = this.page.getByRole('cell', { name: '13590018958' })
    this.sortIcon = this.page.getByRole('cell', { name: 'Application Number' }).locator('i')
    this.duplicatePopupTitle = this.page.getByText('Verification Required: Duplicate Borrower Name and Property Address');
  }

  public async pickApplication(appNumber: string) {   
    await this.clickAssignMyGrp.click();
    await this.page.waitForTimeout(1000);
  while (true) {
    // Wait for table content to load
    await this.page.waitForLoadState('networkidle');
    // Locate application number on current page - try multiple selectors
    const appLocator = this.page.locator(`text=${appNumber}`);
    const appLocator2 = this.page.locator(`td:has-text("${appNumber}")`);
    const appLocator3 = this.page.locator(`[data-testid*="${appNumber}"]`);
    // Check if application exists with any selector
    const found = await appLocator.count() > 0 ||
                  await appLocator2.count() > 0 ||
                  await appLocator3.count() > 0;
    if (found) {
      // Click the first found locator
      if (await appLocator.count() > 0) {
        await appLocator.first().click();
      } else if (await appLocator2.count() > 0) {
        await appLocator2.first().click();
      } else {
        await appLocator3.first().click();
      }
      console.log(`Found and clicked Application Number: ${appNumber}`);
      return;
    }
    // Locate Next button
    const nextButton = this.page.locator('a:has-text("Next")');
    // Check if Next button exists and is enabled
    if (await nextButton.count() === 0) {
      console.log(`Application number ${appNumber} not found in any page. Available applications:`);
      // Debug: print all visible application numbers
      const allCells = await this.page.locator('td').allTextContents();
      const appNumbers = allCells.filter(text => /^\d{11}$/.test(text.trim()));
      console.log('Available application numbers:', appNumbers);
      throw new Error(`Application number ${appNumber} not found in any page.`);
    }
    const isDisabled = await nextButton.getAttribute('aria-disabled');
    if (isDisabled === 'true') {
      console.log(`Application number ${appNumber} not found in any page. Next button is disabled.`);
      throw new Error(`Application number ${appNumber} not found in any page.`);
    }
    // Go to next page
    await nextButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}

//public async pickApplication(appNumber: string) {
//   await this.clickAssignMyGrp.click();
//   //await this.clickMyWorkInProgress.click();
//   await this.page.waitForTimeout(1000);
//   while (true) {
//     // Locate application number on current page
//     const appLocator = this.page.locator(`text="${appNumber}"`);
//     this.page.waitForTimeout(5000);
//     if (await appLocator.count() > 0) {
//       await appLocator.first().click();
//       console.log(`Found and clicked Application Number: ${appNumber}`);
//       return;
//     }
//     // Locate Next button
//     const nextButton = this.page.locator('a:has-text("Next")');
//     // Check if Next button exists and is enabled
//     if (await nextButton.count() === 0) {
//       throw new Error(`Application number ${appNumber} not found in any page.`);
//     }
//     const isDisabled = await nextButton.getAttribute('aria-disabled');
//     if (isDisabled === 'true') {
//       throw new Error(`Application number ${appNumber} not found in any page.`);
//     }
//     // Go to next page
//     await nextButton.click();
//     // Wait for table refresh
//     await this.page.waitForLoadState('networkidle');
//   }
// }

//Conditional Commitments
public async pickConditionalCommitmentApplication(appNumber: string) {
  await this.page.waitForTimeout(3000);
  // Wait for table to load
  await this.page.waitForLoadState('networkidle');
  while (true) {
    // Try multiple selector strategies for application number
    const appSelectors = [
      this.page.locator(`td:has-text("${appNumber}")`),
      this.page.locator(`text="${appNumber}"`),
      this.page.locator(`[data-testid*="${appNumber}"]`),
      this.page.getByRole('cell', { name: appNumber })];
    let found = false;
    for (const selector of appSelectors) {
      if (await selector.count() > 0) {
        await selector.first().click();
        console.log(`Found and clicked Application Number: ${appNumber}`);
        return;
      }
    }

    // Check for "No Data Found" message
    const noDataFound = await this.page.getByText('No Data Found').count();
    if (noDataFound > 0) {
      console.log(`No applications found in Conditional Commitments. Available applications may be in different status.`);
      throw new Error(`Application number ${appNumber} not found. Table shows "No Data Found".`);
    }
    // Look for pagination
    const nextButton = this.page.locator('a:has-text("Next")');
    if (await nextButton.count() === 0) {
      throw new Error(`Application number ${appNumber} not found in any page.`);
    }
    const isDisabled = await nextButton.getAttribute('aria-disabled');
    if (isDisabled === 'true') {
      throw new Error(`Application number ${appNumber} not found in any page.`);
    }
    await nextButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}

// Post Funding
public async pickPostFundingApplicationNumber(appNumber: string) {
  await this.page.waitForTimeout(1000);
  while (true) {
    // Wait for table content to load
    await this.page.waitForLoadState('networkidle');
    // Locate application number on current page - try multiple selectors
    const appLocator = this.page.locator(`text=${appNumber}`);
    const appLocator2 = this.page.locator(`td:has-text("${appNumber}")`);
    const appLocator3 = this.page.locator(`[data-testid*="${appNumber}"]`);
    // Check if application exists with any selector
    const found = await appLocator.count() > 0 ||
                  await appLocator2.count() > 0 ||
                  await appLocator3.count() > 0;
    if (found) {
      // Click the first found locator
      if (await appLocator.count() > 0) {
        await appLocator.first().click();
      } else if (await appLocator2.count() > 0) {
        await appLocator2.first().click();
      } else {
        await appLocator3.first().click();
      }
      console.log(`Found and clicked Application Number: ${appNumber}`);
      return;
    }
    // Locate Next button
    const nextButton = this.page.locator('a:has-text("Next")');
    // Check if Next button exists and is enabled
    if (await nextButton.count() === 0) {
      console.log(`Application number ${appNumber} not found in any page. Available applications:`);
      // Debug: print all visible application numbers
      const allCells = await this.page.locator('td').allTextContents();
      const appNumbers = allCells.filter(text => /^\d{11}$/.test(text.trim()));
      console.log('Available application numbers:', appNumbers);
      throw new Error(`Application number ${appNumber} not found in any page.`);
    }
    const isDisabled = await nextButton.getAttribute('aria-disabled');
    if (isDisabled === 'true') {
      console.log(`Application number ${appNumber} not found in any page. Next button is disabled.`);
      throw new Error(`Application number ${appNumber} not found in any page.`);
    }
    // Go to next page
    await nextButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
  public async handleDuplicatePopup() {
        const popup = await this.page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
        if (popup) {
            await popup.bringToFront();
            await popup.waitForLoadState();
            await popup.getByRole('button', { name: /^Close$/ }).click({ timeout: 4000 });
            await popup.close().catch(() => {});
            await this.page.bringToFront();
            return;
        }
        const title = this.duplicatePopupTitle;
        const modalVisible = await title.isVisible({ timeout: 3000 }).catch(() => false);
        if (!modalVisible) return;
        // Click Close on the modal and ensure it disappears.
        await this.page.getByRole('button', { name: /^Close$/ }).first().click({ timeout: 2000 });
        //await title.waitFor({ state: 'hidden', timeout: 10000 });
    }
}







