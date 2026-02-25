import { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test"
import { BuilderSellerInformationData, MortgageData1, MortgageData2, UpdateMortgageData } from "../../types/fianancing-mortgages-data"
import { FinancingMortgageData1 } from "../../types/fianancing-mortgages-data"
import { isSingleHousehold } from "@steps/household-information-step";

export class FinancingMortgage {
    page: Page
    financingMortgage: Locator
    addFundingSource: Locator
    mortgageLender: Locator
    type: Locator
    rate: Locator
    term: Locator
    deferredLoan: Locator
    amount: Locator
    fixedOrAdjustable: Locator
    aPR: Locator
    forgivable: Locator
    amortization: Locator
    save: Locator
    successalert: Locator
    totalClosing: Locator
    homebuyerContribution: Locator
    sellerContribution: Locator
    requestedAmount: Locator
    firstMortgageLoan: Locator
    mortgageSubjectHOEPA: Locator
    saveFinancingMortgage: Locator
    successalert1: Locator
    confirmOK: Locator
    cancelButton: Locator
    nextButton: Locator
    variance: Locator
    deleteaddedFunding: Locator
    sellerContributionU: Locator
    editFunding: Locator
    bsiType: Locator
    typOfCons: Locator
    bsiName: Locator
    bsiStreet: Locator
    apSuiteNo: Locator
    bsiCity: Locator
    state: Locator
    zipOne: Locator
    zipTwo: Locator
    warningAlt: Locator
    okButton: Locator





    constructor(page: Page) {
        this.page = page
        this.financingMortgage = this.page.locator('[id="navigation_Financing & Mortgages"]')
        this.addFundingSource = this.page.getByRole('button', { name: 'Add Funding Source' })
        this.mortgageLender = this.page.locator('[id="mortgageLender"]').last()
        this.type = this.page.locator('[id="type"]').last()
        this.rate = this.page.locator('[id="rate"]').last()
        this.term = this.page.locator('[id="mortgageTerm"]').last()
        this.deferredLoan = this.page.locator('[id="deferredLoan"]').last()
        this.amount = this.page.locator('input[name="mortgageAmount"]')
        this.fixedOrAdjustable = this.page.locator('[id="FixedAdjust"]').last()
        this.aPR = this.page.locator('input[name="annualPerRate"]')
        this.forgivable = this.page.locator('sai-ref-select').filter({ hasText: 'Forgivable SelectNo Yes' }).locator('#forgivableLoan')
        this.amortization = this.page.locator('input[name="amortization"]')
        this.save = this.page.locator('#mortgageModal').getByRole('button', { name: 'Save' })
        this.successalert = this.page.getByRole('button', { name: 'OK' })
        this.deleteaddedFunding = this.page.getByRole('row', { name: '2 SARA CONS 500.00 FHA 2.000' }).locator('#deleteFundingSourceid')
        this.editFunding = this.page.getByRole('row', { name: '2 QWERTY 450.00 USDA 11.050' }).locator('#editFundingSourceid')
        //Step 4 - Financing & Mortgages - Cost Information
        this.totalClosing = this.page.locator('input[name="totalCost"]')
        this.homebuyerContribution = this.page.locator('input[name="homebuyer"]')
        this.sellerContribution = this.page.locator('input[name="sellerContribution"]')
        this.sellerContributionU = this.page.locator('input[name="sellerContribution"]')
        this.requestedAmount = this.page.locator('input[name="requestedAmount"]')
        this.firstMortgageLoan = this.page.locator('#is_mortgage_loan').getByText('No')
        this.mortgageSubjectHOEPA = this.page.locator('#is_mortgage_subject').getByText('Yes')
        this.saveFinancingMortgage = this.page.getByRole('button', { name: 'Save', exact: true })
        this.successalert1 = this.page.getByRole('button', { name: 'OK' })
        this.confirmOK = this.page.getByRole('button', { name: 'OK' })
        this.cancelButton = this.page.getByRole('button', { name: 'Cancel' })
        this.nextButton = this.page.getByRole('button', { name: 'Next' })
        this.variance = this.page.getByText('0.00', { exact: true })
        //
        this.bsiType = this.page.locator('[id="ptyType"]').last()
        this.typOfCons = this.page.locator('[id="typeofConstruction"]').last()
        this.bsiName = this.page.locator('[id="ptyName"]').last()
        this.bsiStreet = this.page.locator('[id="addressline1"]').last()
        this.apSuiteNo = this.page.locator('[id="addressline2"]').last()
        this.bsiCity = this.page.locator('[id="city"]').last()
        this.state = this.page.locator('[id="state"]').last()
        this.zipOne = this.page.locator('[id="zip1"]').last()
        this.zipTwo = this.page.locator('[id="zip2"]').last()
        this.warningAlt = this.page.locator('#warningWindow').getByText('Please select \'Fixed or')
        this.okButton = this.page.getByRole('button', { name: 'OK' })



    }
    // Add Funding Source
    public async addFunding(data: MortgageData1) {
        //await this.financingMortgage.click()
        await this.addFundingSource.click()
        await this.mortgageLender.fill(data.mortgageLender)
        await this.type.selectOption(data.type)
        await this.rate.fill(data.rate)
        await this.term.fill(data.term)
        await this.deferredLoan.selectOption(data.deferredLoan)
        await this.fixedOrAdjustable.selectOption(data.fixedOrAdjustable)
        await this.amount.fill(data.amount)
        await this.aPR.fill(data.aPR)
        await this.forgivable.selectOption(data.forgivable)
        await this.amortization.fill(data.amortization)
        await this.save.click()
        await this.successalert.click()
    }
    // Add Another Funding Source
    public async addAnotherFunding(data: MortgageData2) {
        //await this.financingMortgage.click()
        await this.addFundingSource.click()
        await this.mortgageLender.fill(data.mortgageLender)
        await this.type.selectOption(data.type)
        await this.rate.fill(data.rate)
        await this.term.fill(data.term)
        await this.fixedOrAdjustable.selectOption(data.fixedOrAdjustable)
        await this.deferredLoan.selectOption(data.deferredLoan)
        await this.amount.fill(data.amount)
        await this.aPR.fill(data.aPR)
        await this.forgivable.selectOption(data.forgivable)
        await this.amortization.fill(data.amortization)
        await this.save.click()
        //await this.successalert.waitFor({timeout:500}) // newly added
        await this.successalert.click()
    }
    // Update Funding Source
    public async updateFunding(data: UpdateMortgageData) {
        await this.editFunding.click()
        await this.mortgageLender.fill(data.mortgageLender)
        await this.type.selectOption(data.type)
        await this.rate.fill(data.rate)
        await this.term.fill(data.term)
        await this.deferredLoan.selectOption(data.deferredLoan)
        await this.amount.fill(data.amount)
        await this.fixedOrAdjustable.selectOption(data.fixedOrAdjustable)
        await this.aPR.fill(data.aPR)
        await this.forgivable.selectOption(data.forgivable)
        await this.amortization.fill(data.amortization)
        await this.save.click()
        // await this.successalert.waitFor({timeout:500}) // newly added
        await this.successalert.click()
    }
    //Delete Funding 
    public async deleteFunding() {
        await this.deleteaddedFunding.click()
        await this.confirmOK.click()
        await this.confirmOK.click()
    }
    // Builder/Seller Information
    public async builderSellerInformation(data: BuilderSellerInformationData) {
        await this.bsiType.selectOption(data.bsiType)
        await this.typOfCons.selectOption(data.typOfCons)
        await this.bsiName.fill(data.bsiName)
        await this.page.waitForTimeout(1000)
        await expect(this.bsiStreet).toBeEditable()
        await this.bsiStreet.fill(data.bsiStreet)
        await expect(this.apSuiteNo).toBeEditable()
        await this.apSuiteNo.fill(data.apSuiteNo)
        await expect(this.bsiCity).toBeEditable()
        await this.bsiCity.fill(data.bsiCity)
        await expect(this.state).toBeEditable()
        await this.state.selectOption(data.state)
        await this.zipOne.waitFor({ state: 'visible' })
        await expect(this.zipOne).toBeEditable()
        await this.zipOne.fill(data.zipOne)
        await this.zipOne.press('Enter')
        await expect(this.zipTwo).toBeEditable()
        await this.zipTwo.fill(data.zipTwo)
    }

    //Save Finanacing Mortgage screen
    public async financingMortgageScreen(data: FinancingMortgageData1, Variance0: Boolean) {
        await this.totalClosing.click()
        await expect(this.totalClosing).toBeEditable()
        await this.totalClosing.fill(data.totalClosing)
        if (isSingleHousehold === true) {
            await this.homebuyerContribution.click()
            await expect(this.homebuyerContribution).toBeEditable()
            await this.homebuyerContribution.fill(data.homebuyerContributionSingle)
        }
        else if (isSingleHousehold === false) {
            await this.homebuyerContribution.click()
            await expect(this.homebuyerContribution).toBeEditable()
            await this.homebuyerContribution.fill(data.homebuyerContribution)
        }
        await this.sellerContribution.click()
        await expect(this.sellerContribution).toBeEditable()
        await this.sellerContribution.fill(data.sellerContribution)
        await this.requestedAmount.click()
        await this.page.waitForLoadState()
        await expect(this.requestedAmount).toBeEditable()
        await this.requestedAmount.clear()
        await this.requestedAmount.fill(data.requestedAmount)
        await expect(this.requestedAmount).toHaveValue(data.requestedAmount);
        await this.requestedAmount.press('Enter')
        await this.page.waitForLoadState()
        //await this.firstMortgageLoan.click() 
        await this.mortgageSubjectHOEPA.click()
        await this.saveFinancingMortgage.click()
        // Variance ==0 condition
        if (Variance0) {
            await this.successalert1.waitFor({timeout:500}) // newly added
            await this.successalert1.click()
            await this.confirmOK.click()
        }
        else {
            await this.confirmOK.click()//alert handling 
            await this.sellerContributionU.clear()
            await this.sellerContributionU.fill(data.sellerContributionU)
            await this.sellerContributionU.press('Enter')
            //await expect(this.variance).toHaveValue(data.variance)
            await this.saveFinancingMortgage.click()
            //await this.successalert1.waitFor({timeout:500}) // newly added
            await this.successalert1.click()
            await this.confirmOK.click()
        }
    }
}
    // Close Popup 
    // public async closeFinancingMortgagePopup (usingOKbutton:boolean) {
    //     if(usingOKbutton) {
    //         await this.confirmOK.click()
    //     } 
    //     else {   // (usingCancelbutton)
    //         await this.cancelButton.click()
    //         await this.nextButton.click()
    //     }          
    //   }










