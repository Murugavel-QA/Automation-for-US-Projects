import { Locator, Page } from "@playwright/test";
 
export class Homepage{
page:Page
applynow : Locator
applynowWHP: Locator
applynowRehab:Locator
continue : Locator
okButton : Locator
 
constructor(page:Page){
    this.page=page
    this.applynow=this.page.locator('[id="PURCHASE"]') //Purchase Application
    this.applynowWHP=this.page.locator('[id="NHP"]') //WHP 
    this.applynowRehab=this.page.locator('[id="REHAB"]') //Rehab
    this.continue=this.page.locator('[id="continueid"]')
    this.okButton=this.page.locator('[id="confirmationYesNoWindowOKid"]')
}


// Create New Puchase Application  
public async createNewApplication(product: string) {
    if(product === 'AHP'){
        await this.applynow.click()
        await this.continue.click()
        await this.okButton.click()
    }
    if(product === 'WHP') { // WHP
    await this.applynowWHP.isVisible()
    await this.applynowWHP.click()
    await this.continue.click()
    await this.okButton.click()
 }
    if(product === 'Rehab') { // Rehab
    await this.applynowRehab.isVisible()
    await this.applynowRehab.click()
    await this.continue.click()
    await this.okButton.click()
  }
}
}