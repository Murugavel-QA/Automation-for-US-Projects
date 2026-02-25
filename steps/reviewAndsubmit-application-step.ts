import { createBdd } from "playwright-bdd";
import { ReviewAndSubmitApplication } from "@pages/purchase_flow/reviewAndsubmit-application-page";
import { ExcelDataReader } from "@data-utils/excel-data-reader"
import { IntakeDocuments } from "@pages/purchase_flow/intake-documents-page"
import { product } from "@steps/homepage-step"

const { Given, When, Then } = createBdd()

let subreviewandsubmitapplication: ReviewAndSubmitApplication
let appreviewandsubmitapplication: ReviewAndSubmitApplication
let reviewandfinalizeinfo: ReviewAndSubmitApplication
let IntDocSt;

// Load Excel data for review and finalize
const reviewExcelPath = 'test-data-excel/review-and-finalize-data.xlsx';
ExcelDataReader.loadExcelFile(reviewExcelPath);

const taskUpdateData1 = ExcelDataReader.getDataByKey('TaskInformation', 'dataKey', 'taskUpdateData1');
const taskUpdateData2 = ExcelDataReader.getDataByKey('TaskInformation', 'dataKey', 'taskUpdateData2');
const taskUpdateData3 = ExcelDataReader.getDataByKey('TaskInformation', 'dataKey', 'taskUpdateData3');
const taskUpdateData4 = ExcelDataReader.getDataByKey('TaskInformation', 'dataKey', 'taskUpdateData4');
const taskUpdateData5 = ExcelDataReader.getDataByKey('TaskInformation', 'dataKey', 'taskUpdateData5');
const approveRemarks = ExcelDataReader.getDataByKey('TaskInformation', 'dataKey', 'approveRemarks');

// Load Excel data for intake documents (for document status)
const intakeExcelPath = 'test-data-excel/intake-documents-data.xlsx';
ExcelDataReader.loadExcelFile(intakeExcelPath);
const DocumentStatus = ExcelDataReader.getDataByKey('DocumentStatus', 'dataKey', 'DocumentStatus');

// Combine data for compatibility
const docstatus = { DocumentStatus };


When("Review And Submit Application to Approver", async ({ page }) => {
    subreviewandsubmitapplication = new ReviewAndSubmitApplication(page)
    if(product === 'AHP') {
        await subreviewandsubmitapplication.submitApplication(true,'AHP')
    }
    if(product === 'WHP') { //WHP
        await subreviewandsubmitapplication.submitApplication(true,'WHP')
    }
    if(product === 'Rehab') { //WHP
        await subreviewandsubmitapplication.submitApplication(true,'AHP')
    }
    await subreviewandsubmitapplication.logOut()  // Submitter Logout 
})

Then("Submit to FHLB", async ({ page }) => {
    appreviewandsubmitapplication = new ReviewAndSubmitApplication(page)
    if(product === 'AHP') {
    await appreviewandsubmitapplication.submitApplication(false,'AHP')
    }
    if(product === 'WHP') { // WHP
        await appreviewandsubmitapplication.submitApplication(false,'WHP')
    }
    if(product === 'Rehab') { // WHP
        await appreviewandsubmitapplication.submitApplication(false,'AHP')
    }
    await appreviewandsubmitapplication.logOut()  // Approver Logout
})

When("Application Apporved", async ({page}) => {
    reviewandfinalizeinfo = new ReviewAndSubmitApplication(page) 
    await reviewandfinalizeinfo.taskUpdate({ task1: taskUpdateData1,
    task2: taskUpdateData2,
    task3: taskUpdateData3,
    task4: taskUpdateData4,
    task5: taskUpdateData5 
})
    await reviewandfinalizeinfo.applicationApp(approveRemarks)
})


