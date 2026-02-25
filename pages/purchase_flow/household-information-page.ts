import { Locator, Page, expect } from "playwright/test";
import { HouseholdData } from "types/household-information-data";

export class AddNewApplication {
    page: Page
    applicationType: Locator
    addnew: Locator
    prefix: Locator
    firstName: Locator
    middleInitial: Locator
    lastName: Locator
    suffix: Locator
    borrowerType: Locator
    relationtoBorrower: Locator
    memberhasIncomeYes: Locator
    memberhasIncomeNo: Locator
    veteranNo: Locator
    veteranYes: Locator
    over18No: Locator
    over18Yes: Locator
    fulltimeStudentNo: Locator
    fulltimeStudentYes: Locator
    saveHousehold: Locator
    okbutton: Locator
    cancelButton: Locator
    confirmationYes: Locator
    latestAppNumber: Locator

    constructor(page: Page) {
        this.page = page
        this.applicationType = this.page.locator('[id="applicationType"]', { hasText: 'Purchase' })
        this.addnew = this.page.getByRole('button', { name: 'Add New' })
        this.prefix = this.page.locator('[id="borrowerPrefix"] [id="borrowerPrefix"]')
        this.firstName = this.page.locator('sai-input').filter({ hasText: 'First Name *' }).locator('#borrowerFirstName')
        this.middleInitial = this.page.locator('sai-input').filter({ hasText: 'Middle Initial' }).locator('#borrowerMidInitial')
        this.lastName = this.page.locator('sai-input').filter({ hasText: 'Last Name *' }).locator('#borrowerLastName')
        this.suffix = this.page.locator('[id="borrowerSuffix"] [id="borrowerSuffix"]')
        this.borrowerType = this.page.locator('[id="borrowerCategory"] [id="borrowerCategory"]')
        this.relationtoBorrower = this.page.locator('[id="borrowerRelation"] [id="borrowerRelation"]')
        this.memberhasIncomeYes = this.page.locator('[id="incomeFlag1"]').filter({ hasText: 'Yes' })
        this.memberhasIncomeNo = this.page.locator('[id="incomeFlag0"]').filter({ hasText: 'No' })
        this.veteranNo = this.page.locator('[id="veteranDependent0"]').filter({ hasText: 'No' })
        this.veteranYes = this.page.locator('[id="veteranDependent1"]').filter({ hasText: 'Yes' })
        this.over18No = this.page.locator('[id="over180"]').filter({ hasText: 'No' })
        this.over18Yes = this.page.locator('[id="over181"]').filter({ hasText: 'Yes' })
        this.fulltimeStudentNo = this.page.locator('[id="fulltime_student0"]').filter({ hasText: 'No' })
        this.fulltimeStudentYes = this.page.locator('[id="fulltime_student1"]').filter({ hasText: 'Yes' })
        this.saveHousehold = this.page.getByRole('button', { name: 'Save' })
        this.confirmationYes = this.page.locator('[id="confirmationYesNoWindowOKid"]')
        this.okbutton = this.page.getByRole('button', { name: 'OK' })
        this.cancelButton = this.page.getByRole('button', { name: 'Cancel' })
        this.latestAppNumber = this.page.locator('[id="loanNo"]').first()
    }

    public async openAddNew() {
        await this.applicationType.click()
        await this.addnew.click()
    }
    //Add Borrower
    public async addNewHouseHold(data: HouseholdData) {
        await this.prefix.selectOption({ label: data.prefix })
        await this.firstName.fill(data.firstName)
        await this.middleInitial.fill(data.middleInitial)
        await this.lastName.fill(data.lastName)
        await this.suffix.selectOption({ label: data.suffix })
    }
    public async chooseBorrower(data: HouseholdData) {
        await this.borrowerType.selectOption({ label: data.borrowerType })
        await this.relationtoBorrower.selectOption({ label: data.relationtoBorrower })
    }
    public async setOptions(data: HouseholdData) {
        if (data.hasIncome) await this.memberhasIncomeYes.check();
        else await this.memberhasIncomeNo.check();

        if (data.veteran !== undefined && data.veteran !== null) {
            if (data.veteran) await this.veteranYes.check();
            else await this.veteranNo.check();
        }

        if (data.isAdult) await this.over18Yes.check();
        else await this.over18No.check();

        if (data.isStudent) await this.fulltimeStudentYes.check();
        else await this.fulltimeStudentNo.check();
    }

    public async saveHouseHold() {
        await this.saveHousehold.click();
    }

    public async handleSaveAlert(addAnother: boolean, moveNext: boolean) {
        if (addAnother) {
            await this.okbutton.click();
        }
        else {
            await this.cancelButton.click();
            if (moveNext) {
                await this.okbutton.click();
            }
            else {
                await this.cancelButton.click();
            }
        }
    }

    public async applicationNumbers() {
        const appNumberText = (await this.latestAppNumber.textContent())?.trim()
        console.log(`Application Number: ${appNumberText}`)
        return appNumberText
    }

    public async handleSecondHousehold(data: HouseholdData) {
        await this.addNewHouseHold(data);
        await this.chooseBorrower(data);
        await this.setOptions(data);
        await this.saveHouseHold();
        await this.handleSaveAlert(false, false)
    }
    async getHouseholdCount(): Promise<number> {
        return await this.page.locator('[id="editIconid"]').count();
    }
}

export class UpdateApplication {
    page: Page
    editicon: Locator
    middleInitial: Locator
    lastName: Locator
    saveHousehold: Locator
    okbutton: Locator
    cancelbutton: Locator
    deleteicon: Locator
    deleteconfalert: Locator
    deleteokbutton: Locator
    nextButton: Locator

    constructor(page: Page) {
        this.page = page
        this.editicon = this.page.locator('[id="editIconid"]').last()
        this.middleInitial = this.page.locator('sai-input').filter({ hasText: 'Middle Initial' }).locator('#borrowerMidInitial')
        this.lastName = this.page.locator('sai-input').filter({ hasText: 'Last Name *' }).locator('#borrowerLastName')
        this.saveHousehold = this.page.getByRole('button', { name: 'Save' })
        this.okbutton = this.page.getByRole('button', { name: 'OK' })
        this.cancelbutton = this.page.getByRole('button', { name: 'Cancel' })
        this.deleteicon = this.page.locator('#deleteHousehold1id')
        this.deleteconfalert = this.page.getByRole('button', { name: 'OK' })
        this.deleteokbutton = this.page.getByRole('button', { name: 'OK' })
        this.nextButton = this.page.getByRole('button', { name: 'Next' })
    }
    public async updateHouseholdInfo(data: HouseholdData) {
        await this.editicon.click()
        await this.middleInitial.fill(data.middleInitial)
        await this.lastName.fill(data.lastName)
        await this.saveHousehold.click()
        await this.okbutton.click()
        await this.cancelbutton.click()
    }
    public async deleteHouseholdInfo() {
        await expect(this.deleteicon).toBeVisible()
        await this.deleteicon.waitFor({ state: 'visible' })
        await this.deleteicon.click()
        await this.deleteconfalert.click()
        await this.deleteokbutton.click()
        await this.cancelbutton.click()
    }
}


