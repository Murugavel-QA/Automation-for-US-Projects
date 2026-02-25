import { Locator, Page } from "playwright";
import { expect } from "playwright/test";
import { ReviewAndSubmitApplication } from "../purchase_flow/reviewAndsubmit-application-page"
import { product } from "../../steps/homepage-step";

export class PostFunding {
    page: Page

    // Locators
    postFundingMenu: Locator
    proofOfPaymentAttach: Locator
    finalHUDAttach: Locator
    disclosureStatementAttach: Locator
    chooseFileButton: Locator
    uploadButton: Locator
    okButton: Locator
    saveButton: Locator
    closingDatepicker: Locator
    closingCostInput: Locator
    confirmCashBackInput: Locator
    
    // Additional locators for complete workflow
    deleteButton: Locator
    sendDocumentsToFHLBankButton: Locator
    termsAndConditionsLink: Locator
    termsCheckbox1: Locator
    termsCheckbox2: Locator
    termsCheckbox3: Locator
    // Locators for WHP product terms and conditions
    termscondcheckbox1WHP: Locator
    termscondcheckbox2WHP: Locator
    termscondcheckbox3WHP: Locator
    termsSaveButton: Locator
    logoutButton: Locator
    updateButton: Locator
    statusDropdowns: Locator[]
    confirmCashBackFHLBInput: Locator
    internalTab: Locator
    internalDocumentAttach: Locator
    postFundingDocumentsListItem: Locator
    applicantTab: Locator
    //reviewUpdateButton: Locator
    sendToMemberBankButton: Locator
    memberBankDropdown: Locator
    memberBankSaveButton: Locator
    deleteFirstDoc:Locator
    deleteSecondDoc:Locator
    nxtMonth: Locator
    lastSelectedDate?:string
    closingDate: Locator
    dateIcon: Locator
    expectedClosingDatePicker: Locator
    expectClosingDate: Locator;
    comment: Locator;
    closeApplicationBtn: Locator;
    remarksForClose: Locator;
    reviewandsubmit: Locator;
    remarkSave: Locator;
    closeBtn: Locator;
    termscondcheckbox1Rehab: Locator;
    internalDocumentAttachRehab: Locator;

    constructor(page: Page) {
        this.page = page
        
        // Menu and navigation
    
        this.postFundingMenu = this.page.getByText('Post Funding', { exact: true })
       // this.reviewUpdateButton = this.page.getByRole('listitem').filter({ hasText: 'Review & Submit Application' })//locator('[id="navigation_Review  & Submit Application"]')
        //this.reviewandsubmit = this.page.getByRole('listitem').filter({ hasText: 'Review & Submit Application' });
        this.reviewandsubmit = this.page.locator('li:has-text("Review & Submit Application")');
        
        // Document attachment locators
        this.proofOfPaymentAttach = this.page.locator('[id="attach0"]').first()
        this.finalHUDAttach = this.page.locator('#attach1').first()
        this.disclosureStatementAttach = this.page.locator('#attach2').first()
        
        // Delete Documents
        this.deleteFirstDoc = this.page.getByRole('cell', { name: '   doc1.pdf delete' }).locator('[id="delete"]').first()
        this.deleteSecondDoc = this.page.getByRole('cell', { name: '   doc2.pdf delete' }).locator('[id="delete"]').first()
        
        
        // Common buttons and inputs
        this.chooseFileButton = this.page.getByRole('button', { name: 'Choose File' })
        this.uploadButton = this.page.getByRole('button', { name: 'Upload' })
        this.okButton = this.page.getByRole('button', { name: 'OK' })
        this.saveButton = this.page.getByRole('button', { name: 'Save', exact: true }).first()
        this.remarkSave = this.page.getByRole('button', { name: 'Save', exact: true }).last()
        this.closeBtn = this.page.locator('#workflowCommends').getByRole('button', { name: 'Close' })

        // Form inputs
        this.closingDatepicker = this.page.locator('[id="closingDate"]') //locator('.input-group.ng-tns-c1205077789-4 > .input-group-prepend > .mat-datepicker-toggle > .mdc-icon-button')
        this.dateIcon = this.page.locator('.mdc-icon-button.mat-mdc-icon-button.mat-unthemed.mat-mdc-button-base.cdk-focused')
        this.closingCostInput = this.page.locator('input[name="Closing Cost"]')
        this.confirmCashBackInput = this.page.locator('input[name="confirmcashBack2"]')

        // Additional workflow locators
        this.deleteButton = this.page.locator('#deleteid')
        this.sendDocumentsToFHLBankButton = this.page.getByRole('button', { name: 'Send Documents to FHLBank of' })
        this.termsAndConditionsLink = this.page.getByText('terms and conditions', { exact: true })
        this.termsCheckbox1 = this.page.locator('[id="seqid10940"]')
        this.termsCheckbox2 = this.page.locator('[id="seqid10939"]')
        this.termsCheckbox3 = this.page.locator('[id="seqid10938"]')
        this.termscondcheckbox1WHP = this.page.locator('[id="seqid10951"]')
        this.termscondcheckbox2WHP = this.page.locator('[id="seqid10952"]')
        this.termscondcheckbox3WHP = this.page.locator('[id="seqid10953"]')
        this.termscondcheckbox1Rehab = this.page.locator('[id="seqid895"]')
        this.termsSaveButton = this.page.locator('#TermsAndConditions').getByRole('button', { name: 'Save' })
        this.logoutButton = this.page.getByRole('img', { name: 'Logout' })
        this.updateButton = this.page.getByRole('button', { name: 'Update' })
        this.nxtMonth = this.page.getByRole('button', { name: 'Next month' })
        this.closingDate = this.page.locator('[id="closingDate"]').last()
        this.comment = this.page.locator('textarea');
        this.closeApplicationBtn = this.page.getByRole('button', { name: 'Close Application' })
        this.reviewandsubmit = this.page.getByText('Review & Submit Application') //getByRole('link', { name: 'Review & Submit Application' });


        // Status dropdowns
        this.statusDropdowns = [
            this.page.locator('#Status0'),
            this.page.locator('#Status1'),
            this.page.locator('#Status2'),
            this.page.locator('#Status3'),
            this.page.locator('#Status4'),
            this.page.locator('#Status5'),
            this.page.locator('#Status11'),
            this.page.locator('#Status10')
        ]
        this.expectedClosingDatePicker = this.page.getByRole('button', { name: 'Open calendar' }).last()
        this.confirmCashBackFHLBInput = this.page.locator('input[name="confirmcashBack1"]')
        this.internalTab = this.page.getByRole('link', { name: 'Internal' })
        this.internalDocumentAttachRehab = this.page.locator('[id="attach0"]').last()
        this.internalDocumentAttach = this.page.locator('[id="attach1"]').last()
        this.postFundingDocumentsListItem = this.page.locator('[id="navigation_Post Funding Documents"]').first()//getByRole('listitem').filter({ hasText: 'Post Funding Documents' })
        this.applicantTab = this.page.getByRole('tab', { name: 'Applicant' })
       // this.reviewUpdateButton = this.page.getByRole('navigation').getByText('ReviewUpdate')
        this.sendToMemberBankButton = this.page.getByRole('button', { name: 'Send to MemberBank' })
        this.memberBankDropdown = this.page.locator('#postFundingDocumentsToMember').getByRole('combobox')
        this.memberBankSaveButton = this.page.locator('#postFundingDocumentsToMember').getByRole('button', { name: 'Save' })
        this.expectClosingDate = this.page.locator('.input-group.ng-tns-c1205077789-3 > .input-group-prepend > .mat-datepicker-toggle > .mdc-icon-button')
        this.remarksForClose = this.page.getByRole('textbox', { name: 'Rich Text Editor. Editing' })
    }

    // Methods for post funding operations
    public async navigateToPostFunding() {
        await this.postFundingMenu.click()
    }

    public async uploadDocument(attachLocator: Locator, fileName: string) {
        await attachLocator.click()
        console.log(`Uploading document: ${fileName}`)
        //await this.chooseFileButton.click()
        await this.chooseFileButton.setInputFiles(fileName)
        await this.uploadButton.click()
        await this.okButton.click()
    }
   //  Delete Documents
    public async deleteDocument() { //attachLocator: Locator
        await this.deleteFirstDoc.click()
        //await this.deleteButton.click()
        await this.okButton.click()
        await this.okButton.click()
        await this.deleteSecondDoc.click()
        await this.okButton.click()
        await this.okButton.click()
    }


    public async uploadProofOfPayment(fileName: string) {
        await this.uploadDocument(this.proofOfPaymentAttach, fileName)
    }

    public async uploadFinalHUD(fileName: string) {
        await this.uploadDocument(this.finalHUDAttach, fileName)
    }

    public async uploadDisclosureStatement(fileName: string) {
        await this.uploadDocument(this.disclosureStatementAttach, fileName)
    }

    public async uploadAdditionalDocument(fileName: string, attachId: string) {        const attachLocator = this.page.locator(`#${attachId}`)
        await this.uploadDocument(attachLocator, fileName)
}

    public async actualClosingDate() { //date: string
        await expect(this.expectedClosingDatePicker).toBeVisible()
        await this.expectedClosingDatePicker.click()
        await this.expectedClosingDatePicker.scrollIntoViewIfNeeded();
        const today = new Date();
        const futureDate = new Date();
        futureDate.setDate(today.getDate() + 5);
 
        const todayMonth = today.getMonth();
        const futureMonth = futureDate.getMonth();
        const futureYear = futureDate.getFullYear();
        const futureDay = futureDate.getDate();
 
        if (futureMonth > todayMonth || futureYear > today.getFullYear()){
            await this.nxtMonth.click();
        }
        const dayCell = this.page.getByRole('gridcell', {name: futureDay.toString()});
        await dayCell.first().click();
        const pad =(n: number) => n.toString().padStart(2, '0');
        this.lastSelectedDate = `${pad(futureDate.getMonth() + 1)}/${pad(futureDate.getDate())}/${futureDate.getFullYear()}`;
        //await expect(this.closingDate).toHaveValue(this.lastSelectedDate)
        console.log("Last Selected value is :", this.lastSelectedDate)
    }
    // Expected Closing Date
    public async expectedClosingDate () { //date: string
        await expect(this.expectClosingDate).toBeVisible()
        await this.expectClosingDate.scrollIntoViewIfNeeded();
        await this.expectClosingDate.click()
        const today = new Date();
        const futureDate = new Date();
        futureDate.setDate(today.getDate() + 5);
 
        const todayMonth = today.getMonth();
        const futureMonth = futureDate.getMonth();
        const futureYear = futureDate.getFullYear();
        const futureDay = futureDate.getDate();
 
        if (futureMonth > todayMonth || futureYear > today.getFullYear()){
            await this.nxtMonth.click();
        }
        const dayCell = this.page.getByRole('gridcell', {name: futureDay.toString()});
        await dayCell.first().click();
        const pad =(n: number) => n.toString().padStart(2, '0');
        this.lastSelectedDate = `${pad(futureDate.getMonth() + 1)}/${pad(futureDate.getDate())}/${futureDate.getFullYear()}`;
        //await expect(this.closingDate).toHaveValue(this.lastSelectedDate)
        console.log("Last Selected value is :", this.lastSelectedDate)
    }

    public async fillClosingCost(cost: string) {
        await this.closingCostInput.scrollIntoViewIfNeeded()
        await this.closingCostInput.dblclick()
        await this.closingCostInput.fill(cost)
        //await this.saveButton.click()
        //await this.okButton.click()
        
    }

    public async fillConfirmCashBack(amount: string) {
        await this.confirmCashBackInput.dblclick()
        await this.confirmCashBackInput.fill(amount)
       // await this.saveButton.click()
        //await this.okButton.click()
    }

    public async saveForm() {
        await this.saveButton.click()
        await this.okButton.click()
    }

    // public async confirmAction() {
    //     await this.okButton.click()
    // }

    // public async deleteDocument() {
    //     await this.deleteFirstDoc.click()
    //     await this.deleteSecondDoc.click()
    //}
    public async sendDocumentsToFHLBank() {
        await this.sendDocumentsToFHLBankButton.click()
        await this.okButton.click()
    }

    public async acceptTermsAndConditions(product: string) {
        if(product === 'AHP') {
        await this.termsAndConditionsLink.click()
        await this.termsCheckbox1.check()
        await this.termsCheckbox2.check()
        await this.termsCheckbox3.check()
        await this.termsSaveButton.click()
        await this.okButton.click()

        }
        if(product === 'WHP') { // WHP
        await this.termsAndConditionsLink.click()
        await this.termscondcheckbox1WHP.check()
        await this.termscondcheckbox2WHP.check()
        await this.termscondcheckbox3WHP.check()
        await this.termsSaveButton.click()
        await this.okButton.click()
        }
        if(product === 'Rehab') { // WHP
        await this.termsAndConditionsLink.click()
        if(await this.termscondcheckbox1Rehab.isVisible()) {
            await this.termscondcheckbox1Rehab.isChecked();
            await this.termscondcheckbox1Rehab.check()
            await this.termsSaveButton.click()
            await this.okButton.click()
        }
        else {
        await this.termsCheckbox1.check()
        await this.termsCheckbox2.check()
        await this.termsCheckbox3.check()
        await this.termsSaveButton.click()
        await this.okButton.click()
        }
        }
        }

    public async logout() {
        await this.logoutButton.click()
    }
    public async update() {
    await this.updateButton.click()
    }
     
    public async nextTab() {
        await this.reviewandsubmit.hover();
        await expect(this.reviewandsubmit).toBeVisible()
        await this.page.waitForTimeout(3000)
        await this.reviewandsubmit.click()
    }

    // FHLB specific methods
    public async updateDocumentStatus(statusIndex: number, status: string) {
       if (await this.statusDropdowns[statusIndex].isEnabled() && await this.updateButton.isVisible()) {
        await this.statusDropdowns[statusIndex].selectOption(status)
       }
    else 
    {          
        await this.updateButton.click()
        await this.statusDropdowns[statusIndex].selectOption(status)
    }      
    }
    // Duplicate for Save button click issue
    public async fillConfirmCashBackFHLBs(amount: string) {
        await this.confirmCashBackFHLBInput.click()
        await this.confirmCashBackFHLBInput.fill(amount)
        await expect(this.saveButton).toBeVisible()
        await this.saveButton.click()
        await this.saveButton.click()   
        await this.page.getByText('Cash Back to BorrowerConfirm')
        await this.okButton.click()
    }

    public async fillConfirmCashBackFHLB(amount: string) {
        await this.confirmCashBackFHLBInput.click()
        await this.confirmCashBackFHLBInput.fill(amount)
        await expect(this.saveButton).toBeVisible()
        await this.saveButton.click()  
        await this.page.getByText('Cash Back to BorrowerConfirm')
        await this.okButton.click()
    }

    public async acceptFinalTerms() {
        await this.page.getByRole('checkbox').check()
        await this.saveButton.click()
        await this.okButton.click()
    }

    public async uploadInternalDocument(fileName: string) {
        await this.internalTab.click()
        if(product==='AHP' || product=== 'WHP') {
        await this.internalDocumentAttach.click()
        }
        if(product==='Rehab') {
        await this.internalDocumentAttachRehab.click()
        }
        //await this.chooseFileButton.click()
        await this.chooseFileButton.setInputFiles(fileName)
        await this.uploadButton.click()
        await this.okButton.click()
    }

    public async updateInternalDocumentStatus(status: string) {
        if(product==='AHP' || product==='WHP') {
            await this.statusDropdowns[6].selectOption(status)
        } else if(product==='Rehab') {
            await this.statusDropdowns[7].selectOption(status)
        }
        await this.saveButton.click()
        await this.okButton.click()
    }

    public async navigateToPostFundingDocuments() {
        await this.page.waitForTimeout(2000)
       // await this.postFundingDocumentsListItem.scrollIntoViewIfNeeded()
        await this.postFundingDocumentsListItem.focus()
        await this.postFundingDocumentsListItem.click({ force: true });
    }

    public async switchToApplicantTab() {
        await this.applicantTab.click()
    }

    public async comments(texts:string) {
        await this.comment.click()
        await this.comment.fill(texts)
    }

    public async clickReviewUpdate() {
        await this.reviewandsubmit.scrollIntoViewIfNeeded()
        await this.reviewandsubmit.click()
        await this.update()  
    }

    public async closeApp(remarks:string) {
        await this.closeApplicationBtn.click()
        await this.closeBtn.click()
        await this.closeApplicationBtn.click()
        await this.remarksForClose.click()
        // await expect(this.remarksForClose).toBeEditable()
        // await this.page.waitForTimeout(2000)
        await this.remarksForClose.fill(remarks)
        // await this.closeBtn.click()
        // await this.remarksForClose.click()
        // await expect(this.remarksForClose).toBeEditable()
        // await this.page.waitForTimeout(2000)
        // await this.remarksForClose.fill(remarks)
        await this.remarkSave.click()
        await this.okButton.click()
    }

    public async sendToMemberBank(memberOption: string) {
        if(product==='Rehab') {
        await this.updateButton.click()
        }
        await this.sendToMemberBankButton.click()
        await this.memberBankDropdown.selectOption(memberOption)
        await this.memberBankSaveButton.click()
        await this.okButton.click()
    }
}