import { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { AllIncomeDetails } from "../../types/income-information-data"
import { AddNewApplication } from "../../pages/purchase_flow/household-information-page"

export class IncomeInformation extends AddNewApplication {
    page: Page
    incomeInformation: Locator
    editIncomePage: Locator
    editIncomePage1: Locator
    editIncomePage1U: Locator
    editIncomePage2: Locator
    incomeDes1: Locator
    amount1: Locator
    payFrequency1: Locator
    annualizedIncome1: Locator
    comments1: Locator
    incomeDes2: Locator
    incomeDes2U: Locator
    amount2: Locator
    amount2U: Locator
    payFrequency2: Locator
    payFrequency2U: Locator
    annualizedIncome2: Locator
    annualizedIncome2U: Locator
    comments2: Locator
    comments2U: Locator
    incomeDes3: Locator
    amount3: Locator
    payFrequency3: Locator
    averageHrsPerWeek: Locator
    annualizedIncome3: Locator
    comments3: Locator
    incomeDes4: Locator
    amount4: Locator
    payFrequency4: Locator
    annualizedIncome4: Locator
    comments4: Locator
    incomeDes5: Locator
    amount5: Locator
    payFrequency5: Locator
    annualizedIncome5: Locator
    comments5: Locator
    incomeDes6: Locator
    amount6: Locator
    payFrequency6: Locator
    annualizedIncome6: Locator
    comments6: Locator
    save: Locator
    okButton: Locator
    cancelButton: Locator
    confirmationDialogYes: Locator
    confirmationDialogNo: Locator
    nextButton: Locator
    closeSymbol: Locator
    incomeHistoryButton: Locator
    incomeHistoryCloseButton: Locator
    DeleteIncome: Locator
    clickIncomeInf: Locator

    constructor(page: Page) {
        super(page);
        this.page = page
        this.incomeInformation = this.page.locator('[id="navigation_Income Information"]')
        this.editIncomePage = this.page.getByRole('button', { name: '' })//getByRole('row', { name: '1 1 Household Member Child 0.' }).locator('#editIncomeid')
        this.editIncomePage1 = this.page.locator('[id="editIncomeid"]').first()
        this.editIncomePage2 = this.page.locator('[id="editIncomeid"]').last()
        this.editIncomePage1U = this.page.locator('[id="editIncomeid"]').first()
        this.DeleteIncome = this.page.locator('[labelid="delete"]').last()
        // this.editIncomePage1 = this.page.getByRole('row', { name: 'Jjohhhhi Ddooooi Borrower Self 0.00' }).locator('#editIncomeid')
        // this.editIncomePage1U = this.page.getByRole('row', { name: 'Jjohhhhi Ddooooi Borrower Self 2,764.' }).locator('#editIncomeid')
        // this.DeleteIncome = this.page.getByRole('row', { name: 'Keeeeei Daaaaai Household Member' }).locator('#undefinedid')
        // this.editIncomePage2 = this.page.getByRole('row', { name: 'Keeeeei Daaaaai Household Member' }).locator('#editIncomeid')
        // // Income Data1
        this.incomeDes1 = this.page.locator('[id="incomeDescription0"]')
        this.amount1 = this.page.locator('[id="amount0"]')
        this.payFrequency1 = this.page.locator('[id="sel_period0"]')
        this.annualizedIncome1 = this.page.locator('[id="txtAnnualizedIncome0"]')
        this.comments1 = this.page.locator('[id="comments0"]')
        // Income Data2
        this.incomeDes2 = this.page.locator('[id="incomeDescription1"]')
        this.amount2 = this.page.locator('[id="amount1"]')
        this.payFrequency2 = this.page.locator('[id="sel_period1"]')
        this.annualizedIncome2 = this.page.locator('[id="txtAnnualizedIncome1"]')
        this.comments2 = this.page.locator('[id="comments1"]')
        // Income Data2U
        this.incomeDes2U = this.page.locator('[id="incomeDescription1"]')
        this.amount2U = this.page.locator('[id="amount1"]')
        this.payFrequency2U = this.page.locator('[id="sel_period1"]')
        this.annualizedIncome2U = this.page.locator('[id="txtAnnualizedIncome1"]')
        this.comments2U = this.page.locator('[id="comments1"]')
        // Income Data3
        this.incomeDes3 = this.page.locator('[id="incomeDescription2"]')
        this.amount3 = this.page.locator('[id="amount2"]')
        this.payFrequency3 = this.page.locator(('[id="sel_period2"]'))// double bracket
        this.averageHrsPerWeek = this.page.locator('[id="hoursperWeek2"]')
        this.annualizedIncome3 = this.page.locator('[id="txtAnnualizedIncome2"]')
        this.comments3 = this.page.locator('[id="comments2"]')
        // Income Data4
        this.incomeDes4 = this.page.locator('[id="incomeDescription3"]')
        this.amount4 = this.page.locator('[id="amount3"]')
        this.payFrequency4 = this.page.locator(('[id="sel_period3"]'))
        this.annualizedIncome4 = this.page.locator('[id="txtAnnualizedIncome3"]')
        this.comments4 = this.page.locator('[id="comments3"]')
        // Income Data5
        this.incomeDes5 = this.page.locator('[id="incomeDescription4"]')
        this.amount5 = this.page.locator('[id="amount4"]')
        this.payFrequency5 = this.page.locator('[id="sel_period4"]')
        this.annualizedIncome5 = this.page.locator('[id="txtAnnualizedIncome4"]')
        this.comments5 = this.page.locator('[id="comments4"]')
        // Income Data6
        this.incomeDes6 = this.page.locator('[id="incomeDescription5"]')
        this.amount6 = this.page.locator('[id="amount5"]')
        this.payFrequency6 = this.page.locator('[id="sel_period5"]')
        this.annualizedIncome6 = this.page.locator('[id="txtAnnualizedIncome5"]')
        this.comments6 = this.page.locator('[id="comments5"]')
        this.save = this.page.getByRole('button', { name: 'Save' }) //'[id="save"]')
        this.okButton = this.page.getByRole('button', { name: 'OK' })
        this.cancelButton = this.page.locator('[id="closeIncomeid"]')
        this.confirmationDialogYes = this.page.getByRole('button', { name: 'OK' })
        this.confirmationDialogNo = this.page.getByRole('button', { name: 'Cancel' })
        this.nextButton = this.page.getByRole('button', { name: 'Next' })
        this.closeSymbol = this.page.getByRole('button', { name: '×' })
        this.incomeHistoryButton = this.page.getByRole('button', { name: 'Income History' })
        this.incomeHistoryCloseButton = this.page.locator('#incomeHistory').getByRole('button', { name: 'Close' })
        this.clickIncomeInf = this.page.getByRole('listitem').filter({ hasText: 'Income Information' })
    }
    //     public async incomeDetails1(data:AllIncomeDetails) {
    //     await this.incomeInformation.click()
    //     await this.editIncomePage.click()
    //     await this.incomeDes1.click()
    //     await this.incomeDes1.fill(data.IncomeData1.incomeDes1)
    //     await this.amount1.fill(data.IncomeData1.amount1)
    //     await this.payFrequency1.selectOption(data.IncomeData1.payFrequency1)
    //     await this.annualizedIncome1.isDisabled
    //     await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncome1)
    //     await this.comments1.fill(data.IncomeData1.comments1)
    // }

    //First Income
    public async fillAllIncomeDetails(SingleIncome: Boolean, data: AllIncomeDetails) {
        await this.clickIncomeInf.click()
        if (SingleIncome) {
            await this.editIncomePage.click()
        }
        else {
            await this.editIncomePage1.click()
        }
        await this.incomeDes1.click()
        await this.incomeDes1.fill(data.IncomeData1.incomeDes1)

        const payFrequency: string = "Monthly";
        switch (payFrequency) {

            case "Annual":
                await this.amount1.fill(data.IncomeData1.amount1)
                await this.payFrequency1.selectOption(data.IncomeData1.payFrequency1)
                await this.annualizedIncome1.isDisabled
                await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncome1)
                await this.comments1.fill(data.IncomeData1.comments1)
                break;
            case "Daily":
                await this.amount1.fill(data.IncomeData1.amountD)
                await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyD)
                await this.annualizedIncome1.isDisabled
                await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeD)
                await this.comments1.fill(data.IncomeData1.comments1)
                break;
            case "Weekly":
                await this.amount1.fill(data.IncomeData1.amountW)
                await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyW)
                await this.annualizedIncome1.isDisabled
                await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeW)
                await this.comments1.fill(data.IncomeData1.comments1)
                break;
            case "Every Two Weeks":
                await this.amount1.fill(data.IncomeData1.amountETW)
                await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyETW)
                await this.annualizedIncome1.isDisabled
                await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeETW)
                await this.comments1.fill(data.IncomeData1.comments1)
                break;
            case "Monthly":
                await this.amount1.fill(data.IncomeData1.amountM)
                await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyM)
                await this.annualizedIncome1.isDisabled
                await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeM)
                await this.comments1.fill(data.IncomeData1.comments1)
                break;
            default:
                break;
        }
    }
    //Second Income
    public async incomeDetails2(data: AllIncomeDetails) {
        await this.incomeDes2.fill(data.IncomeData2.incomeDes2)
        await this.amount2.fill(data.IncomeData2.amount2)
        await this.payFrequency2.selectOption(data.IncomeData2.payFrequency2)
        await this.annualizedIncome2.isDisabled
        await expect(this.annualizedIncome2).toHaveValue(data.IncomeData2.annualizedIncome2)
        await this.comments2.fill(data.IncomeData2.comments2)
    }
    //Third Income
    public async incomeDetails3(data: AllIncomeDetails) {
        await this.incomeDes3.fill(data.IncomeData3.incomeDes3)
        await this.amount3.fill(data.IncomeData3.amount3)
        //using if condition
        if (data.IncomeData3.payFrequency3) {
            // await this.payFrequency3.waitFor({ state: 'visible' });
            await this.payFrequency3.selectOption(data.IncomeData3.payFrequency3)
            await this.page.waitForTimeout(500)
            await this.averageHrsPerWeek.waitFor({ state: 'visible' })
            await this.averageHrsPerWeek.fill(data.IncomeData3.averageHrsPerWeek)
        }
        await this.annualizedIncome3.isDisabled
        await expect(this.annualizedIncome3).toHaveValue(data.IncomeData3.annualizedIncome3)
        await this.comments3.fill(data.IncomeData3.comments3)
    }
    //Fourth Income
    public async incomeDetails4(data: AllIncomeDetails) {
        await this.incomeDes4.fill(data.IncomeData4.incomeDes4)
        await this.amount4.fill(data.IncomeData4.amount4)
        await this.payFrequency4.selectOption(data.IncomeData4.payFrequency4)
        await this.annualizedIncome4.isDisabled
        await expect(this.annualizedIncome4).toHaveValue(data.IncomeData4.annualizedIncome4)
        await this.comments4.fill(data.IncomeData4.comments4)
    }
    //Fifth Income
    public async incomeDetails5(data: AllIncomeDetails) {
        await this.incomeDes5.fill(data.IncomeData5.incomeDes5)
        await this.amount5.fill(data.IncomeData5.amount5)
        await this.payFrequency5.selectOption(data.IncomeData5.payFrequency5)
        await this.annualizedIncome5.isDisabled
        await expect(this.annualizedIncome5).toHaveValue(data.IncomeData5.annualizedIncome5)
        await this.comments5.fill(data.IncomeData5.comments5)
    }
    //Sixth Income
    public async incomeDetails6(data: AllIncomeDetails) {
        await this.incomeDes6.fill(data.IncomeData6.incomeDes6)
        await this.amount6.fill(data.IncomeData6.amount6)
        await this.payFrequency6.selectOption(data.IncomeData6.payFrequency6)
        await this.annualizedIncome6.isDisabled
        await expect(this.annualizedIncome6).toHaveValue(data.IncomeData6.annualizedIncome6)
        await this.comments6.fill(data.IncomeData6.comments6)
        await this.save.click()
        await this.okButton.click()
        await this.incomeHistoryButton.click()
        await this.page.waitForTimeout(500)
        await this.incomeHistoryCloseButton.click()
        await this.closeSymbol.click()
    }
    // Co-Borrower Income
    public async coBorrowerIncome(borrowerInc: Boolean, data: AllIncomeDetails) {
        if ((borrowerInc)) {
            await this.editIncomePage2.click();
            if (data) {
                await this.incomeDes1.click()
                await this.incomeDes1.fill(data.IncomeData1.incomeDes1)

                const payFrequency1: string = "Monthly";
                switch (payFrequency1) {

                    case "Daily":
                        await this.amount1.fill(data.IncomeData1.amount1)
                        await this.payFrequency1.selectOption(data.IncomeData1.payFrequency1)
                        await this.annualizedIncome1.isDisabled
                        await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncome1)
                        await this.comments1.fill(data.IncomeData1.comments1)
                        break;
                    case "Daily":
                        await this.amount1.fill(data.IncomeData1.amountD)
                        await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyD)
                        await this.annualizedIncome1.isDisabled
                        await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeD)
                        await this.comments1.fill(data.IncomeData1.comments1)
                        break;
                    case "Weekly":
                        await this.amount1.fill(data.IncomeData1.amountW)
                        await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyW)
                        await this.annualizedIncome1.isDisabled
                        await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeW)
                        await this.comments1.fill(data.IncomeData1.comments1)
                        break;
                    case "Every Two Weeks":
                        await this.amount1.fill(data.IncomeData1.amountETW)
                        await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyETW)
                        await this.annualizedIncome1.isDisabled
                        await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeETW)
                        await this.comments1.fill(data.IncomeData1.comments1)
                        break;
                    case "Monthly":
                        await this.amount1.fill(data.IncomeData1.amountM)
                        await this.payFrequency1.selectOption(data.IncomeData1.payFrequencyM)
                        await this.annualizedIncome1.isDisabled
                        await expect(this.annualizedIncome1).toHaveValue(data.IncomeData1.annualizedIncomeM)
                        await this.comments1.fill(data.IncomeData1.comments1)
                        break;
                    default:
                        break;
                }
                await this.save.click()
                await this.okButton.click()
                await this.closeSymbol.click()
                // await this.nextButton.click()
            }
        }
        else {
            await this.closeSymbol.click()
            await this.nextButton.click()
        }
    }
    // Update Income Details
    public async updateIncome(UpdateIncome: Boolean, data: AllIncomeDetails) {
        if (UpdateIncome) {
            await this.editIncomePage.click();
        }
        else {
            await this.editIncomePage1U.click();
        }
        await this.incomeDes2U.fill(data.IncomeData2.incomeDes2U)
        await this.amount2U.fill(data.IncomeData2.amount2U)
        await this.payFrequency2U.selectOption(data.IncomeData2.payFrequency2U)
        await this.annualizedIncome2U.isDisabled
        await expect(this.annualizedIncome2U).toHaveValue(data.IncomeData2.annualizedIncome2U)
        await this.comments2U.fill(data.IncomeData2.comments2U)
        await this.save.click()
        await this.okButton.click()
        await this.closeSymbol.click()
    }
    // Delete Second Income 
    public async deleteSecondIncome(DeleteIncome: Boolean) {
        if (DeleteIncome) {
            await this.DeleteIncome.click();
            await this.okButton.click()
            await this.okButton.click()
        }
        else {
            await this.nextButton.click()
        }
    }
    // Close Popup 
    public async closeIncomePopup(usingCancelBtn: boolean, shouldConfirmButton: boolean) {
        if (usingCancelBtn) {
            await this.cancelButton.click()
            await expect(this.confirmationDialogYes).toBeVisible()
            if (shouldConfirmButton) {
                await this.confirmationDialogYes.click()
            }
            else {
                await this.confirmationDialogNo.click()
                await this.nextButton.click()
            }
        }
        else {
            // await this.closeSymbol.click()
            await this.nextButton.click()
        }
    }
}

