import { Locator, Page } from "playwright/test";
import { expect } from "playwright/test";
import { PurchaseDetails, PropertyDetails, AdditionalInfo, AdditonalInfoRehab } from "../../types/property-Information-data"

export class PropertyInformation {
    //Property Purchase Details
    page: Page
    propertyUse: Locator
    propertyType: Locator
    purchasePrice: Locator
    appraisedValue: Locator
    expectedClosingDate: Locator
    expectedClosingDatePicker: Locator
    //Property Address
    street: Locator
    aptsuiteNo: Locator
    city: Locator
    state: Locator
    county: Locator
    zip1: Locator
    zip2: Locator
    censusTract: Locator
    //Additional Info
    firstTimeHomeBuyerNo: Locator
    firstTimeHomeBuyerYes: Locator
    memberOwnedPropertyNo: Locator
    memberOwnedPropertyYes: Locator
    propertyLocatedinRuralAreaNo: Locator
    propertyLocatedinRuralAreaYes: Locator
    singleFamilyStructureNo: Locator
    singleFamilyStructureYes: Locator
    manufacturedHomeNo: Locator
    manufacturedHomeYes: Locator
    newConstructionNo: Locator
    newConstructionYes: Locator
    governmentAgencyNo: Locator
    governmentAgencyYes: Locator
    saveButton: Locator
    OkButton: Locator
    confirmationDialogYes: Locator
    confirmationDialogNo: Locator
    nextButton: Locator
    cancelButton: Locator
    nxtMonth: Locator
    lastSelectedDate?:string
     //Additional Info
    atlantaMemberOwnedPropertyYes: Locator //Rehab
    atlantaMemberOwnedPropertyNo: Locator  //Rehab
    datePropertyPurchasedDatePicker: Locator //Rehab
    datePropertyPurchaseDate:Locator
    cspProduct:Locator

    constructor(page: Page) {
        this.page = page
        this.propertyUse = this.page.locator('[id="Property Use"]').last()
        this.propertyType = this.page.locator('[id="PropertyType"]').last()
        this.purchasePrice = this.page.locator('[id="purchasePrice"]').last()
        this.appraisedValue = this.page.locator('[id="Appraised Value"]').last()
        this.expectedClosingDate = this.page.locator('[id="expectedClosingDate"]').last()
        this.expectedClosingDatePicker = this.page.getByRole('button', { name: 'Open calendar' }).last()
        this.street = this.page.locator('[id="addressline1"]').last()
        this.aptsuiteNo = this.page.locator('[id="addressline2"]').last()
        this.city = this.page.locator('[id="city"]').last()
        this.state = this.page.locator('[id="state"]').last()
        this.county = this.page.locator('[id="county"]').last()
        this.zip1 = this.page.locator('[id="zip1"]').last()
        this.zip2 = this.page.locator('[id="zip2"] [id="zip2"]')
        this.censusTract = this.page.locator('[id="cencus"]').last()
        this.firstTimeHomeBuyerNo = this.page.locator('[id="Homebuyer"]').getByText('No').first()
        this.firstTimeHomeBuyerYes = this.page.locator('[id="Homebuyer"]').getByText('Yes').first()
        this.memberOwnedPropertyNo = this.page.locator('#MemberOwned').getByText('No')
        this.memberOwnedPropertyYes = this.page.locator('#MemberOwned').getByText('Yes')
        this.propertyLocatedinRuralAreaNo = this.page.locator('#RuralArea').getByText('No')
        this.propertyLocatedinRuralAreaYes = this.page.locator('#RuralArea').getByText('Yes')
        this.singleFamilyStructureNo = this.page.locator('#Single').getByText('No')
        this.singleFamilyStructureYes = this.page.locator('#Single').getByText('Yes')
        this.manufacturedHomeNo = this.page.locator('#Manufactured').getByText('No')
        this.manufacturedHomeYes = this.page.locator('#Manufactured').getByText('Yes')
        this.newConstructionNo = this.page.locator('#NewlaiIsNewcons').getByText('No')
        this.newConstructionYes = this.page.locator('#NewlaiIsNewcons').getByText('Yes')
        this.governmentAgencyNo = this.page.locator('#PropertyLocated').getByText('No').first()
        this.governmentAgencyYes = this.page.locator('#PropertyLocated').getByText('Yes').first()
        this.saveButton = this.page.getByRole('button', { name: 'Save', exact: true })
        this.OkButton = this.page.getByRole('button', { name: 'OK' })
        this.confirmationDialogYes = this.page.getByRole('button', { name: 'OK' })
        this.confirmationDialogNo = this.page.getByRole('button', { name: 'Cancel' })
        this.nextButton = this.page.getByRole('button', { name: 'Next' })
        this.cancelButton = this.page.getByRole('button', { name: 'Cancel' })
        this.nxtMonth = this.page.getByRole('button', { name: 'Next month' })
        this.atlantaMemberOwnedPropertyNo = this.page.locator('#MemberOwned').getByText('No')
        this.atlantaMemberOwnedPropertyYes = this.page.locator('#MemberOwned').getByText('Yes')
        this.cspProduct = this.page.locator('[id="propertyRuralName"]').first()
        // Rehab
        this.datePropertyPurchasedDatePicker = this.page.getByRole('button', { name: 'Open calendar' }).first()
        this.datePropertyPurchaseDate=this.page.locator('input[name="propertyPurchaseDate"]')
    
    }
    // Enter Purchase Information
    public async enterPropertyPurchaseInfo(data: PurchaseDetails) {
        await expect(this.propertyUse).toBeDisabled()
        await expect(this.propertyUse).toHaveValue("Primary Residence")
        await this.propertyType.selectOption({ label: data.propertyType })
        await this.purchasePrice.fill(data.purchasePrice)
        await this.appraisedValue.fill(data.appraisedValue)
        //await this.expectedClosingDate.waitFor({ state: 'visible' })
        //await this.expectedClosingDate.fill(data.expectedClosingDate)
    }

     public async expectedDate() {
        await expect(this.expectedClosingDatePicker).toBeVisible()
        await this.expectedClosingDatePicker.scrollIntoViewIfNeeded();
        await this.expectedClosingDatePicker.click()
        const today = new Date();
        const futureDate = new Date();
        futureDate.setDate(today.getDate() + 10);
 
        const todayMonth = today.getMonth();
        const futureMonth = futureDate.getMonth();
        const futureYear = futureDate.getFullYear();
        const futureDay = futureDate.getDate();
 
        if (futureMonth > todayMonth || futureYear > today.getFullYear()) {
            await this.nxtMonth.click();
        }
        const dayCell = this.page.getByRole('gridcell', { name: futureDay.toString() });
        await dayCell.first().click();
        const pad = (n: number) => n.toString().padStart(2, '0');
        this.lastSelectedDate = `${pad(futureDate.getMonth() + 1)}/${pad(futureDate.getDate())}/${futureDate.getFullYear()}`;
        ////await expect(this.expectedClosingDate).toHaveValue(this.lastSelectedDate)
        console.log("Last Selected value is :", this.lastSelectedDate)
 
    }

    // Enter Addional Information
      public async enterAdditionalInfo(data: any) {
        const toBool = (value: any): boolean =>
            typeof value === 'string' ? value.toLowerCase() === 'true' : Boolean(value);
 
        await (toBool(data.firstTimeHomeBuyer) ? this.firstTimeHomeBuyerYes : this.firstTimeHomeBuyerNo).check();
        await (toBool(data.memberOwnedProperty) ? this.memberOwnedPropertyYes : this.memberOwnedPropertyNo).check();
        await (toBool(data.propertyLocatedInRuralArea) ? this.propertyLocatedinRuralAreaYes : this.propertyLocatedinRuralAreaNo).check();
        await (toBool(data.singleFamilyStructure) ? this.singleFamilyStructureYes : this.singleFamilyStructureNo).check();
        await (toBool(data.manufacturedHome) ? this.manufacturedHomeYes : this.manufacturedHomeNo).check();
        await (toBool(data.newConstruction) ? this.newConstructionYes : this.newConstructionNo).check();
        await (toBool(data.governmentAgency) ? this.governmentAgencyYes : this.governmentAgencyNo).check();
        if(await this.cspProduct.isVisible()){
            await expect(this.cspProduct).toBeEditable()
            await this.cspProduct.fill(data.cspProduct)
        }
    }

    // Enter Property Information
    public async enterPropertyAddressInfo(data: PropertyDetails) {
        await this.street.fill(data.street)
        await this.aptsuiteNo.fill(data.suiteNo)
        await this.city.scrollIntoViewIfNeeded()
        await this.city.fill(data.city)
        await this.state.selectOption(data.state)
        await this.county.selectOption(data.county)
        await this.zip1.waitFor({ state: 'visible' })
        await expect(this.zip1).toBeEditable()
        await this.zip1.fill(data.zip1)
        await this.zip1.press('Enter');
        await this.zip2.fill(data.zip2)
        await this.censusTract.selectOption(data.census)
        await this.saveButton.click()
        await this.OkButton.click()
        await this.cancelButton.click()
    }

    // Update Property Information 
    public async updateAdditionalInformation(updatedData: AdditionalInfo) {
        await (updatedData.firstTimeHomeBuyer ? this.firstTimeHomeBuyerYes : this.firstTimeHomeBuyerNo).check();
        await (updatedData.memberOwnedProperty ? this.memberOwnedPropertyYes : this.memberOwnedPropertyNo).check();
        await (updatedData.propertyLocatedInRuralArea ? this.propertyLocatedinRuralAreaYes : this.propertyLocatedinRuralAreaNo).check();
        await (updatedData.singleFamilyStructure ? this.singleFamilyStructureYes : this.singleFamilyStructureNo).check();
        await (updatedData.manufacturedHome ? this.manufacturedHomeYes : this.manufacturedHomeNo).check();
        await (updatedData.newConstruction ? this.newConstructionYes : this.newConstructionNo).check();
        //await (updatedData.governmentAgency ? this.governmentAgencyYes : this.governmentAgencyNo).check();
        await this.saveButton.waitFor({ state: 'visible' })
        await this.saveButton.click()
        await this.OkButton.click()
    }
    // public async updateAdditionalInformation(updatedData: AdditionalInfo) {
    //     await (updatedData.firstTimeHomeBuyer ? this.firstTimeHomeBuyerYes : this.firstTimeHomeBuyerNo).check();
    //     await (updatedData.memberOwnedProperty ? this.memberOwnedPropertyYes : this.memberOwnedPropertyNo).check();
    //     await (updatedData.propertyLocatedInRuralArea ? this.propertyLocatedinRuralAreaYes : this.propertyLocatedinRuralAreaNo).check();
    //     await (updatedData.singleFamilyStructure ? this.singleFamilyStructureYes : this.singleFamilyStructureNo).check();
    //     await (updatedData.manufacturedHome ? this.manufacturedHomeYes : this.manufacturedHomeNo).check();
    //     await (updatedData.newConstruction ? this.newConstructionYes : this.newConstructionNo).check();
    //     await (updatedData.governmentAgency ? this.governmentAgencyNo : this.governmentAgencyYes).check();
    //     await this.saveButton.waitFor({ state: 'visible' })
    //     await this.saveButton.click()
    //     await this.OkButton.click()
    // }
    // Close Popup
    public async closePropertyPopup(shouldConfirmButton: boolean) {
        await expect(this.confirmationDialogYes).toBeVisible()
        if (shouldConfirmButton) {
            await this.confirmationDialogYes.waitFor({state:"visible", timeout:5000})// new;ly
            await this.confirmationDialogYes.click()
        }
        else {
            await this.confirmationDialogNo.waitFor({state:"visible", timeout:5000})// new;ly
            await this.confirmationDialogNo.click()
            await this.nextButton.click()
        }
    }
    public async selectAdditionalInfoRehab(data: AdditonalInfoRehab){
   
        await (data.atlantaMemberOwned ? this.atlantaMemberOwnedPropertyYes : this.atlantaMemberOwnedPropertyNo).check();
        await (data.propertyLocated ? this.propertyLocatedinRuralAreaYes : this.propertyLocatedinRuralAreaNo).check();
        await (data.singleFamilyStructure ? this.singleFamilyStructureYes : this.singleFamilyStructureNo).check();
        await (data.manufactureHome ? this.manufacturedHomeYes : this.manufacturedHomeNo).check();
        await (data.newConstruction ? this.newConstructionYes : this.newConstructionNo).check();
        // await this.saveButton.waitFor({ state: 'visible' })
        // await this.saveButton.click()
        // await this.OkButton.click()  

}
    public async enterPropertyPurchaseInfoRehab(data: PurchaseDetails) {
        await expect(this.propertyUse).toBeDisabled()
        await expect(this.propertyUse).toHaveValue("Primary Residence")
        await this.propertyType.selectOption({ label: data.propertyType })
    }
    public async selectDatePropertyPurchased(daysInPast: number = 2) {
    await expect(this.datePropertyPurchasedDatePicker).toBeVisible()
    await this.datePropertyPurchasedDatePicker.scrollIntoViewIfNeeded();
    await this.datePropertyPurchasedDatePicker.click()
   
    const today = new Date();
    const pastDate = new Date();
    pastDate.setDate(today.getDate() - daysInPast);
    const todayMonth = today.getMonth();
    const pastMonth = pastDate.getMonth();
    const pastYear = pastDate.getFullYear();
    const pastDay = pastDate.getDate();
    // If we need to go to previous month
    if (pastMonth < todayMonth || pastYear < today.getFullYear()) {
        // Note: You might need to add a locator for previous month button if it's not already defined
        const prevMonthBtn = this.page.getByRole('button', { name: 'Previous month' });
        await prevMonthBtn.click();
    }
    const dayCell = this.page.getByRole('gridcell', { name: pastDay.toString() });
    await dayCell.first().click();
   
    const pad = (n: number) => n.toString().padStart(2, '0');
    this.lastSelectedDate = `${pad(pastDate.getMonth() + 2)}/${pad(pastDate.getDate())}/${pastDate.getFullYear()}`;
    //await expect(this.datePropertyPurchaseDate).toHaveValue(this.lastSelectedDate);
    //console.log("Selected past date is:", this.lastSelectedDate);
}
 public async nextScreen() {
    await this.nextButton.click();
 }
}





