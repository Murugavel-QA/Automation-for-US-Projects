import { createBdd } from "playwright-bdd";
import { ConditionalCommitments } from "@pages/purchase_flow/conditional-commitment-page";
import { Approver } from "@pages/purchase_flow/approver-page";
import { ExcelDataReader } from "@data-utils/excel-data-reader";
import { PostFunding } from "@pages/purchase_flow/post-funding-page";
import * as fs from 'fs';
import { product } from "@steps/homepage-step"
 
const { Given, When, Then } = createBdd();
 let postFundingPage: PostFunding;
 
let conditionalCommitments: ConditionalCommitments;
let approver: Approver;
 
// Load Excel data for Conditional Commitments
const excelPath = 'test-data-excel/conditional-commitments-data.xlsx';
ExcelDataReader.loadExcelFile(excelPath);
 
const CCSponsorData = ExcelDataReader.getDataByKey('CCSponsorData', 'dataKey', 'CCSponsorData');
const CCFhlbData =  ExcelDataReader.getDataByKey('CCFhlbData', 'dataKey', 'CCFhlbData');
 
When("Sponsor uploads document and sends to approver", async ({ page }) => {
    conditionalCommitments = new ConditionalCommitments(page);
    approver = new Approver(page);
    postFundingPage = new PostFunding(page);

    const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();
    console.log(`Sponsor using Application Number: ${appNumber}`);
   
    await conditionalCommitments.navigateToConditionalCommitments();
    await approver.pickConditionalCommitmentApplication(appNumber);
    await approver.handleDuplicatePopup();

    if(product === 'Rehab') {
    await conditionalCommitments.uploadConditionalCommitmentDocument(CCSponsorData, true);
    }
    if(product === 'AHP' || product === 'WHP') {
    await conditionalCommitments.uploadConditionalCommitmentDocument(CCSponsorData, false);
    } 

    await postFundingPage.actualClosingDate();
    if(product === 'AHP'){
    await conditionalCommitments.acceptTermsAndConditions('AHP');
    }
    if(product === 'WHP') {
        await conditionalCommitments.acceptTermsAndConditions('WHP');
    }
    if(product === 'Rehab') {
        await conditionalCommitments.acceptTermsAndConditions('AHP');
    }
    await conditionalCommitments.addCommentsAndSave(CCSponsorData.comments);
    await conditionalCommitments.sendToApprover();
});
 
When("Approver reviews and sends to FHLBank", async ({ page }) => {
    conditionalCommitments = new ConditionalCommitments(page);
    approver = new Approver(page);
   
    const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();
    console.log(`Approver using Application Number: ${appNumber}`);
   
    await conditionalCommitments.navigateToConditionalCommitments();
    await approver.pickConditionalCommitmentApplication(appNumber);
    if(product === 'AHP'){
    await conditionalCommitments.acceptTermsAndConditions('AHP');
    }
    if(product === 'WHP') { // WHP
         await conditionalCommitments.acceptTermsAndConditions('WHP');
    }
    if(product === 'Rehab') { // Rehab
         await conditionalCommitments.acceptTermsAndConditions('AHP');
    }
    await conditionalCommitments.sendToFhlb();
});
 
When("FHLB processes document status and workflow", async ({ page }) => {
    conditionalCommitments = new ConditionalCommitments(page);
    approver = new Approver(page);
   
    const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();
    console.log(`FHLB using Application Number: ${appNumber}`);
    console.log('CCFhlbData:', JSON.stringify(CCFhlbData, null, 2));
    await conditionalCommitments.navigateToConditionalCommitments();
    await approver.pickConditionalCommitmentApplication(appNumber);
    await conditionalCommitments.updateDocumentStatuses(CCFhlbData);
    await conditionalCommitments.uploadInternalDocument(CCFhlbData);
    await conditionalCommitments.updateInternalDocumentStatus(CCFhlbData);
    await conditionalCommitments.navigateToReviewAndSubmit();
    await conditionalCommitments.workflowApproval(CCFhlbData);
    //await conditionalCommitments.workflowApproval(CCFhlbData.workflowComments, CCFhlbData.recipient);
});
 
 
When("Final approver completes disbursement", async ({ page }) => {
    conditionalCommitments = new ConditionalCommitments(page);
    approver = new Approver(page);
   
    const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();
    console.log(`Final Approver using Application Number: ${appNumber}`);
   
    await conditionalCommitments.navigateToAssignedToMe();
    //await conditionalCommitments.navigateToWorkInProgress();
    await approver.pickConditionalCommitmentApplication(appNumber);
    await conditionalCommitments.navigateToReviewAndSubmit();
    await conditionalCommitments.approveDisbursement(CCFhlbData);
});
