import { Locator, Page, expect } from "@playwright/test";
import { IntakeDocUpload } from "types/intake-documents-data";
import { IntakeDocUpload2 } from "types/intake-documents-data";
import { DocStatus } from "types/intake-documents-data";
import { product } from "@steps/homepage-step"

export class IntakeDocuments {
    page: Page
    documentOne: Locator
    chooseFile: Locator
    uploadDocument: Locator
    successConf: Locator
    documentTwo: Locator
    documentThree: Locator
    documentFour: Locator
    documentFive: Locator
    documentSix: Locator
    cancelButton: Locator
    saveButton: Locator
    successOk: Locator
    deleteDocumentOne: Locator
    deleteDocumentTwo: Locator
    deleteDocumentThree: Locator
    //memberCertificationDoc: Locator
    oKConf: Locator
    deleteSuccess: Locator
    nxtButton: Locator
    updateBtn: Locator
    intakeDocs: Locator
    documentOneStatus: Locator
    documentTwoStatus: Locator
    documentThreeStatus: Locator
    documentFourStatus: Locator
    documentFiveStatus: Locator
    documentSixStatus: Locator
    deleteIncomeDoc:Locator

    constructor(page: Page) {
        this.page = page
        // Document Upload Locators
        this.documentOne = this.page.locator('[id="attach0"]').first()
        this.chooseFile = this.page.getByRole('button', { name: 'Choose File' })
        this.uploadDocument = this.page.locator('[id="documentUpload"]').last()
        this.documentTwo = this.page.locator('[id="attach1"]').first()//getByRole('row', { name: 'Intake - Purchase Intake' }).locator('#attach1')//locator('[id="attach1"]') 
        this.documentThree = this.page.locator('[id="attach2"]').first() 
        this.documentFour = this.page.locator('[id="attach3"]').first()
        this.documentFive = this.page.locator('[id="attach4"]').first()
        this.documentSix = this.page.locator('[id="attach5"]').first()
       // Delete Document Locators
        this.deleteDocumentOne = this.page.getByRole('row', { name: '   Deletedocc1.pdf delete' }).locator('[id="deleteCost Break Downid"]')
        this.deleteDocumentTwo = this.page.getByRole('row', { name: '   Deletedocc2.pdf delete' }).locator('[id="deleteIntake - Purchase Intake Certification (signed)id"]')
        this.deleteDocumentThree = this.page.getByRole('row', { name: '   Deletedocc3.pdf delete' }).locator('[id="deletePrefunding - Executed Funding Certification (ARP)id"]')
        // Menu/tab locators
        this.intakeDocs = this.page.getByRole('listitem').filter({ hasText: 'Intake Documents' })
        // Document status locators
        this.documentOneStatus = this.page.locator('#Status0')
        this.documentTwoStatus = this.page.locator('#Status1')
        this.documentThreeStatus = this.page.locator('#Status2')
        this.documentFourStatus = this.page.locator('#Status3')
        this.documentFiveStatus = this.page.locator('#Status4')
        this.documentSixStatus = this.page.locator('#Status5')
        // Save, Cancel, and Success Buttons
        this.saveButton = this.page.getByRole('button', { name: 'Save', exact: true })
        this.successOk = this.page.getByRole('button', { name: 'OK' })
        this.successConf = this.page.getByRole('button', { name: 'OK' })
        this.cancelButton = this.page.getByRole('button', { name: 'Cancel' })
        this.oKConf = this.page.getByRole('button', { name: 'OK' })
        this.deleteSuccess = this.page.getByRole('button', { name: 'OK' })
        this.nxtButton = this.page.getByRole('button', { name: 'Next' })
        this.updateBtn = this.page.getByRole('button', { name: 'Update' })
        //this.memberCertificationDoc= this.page.getByRole('row', { name: '   Deletedocc4.pdf delete' }).locator('[id="deleteMember Certification111111id"]')
        // Rehab
        this.deleteIncomeDoc = this.page.getByRole('row', { name: '   Deletedocc1.pdf delete' }).locator('[id="deleteIntake - Income Documentationid"]')
    }   
 
    // Upload Intake Documents
    public async intakeDoc(data: IntakeDocUpload, documentOne: Boolean, documentTwo: Boolean, documentThree: Boolean,
         documentFour: Boolean, documentFive: Boolean,documentSix: Boolean) {
 
        if (documentOne) {
            await this.documentOne.click()
            await expect(this.chooseFile).toBeVisible()
            await this.page.waitForTimeout(300)
            await this.chooseFile.setInputFiles(data.attachFile1)
            await this.uploadDocument.click()
            await this.page.waitForTimeout(1000)
            await this.successConf.click()
        }
        if (documentTwo) {
            //await this.page.waitForTimeout(300)
            await expect(this.documentTwo).toBeVisible()
            await this.documentTwo.click()
            await this.chooseFile.setInputFiles(data.attachFile2)
            await this.uploadDocument.click()
            await this.successConf.click()
        }
        if (documentThree) {
            //await this.page.waitForTimeout(300)
            await expect(this.documentThree).toBeVisible()
            await this.documentThree.click()
            await this.chooseFile.setInputFiles(data.attachFile3)
            await this.uploadDocument.click()
            await this.successConf.click()
        }
        if (documentFour) {
            //await this.page.waitForTimeout(300)
            await expect(this.documentFour).toBeVisible()
            await this.documentFour.click()
            await this.chooseFile.setInputFiles(data.attachFile4)
            await this.uploadDocument.click()
            await this.successConf.click()
        }
        if (documentFive) {
            //await this.page.waitForTimeout(300)
            await expect(this.documentFive).toBeVisible()
            await this.documentFive.click()
            await this.chooseFile.setInputFiles(data.attachFile4)
            await this.uploadDocument.click()
            await this.successConf.click()
        }
        if (documentSix) {
            //await this.page.waitForTimeout(300)
            await expect(this.documentSix).toBeVisible()
            await this.documentSix.click()
            await this.chooseFile.setInputFiles(data.attachFile4)
            await this.uploadDocument.click()
            await this.successConf.click()
        }
    }
    public async saveScreen() {
        await this.saveButton.click()
        await this.successOk.click()
        await this.cancelButton.click()
        //await this.page.pause()
    }
    // Delete Documents
    public async deleteDoc(data: IntakeDocUpload2 , product:string) {
        if(product==="AHP") {
        for (let i = 0; i <= 3; i++) {
            if (i == 0) {
                await this.documentOne.click()
                await this.chooseFile.setInputFiles(data.attachDoc1)
                await this.uploadDocument.click()
                await this.successConf.click()
                await this.cancelButton.click()
                await this.deleteDocumentOne.click()
                await this.oKConf.click()
                await this.deleteSuccess.click()
            }
            if (i == 1) {
                await this.documentTwo.click()
                await this.chooseFile.setInputFiles(data.attachDoc2)
                await this.uploadDocument.click()
                await this.successConf.click()
                await this.cancelButton.click()
                await this.deleteDocumentTwo.click()
                await this.oKConf.click()
                await this.deleteSuccess.click()
            }
            if (i == 2) {
                await this.documentThree.click()
                await this.chooseFile.setInputFiles(data.attachDoc3)
                await this.uploadDocument.click()
                await this.successConf.click()
                await this.cancelButton.click()
                await this.deleteDocumentThree.click()
                await this.oKConf.click()
                await this.deleteSuccess.click()
            }
            if (i == 3) {
                await this.documentFour.click()
                await this.chooseFile.setInputFiles(data.attachDoc4)
                await this.uploadDocument.click()
                await this.successConf.click()
                await this.cancelButton.click()
                //await this.memberCertificationDoc.click()
                //await this.oKConf.click()
                //await this.deleteSuccess.click()
            }
        }
    }
    if(product==="Rehab") {
         await this.documentOne.click()
                await this.chooseFile.setInputFiles(data.attachDoc1)
                await this.uploadDocument.click()
                await this.successConf.click()
                await this.cancelButton.click()
                await this.deleteIncomeDoc.click()
                await this.oKConf.click()
                await this.deleteSuccess.click()
            }
    }
       // await this.nxtButton.click()  
    
       // Document Status Update
    public async documentStatus(data: DocStatus, documentFive: Boolean, documentSix: Boolean) {
        await this.intakeDocs.click()
        await this.updateBtn.click()
        await expect(this.documentOneStatus).toBeEnabled()
        await this.documentOneStatus.selectOption(data.DocAccepted)
        await expect(this.documentTwoStatus).toBeEnabled()
        await this.documentTwoStatus.selectOption(data.DocAccepted)
        await expect(this.documentThreeStatus).toBeEnabled()
        await this.documentThreeStatus.selectOption(data.DocAccepted)
        await expect(this.documentFourStatus).toBeEnabled()
        await this.documentFourStatus.selectOption(data.DocRejected)
        if (documentFive) {
            await expect(this.documentFiveStatus).toBeEnabled()
            await this.documentFiveStatus.selectOption(data.DocAccepted)
        }
        if (documentSix) {
            await expect(this.documentSixStatus).toBeEnabled()
            await this.documentSixStatus.selectOption(data.DocAccepted)
        }
        await this.saveButton.click()
        await this.successOk.click()    
    }
    // Document Status ReUpdate
    public async docapprove(data: DocStatus) {
        await this.intakeDocs.click()
        //await this.updateBtn.click()
        await expect(this.documentFourStatus).toBeEnabled()
        await this.documentFourStatus.selectOption(data.DocAccepted)
        await this.saveButton.click()
        await this.successOk.click()
        await this.cancelButton.click()
    }
}
