import { Locator, Page } from "playwright/test";
import { expect } from "playwright/test";

export class ProductEligibility {
    page: Page
    chooseProductFirsttimeBuyer: Locator
    chooseProductAHP: Locator
    saveButton: Locator
    okButton: Locator
    nextButton: Locator
    confirmationDialogYes: Locator
    confirmationDialogNo: Locator
    cancelButton: Locator
    chooseProductWHPPlus: Locator
    chooseProductFirsttimeBuyerWHP: Locator
    qaRehab: Locator
    accesibilityRehab: Locator

    constructor(page: Page) {
        this.page = page
        this.chooseProductFirsttimeBuyer = this.page.locator('[id="radio1"]').filter({ hasText: 'First time Homebuyer Product' })
        this.chooseProductAHP = this.page.locator('[id=radio10131]').filter({ hasText: 'AHAMED AHP' })
        this.saveButton = this.page.getByRole('button', { name: 'Save', exact: true })
        this.okButton = this.page.getByRole('button', { name: 'OK', exact: true })
        this.cancelButton = this.page.getByRole('button', { name: 'Cancel' })
        this.nextButton = this.page.getByRole('button', { name: 'Next', exact: true })
        this.confirmationDialogYes = this.page.getByRole('button', { name: 'OK', exact: true })
        this.confirmationDialogNo = this.page.getByRole('button', { name: 'Cancel', exact: true })
        this.chooseProductWHPPlus = this.page.locator('[id=radio10130]').filter({ hasText: 'AHAMED WHP++' })
        this.chooseProductFirsttimeBuyerWHP = this.page.locator('[id="radio10148"]').filter({ hasText: 'First time Homebuyer Product WHP+' })
        this.qaRehab = this.page.locator('[id="radio10121"]').filter({ hasText: 'QA Rehab Product' })
        this.accesibilityRehab = this.page.locator('[id="radio5"]').filter({ hasText: 'Accesibility Rehab Product' })
    }

    public async eligibleProductSelection(product: string) {
        if(product === 'AHP') {
        await this.chooseProductAHP.waitFor({ state: "visible" })
        await this.chooseProductAHP.check()
        await expect(this.chooseProductAHP).toBeChecked()
        await this.saveButton.click()
        await this.okButton.click()
        await this.cancelButton.click()
    }
       if(product === 'WHP') {
        await this.chooseProductWHPPlus.waitFor({ state: "visible" })
        await this.chooseProductWHPPlus.check()
        await expect(this.chooseProductWHPPlus).toBeChecked()
        await this.saveButton.click()
        await this.okButton.click()
        await this.cancelButton.click()
    }
       if(product === 'Rehab') {
        await this.qaRehab.waitFor({ state: "visible" })
        await this.qaRehab.check()
        await expect(this.qaRehab).toBeChecked()
        await this.saveButton.click()
        await this.okButton.click()
        await this.cancelButton.click()
    }
        }

    public async updateProductSelection(product: string) {
        if(product === 'AHP') {
        await this.chooseProductFirsttimeBuyer.waitFor({ state: 'visible' })
        //await this.page.waitForTimeout(200)
        if (await this.chooseProductFirsttimeBuyer.isEnabled()) {
            await this.chooseProductFirsttimeBuyer.check()
            await expect(this.chooseProductFirsttimeBuyer).toBeChecked()
        }
        else {
            await this.chooseProductAHP.waitFor({ state: 'visible' })
            await this.chooseProductAHP.check()
            await expect(this.chooseProductAHP).toBeChecked()
        }
        await this.saveButton.click()
        await this.okButton.click()
    }
    if(product === 'WHP') {
        await this.chooseProductFirsttimeBuyerWHP.waitFor({ state: 'visible' })
        //await this.page.waitForTimeout(200)
        if (await this.chooseProductFirsttimeBuyerWHP.isEnabled()) {
            await this.chooseProductFirsttimeBuyerWHP.check()
            await expect(this.chooseProductFirsttimeBuyerWHP).toBeChecked()
        }
        else {
            await this.chooseProductWHPPlus.waitFor({ state: 'visible' })
            await this.chooseProductWHPPlus.check()
            await expect(this.chooseProductWHPPlus).toBeChecked()
        }
        await this.saveButton.click()
        await this.okButton.click()
    }
    
    if(product === 'Rehab') {
        await this.accesibilityRehab.waitFor({ state: 'visible' })
        //await this.page.waitForTimeout(200)
        if (await this.accesibilityRehab.isEnabled()) {
            await this.accesibilityRehab.check()
            await expect(this.accesibilityRehab).toBeChecked()
        }
        else {
            await this.qaRehab.waitFor({ state: 'visible' })
            await this.qaRehab.check()
            await expect(this.qaRehab).toBeChecked()
        }
        await this.saveButton.click()
        await this.okButton.click()
    }
    }

    public async closeproductEligibilityAlertPopup(shouldConfirmButton: boolean) {
        await expect(this.confirmationDialogYes).toBeVisible()
        if (shouldConfirmButton) {
            await this.confirmationDialogYes.click()
        }
        else {
            await this.confirmationDialogNo.click()
            await this.nextButton.click()
        }
    }
}