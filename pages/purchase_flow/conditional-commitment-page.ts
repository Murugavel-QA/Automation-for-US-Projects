import { Locator, Page, expect } from "@playwright/test";
import { ConditionalCommitmentDocs } from "types/conditional-commitment-data";
import { CCFhlbData } from 'types/conditional-commitment-data';
import { product } from '@steps/homepage-step'


export class ConditionalCommitments {
    page: Page
 
    conditionalCommitments: Locator
    assignedToMe: Locator
    internalTab: Locator
    externalTab: Locator
    censusTractRow: Locator
    documentOne: Locator
    documentTwo: Locator
    documentThree: Locator
    documentFour: Locator
    documentFive: Locator
    attach0: Locator
    chooseFile: Locator
    uploadButton: Locator
    attach10: Locator
    updateButton: Locator
    status0: Locator
    status1: Locator
    status2: Locator
    status3: Locator
    status4: Locator
    status10: Locator
    comments: Locator
    saveButton: Locator
    okButton: Locator
    calendarButton: Locator
    dateButton: Locator
    termsAndConditions: Locator
    termsCheckbox1: Locator
    termsCheckbox2: Locator
    termsCheckbox3: Locator
    termscondcheckbox1WHP: Locator
    termscondcheckbox2WHP: Locator
    termscondcheckbox3WHP: Locator
    termsSaveButton: Locator
    textarea: Locator
    sendToApproverButton: Locator
    sendToFhlbButton: Locator
    approveDisbursementButton: Locator
    reviewAndSubmit: Locator
    workflowUpdateButton: Locator
    taskRadio: Locator
    recipientSelect: Locator
    sendButton: Locator
    workflowComments: Locator
    workflowSaveButton: Locator
    workInProgress: Locator
    termscondcheckbox1Rehab: Locator
 
   
 
    constructor(page: Page) {
        this.page = page
        this.conditionalCommitments = this.page.getByText('Conditional Commitments')
        this.workInProgress = this.page.getByText('My Work in Progress')
        this.assignedToMe = this.page.getByText('Assigned to Me')
        this.internalTab = this.page.getByRole('link', { name: 'Internal' })
        this.externalTab = this.page.getByRole('link', { name: 'External' })
        this.censusTractRow = this.page.getByRole('row', { name: 'Census Tract Verification' })
        this.documentOne = this.page.locator('[id="attach0"]').first() //getByRole('row', { name: 'Census Tract Verification' }).
        this.documentTwo = this.page.locator('[id="attach1"]').first()
        this.documentThree = this.page.locator('[id="attach2"]').first()
        this.documentFour = this.page.locator('[id="attach3"]').first()
        this.documentFive = this.page.locator('[id="attach4"]').first()

        this.attach0 = this.page.locator('[id="internal"]').locator('[id="attach0"]')
        this.chooseFile = this.page.getByRole('button', { name: 'Choose File' })
        this.uploadButton = this.page.getByRole('button', { name: 'Upload' })
        this.attach10 = this.censusTractRow.locator('#attach10')
        this.updateButton = this.page.getByRole('button', { name: 'Update' })
        this.status0 = this.page.locator('#Status0')
        this.status1 = this.page.locator('#Status1')
        this.status2 = this.page.locator('#Status2')
        this.status3 = this.page.locator('#Status3')
        this.status4 = this.page.locator('#Status4')
        this.status10 = this.page.locator('#Status10')
        this.comments = this.page.locator('textarea')
        this.saveButton = this.page.getByRole('button', { name: 'Save', exact: true })
        this.okButton = this.page.getByRole('button', { name: 'OK' })
        this.calendarButton = this.page.getByRole('button', { name: 'Open calendar' })
        this.dateButton = this.page.getByRole('button', { name: '/30/2025' })
        this.termsAndConditions = this.page.getByText('terms and conditions', { exact: true })
        this.termsCheckbox1 = this.page.locator('[id="seqid10940"]')
        this.termsCheckbox2 = this.page.locator('[id="seqid10939"]')
        this.termsCheckbox3 = this.page.locator('[id="seqid10938"]')
        this.termscondcheckbox1WHP = this.page.locator('[id="seqid10951"]')
        this.termscondcheckbox2WHP = this.page.locator('[id="seqid10952"]')
        this.termscondcheckbox3WHP = this.page.locator('[id="seqid10953"]')
        this.termsSaveButton = this.page.locator('#TermsAndConditions').getByRole('button', { name: 'Save' })
        this.textarea = this.page.locator('textarea')
        this.sendToApproverButton = this.page.getByRole('button', { name: 'Send Documents to Approver' })
        this.sendToFhlbButton = this.page.getByRole('button', { name: 'Send Documents to FHLBank of' })
        this.approveDisbursementButton = this.page.getByRole('button', { name: 'Approve Disbursement' })
        this.reviewAndSubmit = this.page.locator('[id="navigation_Review  & Submit Application"]')
        this.workflowUpdateButton = this.page.getByRole('button', { name: 'Update' })
        this.taskRadio = this.page.locator('[id=" seqid1"]');
        this.recipientSelect = this.page.locator('sai-data-select').filter({ hasText: 'SelectAll Eligibles Hoggatt' }).locator('#Recipient')
        this.sendButton = this.page.getByRole('button', { name: 'Send' })
        this.workflowComments = this.page.getByRole('textbox', { name: 'Rich Text Editor. Editing' })
        this.workflowSaveButton = this.page.locator('#workflowCommends').getByRole('button', { name: 'Save' })
        this.termscondcheckbox1Rehab = this.page.locator('[id="seqid895"]')
    }
 
    public async navigateToConditionalCommitments() {
        await this.conditionalCommitments.click()
    }
    public async navigateToWorkInProgress() {
        await this.workInProgress.click()
    }
 
    public async navigateToAssignedToMe() {
        await this.assignedToMe.click()
    }
 
    public async navigateToReviewAndSubmit() {
        await this.reviewAndSubmit.click()
 
    }
 
    public async uploadConditionalCommitmentDocument(data: ConditionalCommitmentDocs,documentFive: Boolean) {
        await this.documentOne.click()
        await expect(this.chooseFile).toBeVisible()
        //await this.page.waitForTimeout(300)
        await this.chooseFile.setInputFiles(data.attachFile1)
        await this.uploadButton.click()
        await this.page.getByRole('button', { name: 'OK' }).click()
 
        await this.documentTwo.click()
        await expect(this.chooseFile).toBeVisible()
        await this.page.waitForTimeout(300)
        await this.chooseFile.setInputFiles(data.attachFile2)
        await this.uploadButton.click()
        await this.page.getByRole('button', { name: 'OK' }).click()
 
        await this.documentThree.click()
        await expect(this.chooseFile).toBeVisible()
        await this.page.waitForTimeout(300)
        await this.chooseFile.setInputFiles(data.attachFile3)
        await this.uploadButton.click()
        await this.page.getByRole('button', { name: 'OK' }).click()
 
        await this.documentFour.click()
        await expect(this.chooseFile).toBeVisible()
        await this.page.waitForTimeout(300)
        await this.chooseFile.setInputFiles(data.attachFile4)
        await this.uploadButton.click()
        await this.page.getByRole('button', { name: 'OK' }).click()
    
    //public async rehabFifthDoc(data: ConditionalCommitmentDocs) 
    if(documentFive) {
        await this.documentFive.click()
        await expect(this.chooseFile).toBeVisible()
        await this.page.waitForTimeout(300)
        await this.chooseFile.setInputFiles(data.attachFile4)
        await this.uploadButton.click()
        await this.page.getByRole('button', { name: 'OK' }).click()
    }
}

    public async uploadInternalDocument(data: CCFhlbData) {
        await this.internalTab.click()
        await this.attach0.click();
        await expect(this.chooseFile).toBeVisible()
        await this.page.waitForTimeout(300)
        // Use setInputFiles directly on the file input element
       // const fileInput = this.page.locator('input[type="file"]').first()
        await this.chooseFile.setInputFiles(data.attachInternalDocument)
        await this.uploadButton.click()
        await this.page.getByRole('button', { name: 'OK' }).click()
    }
 
    // public async updateDocumentStatuses(data: CCFhlbData) {
    //     await this.updateButton.waitFor({ state: 'visible' });
    //     await this.updateButton.click();
    //     await expect(this.status0).toBeEnabled()
    //     await this.status0.selectOption(data.updateDocumentStatuses)
    //     await expect(this.status1).toBeEnabled()
    //     await this.status1.selectOption(data.updateDocumentStatuses)
    //     await expect(this.status2).toBeEnabled()
    //     await this.status2.selectOption(data.updateDocumentStatuses)
    //     await expect(this.status3).toBeEnabled()
    //     await this.status3.selectOption(data.updateDocumentStatuses)
    //     await this.comments.fill(data.workflowComments)
    //     await this.saveButton.click()
    //     await this.okButton.click()
    public async updateDocumentStatuses(data: CCFhlbData) {
        if (!data?.updateDocumentStatuses) {
            throw new Error('updateDocumentStatuses value missing in test data');
        }
 
        await this.updateButton.click();
        let statuses;
        if(product==='Rehab') {
            statuses = [this.status0, this.status1, this.status2, this.status3, this.status4];
        } else if(product==='AHP' || product==='WHP') {
            statuses = [this.status0, this.status1, this.status2, this.status3];
        } else {
            throw new Error(`Unsupported product type: ${product}`);
        }
        
        for (const status of statuses) {
            await expect(status).toBeEnabled();
            await status.selectOption(data.updateDocumentStatuses);
        }
        
        await this.comments.fill(data.workflowComments);
        await this.saveButton.click();
        await this.okButton.click();
        
    }
 
    public async updateInternalDocumentStatus(data: CCFhlbData) {
        await this.status10.selectOption(data.internalDocumentStatus);
        await this.saveButton.click()
        await this.page.getByRole('button', { name: 'OK' }).click()
    }
 
    public async acceptTermsAndConditions(product:string) {
        if(product=="AHP"){
        try {
            await this.termsAndConditions.click();
            await this.termsCheckbox1.check();
            await this.termsCheckbox2.check();
            await this.termsCheckbox3.check();
            await this.termsSaveButton.click();
            await this.page.getByRole('button', { name: 'OK' }).click();
        } catch (error) {
            if (error instanceof Error) {
                console.error('Error accepting terms and conditions:', error.message);
            } else {
                console.error('An unknown error occurred:', error);
            }
            throw error;
        }
    }
    if(product=="WHP") { 
        try {
            await this.termsAndConditions.click();
            await this.termscondcheckbox1WHP.check();
            await this.termscondcheckbox2WHP.check();
            await this.termscondcheckbox3WHP.check();
            await this.termsSaveButton.click();
            await this.page.getByRole('button', { name: 'OK' }).click();
        } catch (error) {
            if (error instanceof Error) {
                console.error('Error accepting terms and conditions:', error.message);
            } else {
                console.error('An unknown error occurred:', error);
            }
            throw error;
        }
    }
      if(product=="Rehab"){
        try {
            await this.termsAndConditions.click();
            await this.termscondcheckbox1Rehab.check();
            await this.termsSaveButton.click();
            await this.page.getByRole('button', { name: 'OK' }).click();
        } catch (error) {
            if (error instanceof Error) {
                console.error('Error accepting terms and conditions:', error.message);
            } else {
                console.error('An unknown error occurred:', error);
            }
            throw error;
        }
    }
    }
 
    //     public async selectExpirationDate() {
    //         await this.calendarButton.click()
    //         await this.dateButton.click()
    //     }
 
        public async addCommentsAndSave(comment: string) {
            await this.textarea.click()
            await this.textarea.fill(comment)
            await this.saveButton.click()
            await this.page.getByRole('button', { name: 'OK' }).click()
        }
 
        public async sendToApprover() {
            await this.sendToApproverButton.click()
            await this.page.getByRole('button', { name: 'OK' }).click()
        }
 
        public async sendToFhlb() {
            await this.sendToFhlbButton.click()
            await this.page.getByRole('button', { name: 'OK' }).click()
        }
 
        public async workflowApproval(data: CCFhlbData) {
            await this.workflowUpdateButton.click()
            await this.taskRadio.check()
            await this.recipientSelect.selectOption(data.recipient!)
            await this.sendButton.click()
            await this.page.getByRole('button', { name: 'Ok' }).click()
            await this.workflowComments.click()
            await this.workflowSaveButton.click()
            await this.page.getByRole('button', { name: 'OK' }).click()
        }
 
        public async approveDisbursement(data: CCFhlbData) {
            await this.workflowUpdateButton.click()
            await this.approveDisbursementButton.click()
            await this.workflowComments.click()
            await this.workflowComments.fill(data.workflowComments)
            await this.workflowSaveButton.click()
            await this.page.getByRole('button', { name: 'OK' }).click()
        }
    }