import { Locator, Page } from "playwright/test";
import { expect } from "playwright/test";
import { taskUpdateData1, taskUpdateData2, taskUpdateData3, taskUpdateData4, taskUpdateData5, approveremark } from "types/review-and-finalize-data"

export class ReviewAndSubmitApplication {
    page: Page
    reviewandsubmit: Locator
    termsandcondition: Locator
    termscondcheckbox1: Locator
    termscondcheckbox2: Locator
    termscondcheckbox3: Locator
    termscondsavebutton: Locator
    termscondokbutton: Locator
    comments: Locator
    commentsForFHLBI: Locator
    sendtoapprovar: Locator
    submittofhlb: Locator
    okbutton: Locator
    logout: Locator
    updateBtn: Locator
    taskOne: Locator
    taskTwo: Locator
    taskThree: Locator
    taskFour: Locator
    taskFive: Locator
    taskClose: Locator
    commentsOne: Locator
    commentsTwo: Locator
    commentsThree: Locator
    commentsFour: Locator
    statusOne: Locator
    statusTwo: Locator
    statusThree: Locator
    statusFour: Locator
    save: Locator
    approveButton: Locator
    approveRemarks: Locator
    termscondcheckbox1WHP: Locator
    termscondcheckbox2WHP: Locator
    termscondcheckbox3WHP: Locator
    termscondcheckbox1Rehab: Locator

    constructor(page: Page) {
        this.page = page
        this.reviewandsubmit = this.page.getByRole('listitem').filter({ hasText: 'Review & Submit Application' })//locator('[id="navigation_Review  & Submit Application"]')
        this.termsandcondition = this.page.locator('[id="termsAndConditions"]')//getByText('terms and conditions', { exact: true })
        this.termscondcheckbox1 = this.page.locator('[id="seqid10940"]')
        this.termscondcheckbox1WHP = this.page.locator('[id="seqid10951"]')
        this.termscondcheckbox2 = this.page.locator('[id="seqid10939"]')
        this.termscondcheckbox2WHP = this.page.locator('[id="seqid10952"]')
        this.termscondcheckbox3 = this.page.locator('[id="seqid10938"]')
        this.termscondcheckbox3WHP = this.page.locator('[id="seqid10953"]')
        this.termscondsavebutton = this.page.getByRole('button', { name: 'Save' })
        this.termscondokbutton = this.page.getByRole('button', { name: 'OK' })
        this.comments = this.page.locator('form textarea')
        this.commentsForFHLBI = this.page.locator('div').filter({ hasText: /^CommentsSubmit Application to FHLBank of Atlanta$/ }).getByRole('textbox')
        this.sendtoapprovar = this.page.getByRole('button', { name: 'Send Application to Approver' })
        this.submittofhlb = this.page.getByRole('button', { name: 'Submit Application to FHLBank of Atlanta' })
        this.okbutton = this.page.getByRole('button', { name: 'OK' })
        this.logout = this.page.getByRole('img', { name: 'Logout' })
        this.updateBtn = this.page.getByRole('button', { name: 'Update' })
        this.taskOne = this.page.getByRole('table').locator('tbody').getByText('Task').first()
        this.taskTwo = this.page.getByRole('table').locator('tbody').getByText('Task').nth(1)
        this.taskThree = this.page.getByRole('table').locator('tbody').getByText('Task').nth(2)
        this.taskFour = this.page.getByRole('table').locator('tbody').getByText('Task').nth(3)
        this.taskFive = this.page.getByRole('table').locator('tbody').getByText('Task').nth(4)
        this.taskClose = this.page.locator('#workflowtask').getByRole('button', { name: 'Close' })
        this.commentsOne = this.page.locator('#Comments0')
        this.commentsTwo = this.page.locator('#Comments1')
        this.commentsThree = this.page.locator('#Comments2')
        this.commentsFour = this.page.locator('#Comments3')
        this.statusOne = this.page.locator('#status0')
        this.statusTwo = this.page.locator('#status1') //selectOption('CO')
        this.statusThree = this.page.locator('#status2')
        this.statusFour = this.page.locator('#status3')
        this.save = this.page.getByRole('button', { name: 'Save' })
        this.approveButton = this.page.getByRole('button', { name: 'Approve Application' })
        this.approveRemarks = this.page.getByRole('textbox', { name: 'Rich Text Editor. Editing' })
        this.termscondcheckbox1Rehab = this.page.locator('[id="seqid895"]')
        //
    }
    // Submit Application to Approver
    public async submitApplication(SubmitAppover: boolean, product: string) {
        await this.reviewandsubmit.click()

        if(product === "AHP") {
        if (SubmitAppover) {
           // await this.comments.fill("send for approval")
            await this.sendtoapprovar.click()
            await expect(this.okbutton).toBeVisible()
            await this.okbutton.click()
            await expect(this.termsandcondition).toBeVisible()
            await this.termsandcondition.waitFor({ state: "visible" })    
            await this.termsandcondition.click()
            await this.termscondcheckbox1.check()
            await this.termscondcheckbox2.check()
            await this.termscondcheckbox3.check()
            await this.termscondsavebutton.click()
            await this.termscondokbutton.click()
            await this.comments.fill("send for approval")
            await this.sendtoapprovar.click()
            await this.okbutton.click()

        }
        else {
            await expect(this.termsandcondition).toBeVisible()
            await this.termsandcondition.waitFor({ state: "visible" })    
            await this.termsandcondition.click()
            await this.termscondcheckbox1.check()
            await this.termscondcheckbox2.check()
            await this.termscondcheckbox3.check()
            await this.termscondsavebutton.click()
            await this.termscondokbutton.click()
            await this.commentsForFHLBI.fill("send for FHLBI")
            await this.submittofhlb.click()
            await this.okbutton.click()
        }
        // await this.okbutton.click()
    }

    
    if (product == "WHP") {
        // Add WHP specific logic here
        if (SubmitAppover) {
           // await this.comments.fill("send for approval")
            await this.sendtoapprovar.click()
            await expect(this.okbutton).toBeVisible()
            await this.okbutton.click()
            await expect(this.termsandcondition).toBeVisible()
            await this.termsandcondition.waitFor({ state: "visible" })    
            await this.termsandcondition.click()
            await this.termscondcheckbox1WHP.check()
            await this.termscondcheckbox2WHP.check()
            await this.termscondcheckbox3WHP.check()
            await this.termscondsavebutton.click()
            await this.termscondokbutton.click()
            await this.comments.fill("send for approval")
            await this.sendtoapprovar.click()
            await this.okbutton.click()
        }
        else {
            await expect(this.termsandcondition).toBeVisible()
            await this.termsandcondition.waitFor({ state: "visible" })    
            await this.termsandcondition.click()
            await this.termscondcheckbox1WHP.check()
            await this.termscondcheckbox2WHP.check()
            await this.termscondcheckbox3WHP.check()
            await this.termscondsavebutton.click()
            await this.termscondokbutton.click()
            await this.commentsForFHLBI.fill("send for FHLBI")
            await this.submittofhlb.click()
            await this.okbutton.click()

        }
        // await this.okbutton.click()
    }
    if(product === "Rehab") {
        if (SubmitAppover) {
           // await this.comments.fill("send for approval")
            await this.sendtoapprovar.click()
            await expect(this.okbutton).toBeVisible()
            await this.okbutton.click()
            await expect(this.termsandcondition).toBeVisible()
            await this.termsandcondition.waitFor({ state: "visible" })    
            await this.termsandcondition.click()
            await this.termscondcheckbox1Rehab.check()
            await this.termscondsavebutton.click()
            await this.termscondokbutton.click()
            await this.comments.fill("send for approval")
            await this.sendtoapprovar.click()
            await this.okbutton.click()
        }
        else {
            await expect(this.termsandcondition).toBeVisible()
            await this.termsandcondition.waitFor({ state: "visible" })    
            await this.termsandcondition.click()
            await this.termscondcheckbox1Rehab.check()
            await this.termscondsavebutton.click()
            await this.termscondokbutton.click()
            await this.commentsForFHLBI.fill("send for FHLBI")
            await this.submittofhlb.click()
            await this.okbutton.click()

        }
        // await this.okbutton.click()
    }

    }

    public async taskUpdate(data:
        { task1: taskUpdateData1, task2: taskUpdateData2, task3: taskUpdateData3, task4: taskUpdateData4, task5: taskUpdateData5 }) {
        await this.reviewandsubmit.click()
        await this.updateBtn.click()
        //Task 1
        await this.taskOne.click()
        await this.commentsOne.fill(data.task1.commentsOne)
        await this.commentsTwo.fill(data.task1.commentsTwo)
        await this.commentsThree.fill(data.task1.commentsThree)
        await this.commentsFour.fill(data.task1.commentsFour)
        await this.statusOne.selectOption(data.task1.statusOne)
        await this.statusTwo.selectOption(data.task1.statusTwo)
        await this.statusThree.selectOption(data.task1.statusThree)
        await this.statusFour.selectOption(data.task1.statusFour)
        await this.save.click()
        await this.okbutton.click()
        //await this.taskClose.click()
        //Task 2
        await this.taskTwo.click()
        await this.commentsOne.fill(data.task2.commentsOne)
        await this.commentsTwo.fill(data.task2.commentsTwo)
        await this.commentsThree.fill(data.task2.commentsThree)
        await this.commentsFour.fill(data.task2.commentsFour)
        await this.statusOne.selectOption(data.task2.statusOne)
        await this.statusTwo.selectOption(data.task2.statusTwo)
        await this.statusThree.selectOption(data.task2.statusThree)
        await this.statusFour.selectOption(data.task2.statusFour)
        await this.save.click()
        await this.okbutton.click()
        //Task 3
        await this.taskThree.click()
        await this.commentsOne.fill(data.task3.commentsOne)
        await this.commentsTwo.fill(data.task3.commentsTwo)
        await this.statusOne.selectOption(data.task3.statusOne)
        await this.statusTwo.selectOption(data.task3.statusTwo)
        await this.save.click()
        await this.okbutton.click()
        //Task 4
        await this.taskFour.click()
        await this.commentsOne.fill(data.task4.commentsOne)
        await this.commentsTwo.fill(data.task4.commentsTwo)
        await this.statusOne.selectOption(data.task4.statusOne)
        await this.statusTwo.selectOption(data.task4.statusTwo)
        await this.save.click()
        await this.okbutton.click()
        //Task 5
        await this.taskFive.click()
        await this.commentsOne.fill(data.task5.commentsOne)
        await this.commentsTwo.fill(data.task5.commentsTwo)
        await this.statusOne.selectOption(data.task5.statusOne)
        await this.statusTwo.selectOption(data.task5.statusTwo)
        await this.save.click()
        await this.okbutton.click()
    }

    //    // Document Alert Check 
    //     public async docStatusHandle(){
    //     await expect(this.approveButton).toBeVisible()
    //     await this.approveButton.click()
    //     await this.okbutton.click()
    // }

    // Application Approve 
    public async applicationApp(data: approveremark) {
        // if(update) {
        await expect(this.approveButton).toBeVisible()
        await this.approveButton.click()
        await this.okbutton.click()
        await this.approveRemarks.fill(data.approveRemarks)
        await this.save.click()
        await this.okbutton.click()

        // }
        // else {
        // await this.approveButton.click()
        // await this.okbutton.click()
        //}
    }
    //Logout
    public async logOut() {
        await this.logout.click()
    }
}