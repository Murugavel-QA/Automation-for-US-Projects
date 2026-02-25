import { Locator, Page } from "playwright/test";
import { expect } from "playwright/test";
import { ScopeOfWorkData } from "../../types/scope-of-work-data";
 
export class ScopeOfWork {
 
page: Page
scopeOfWorkPage: Locator
companyNameContractor:Locator
companyNameIntermediary:Locator
contactNameContractor:Locator
contactNameIntermediary:Locator
saveInfoButton:Locator
okButton: Locator
addNewButtonHard: Locator
costItemHardSelect: Locator
costItemHardText: Locator
amountHard: Locator
addNewButtonSoft: Locator
costItemSoftSelect: Locator
costItemSoftText: Locator
amountSoft: Locator
saveButton: Locator
nextButton: Locator
 
constructor(page: Page) {
    this.page = page
    this.scopeOfWorkPage = this.page.getByRole('listitem').filter({ hasText: 'Scope of Work' })
    this.companyNameContractor = this.page.locator('[id="company"]').last()
    this.companyNameIntermediary = this.page.locator('[id="company2"]').last()
    this.contactNameContractor = this.page.locator('[id="contract"]').last()
    this.contactNameIntermediary = this.page.locator('[id="contract2"]').last()
    this.saveInfoButton = this.page.getByRole('button', { name: 'Save Information' })
    this.okButton = this.page.getByRole('button', { name: 'OK' })
    this.addNewButtonHard = this.page.getByRole('button', { name: 'Add New' }).first()
    this.costItemHardSelect = this.page.locator('[id="costItem"]').last()
    this.costItemHardText = this.page.locator('[id="description_text"]').last()
    this.amountHard = this.page.locator('[id="costAmount"]').last()
    this.addNewButtonSoft= this.page.getByRole('button', { name: 'Add New' }).last()
    this.costItemSoftSelect = this.page.getByRole('cell', { name: 'Select' }).getByRole('combobox')
    this.costItemSoftText = this.page.locator('[id="description_text"]').last()
    this.amountSoft = this.page.locator('[id="costAmount"]').last()
    this.saveButton = this.page.getByRole('button', { name: 'Save' }).last()
    this.nextButton = this.page.getByRole('button', { name: 'Next' })

}
 
public async enterScopeOfWork() {
    await this.scopeOfWorkPage.click();
}
 
public async contractorInformation(data: ScopeOfWorkData) {
    await this.companyNameContractor.selectOption(data.companyNameContractor);
    await this.companyNameIntermediary.selectOption(data.companyNameIntermediary);
    await this.contactNameContractor.fill(data.contactNameContractor);
    await this.contactNameIntermediary.fill(data.contactNameIntermediary);
    await this.saveInfoButton.click();
    await this.okButton.click();
}
 
public async hardCosts(data: ScopeOfWorkData){
 
    await this.addNewButtonHard.click();
    await this.costItemHardSelect.selectOption(data.costItemHardSelect);
    await this.costItemHardText.fill(data.costItemHardText);
    await this.amountHard.fill(data.amountHard);
    await this.saveButton.click();
    await this.okButton.click();
}
 
public async softCosts(data: ScopeOfWorkData){

    await this.addNewButtonSoft.click();
    await this.costItemSoftSelect.selectOption(data.costItemSoftSelect);
    await this.costItemSoftText.fill(data.costItemSoftText);
    await this.amountSoft.fill(data.amountSoft);
    await this.saveButton.click();
    await this.okButton.click();
 }
 public async nextScreen() {
    await this.nextButton.click();
 }
}
