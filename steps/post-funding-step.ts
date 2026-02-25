import { createBdd } from "playwright-bdd"

import { PostFunding } from "../pages/purchase_flow/post-funding-page";

import { LoginPage } from "../pages/login_homepage/login-page";

import { Approver } from "../pages/purchase_flow/approver-page";

import { ExcelDataReader } from "../data-utils/excel-data-reader";

import fs from 'fs';

import { product } from "../steps/homepage-step";

import { intakdocument, IntakeDoc1 } from "../steps/intake-documents-step";

import { IntakeDocuments } from "../pages/purchase_flow/intake-documents-page";



const { Given, Then, When } = createBdd();



let postFundingPage: PostFunding;

let loginPage: LoginPage;

let approver: Approver;



// Load Excel data

const excelPath = 'test-data-excel/post-funding-data.xlsx';

ExcelDataReader.loadExcelFile(excelPath);



const sponsorData = ExcelDataReader.getDataByKey('PostFundingData', 'dataKey', 'SponsorData');

const fhlbData = ExcelDataReader.getDataByKey('PostFundingData', 'dataKey', 'FHLBData');

Given("Navigate to Post Funding", async ({ page }) => {

  postFundingPage = new PostFunding(page);

  approver = new Approver(page);

  const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();

  console.log(`Sponsor using Application Number: ${appNumber}`);

  

  await postFundingPage.navigateToPostFunding();

  await approver.pickPostFundingApplicationNumber(appNumber);

});



When("Sponsor completes Post Funding document upload", async ({ page }) => {

  // Upload all required documents

  if(product === 'AHP' || product === 'WHP') {

  await postFundingPage.uploadProofOfPayment(sponsorData.proofOfPaymentFile);
  await postFundingPage.uploadFinalHUD(sponsorData.finalHUDFile);
  await postFundingPage.uploadDisclosureStatement(sponsorData.disclosureStatementFile);
  await postFundingPage.uploadAdditionalDocument(sponsorData.additionalDoc1File, 'attach3');
  await postFundingPage.uploadAdditionalDocument(sponsorData.additionalDoc2File, 'attach4');
  }
  if(product === 'Rehab') {
    const intakeDocument = new IntakeDocuments(page);
    await intakeDocument.intakeDoc(IntakeDoc1.IntakeDocuments1, true , true, true, false, false, false)
  }
  await postFundingPage.deleteDocument()
  await postFundingPage.uploadProofOfPayment(sponsorData.proofOfPaymentFile);
  await postFundingPage.uploadFinalHUD(sponsorData.finalHUDFile);


//When("Sponsor fills Post Funding form details", async ({ page }) => {

  // Fill form details

  await postFundingPage.actualClosingDate(); //sponsorData.closingDate
  await postFundingPage.expectedClosingDate();
  await postFundingPage.fillClosingCost(sponsorData.closingCost);
  if(product !== 'Rehab') {
  await postFundingPage.fillConfirmCashBack(sponsorData.confirmCashBack);
  }

//});



//When("Sponsor submits Post Funding to FHLBank", async ({ page }) => {

  await postFundingPage.saveForm();
  await postFundingPage.comments(sponsorData.comment);
  await postFundingPage.saveForm();
  //await postFundingPage.confirmAction
  await postFundingPage.sendDocumentsToFHLBank();
  if(product === 'AHP') {
  await postFundingPage.acceptTermsAndConditions('AHP');
  }
  if(product === 'WHP') {
  await postFundingPage.acceptTermsAndConditions('WHP');
  }
  if(product === 'Rehab') {
  await postFundingPage.acceptTermsAndConditions('Rehab');
  }
  await postFundingPage.sendDocumentsToFHLBank();
  await postFundingPage.logout();
//});
});



// Login as FHLBTLL 

When("FHLB processes Post Funding documents", async ({ page }) => {

  const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();
  console.log(`FHLB using Application Number: ${appNumber}`);
  //delete if not needed

  const approver = new Approver(page);
  postFundingPage = new PostFunding(page);

  await postFundingPage.navigateToPostFunding();

  await approver.pickPostFundingApplicationNumber(appNumber);

  // Update document statuses
  await postFundingPage.update()
  if(product==='AHP'|| product === 'WHP') {
  await postFundingPage.updateDocumentStatus(0, fhlbData.docStatus1);

  await postFundingPage.updateDocumentStatus(1, fhlbData.docStatus2);

  await postFundingPage.updateDocumentStatus(2, fhlbData.docStatus3);

  await postFundingPage.updateDocumentStatus(4, fhlbData.docStatus4);
  }

  if(product==='Rehab') {
  await postFundingPage.updateDocumentStatus(0, fhlbData.docStatus1);

  await postFundingPage.updateDocumentStatus(1, fhlbData.docStatus2);

  await postFundingPage.updateDocumentStatus(2, fhlbData.docStatus3);
  }
  
  // Fill confirm cash back
  if(product==='AHP' || product === 'WHP') {
  await postFundingPage.fillConfirmCashBackFHLBs(fhlbData.confirmCashBackFHLB);

  await postFundingPage.acceptFinalTerms();
  }
  if(product==='Rehab') {
  await postFundingPage.actualClosingDate(); //sponsorData.closingDate
  await postFundingPage.expectedClosingDate();
  await postFundingPage.fillClosingCost(sponsorData.closingCost);
    await postFundingPage.saveForm(); // dbt
  
}

});



When("FHLB uploads internal document", async ({ page }) => {

  await postFundingPage.uploadInternalDocument(fhlbData.internalDocFile);

  await postFundingPage.updateInternalDocumentStatus(fhlbData.internalDocStatus);

});



When("FHLB sends documents to Member Bank", async ({ page }) => {
if (product==='AHP' || product=== 'WHP') {
  await postFundingPage.navigateToPostFundingDocuments();

  await postFundingPage.switchToApplicantTab();

  await postFundingPage.updateDocumentStatus(3, fhlbData.docStatus5);

  await postFundingPage.saveForm();

  await postFundingPage.navigateToPostFundingDocuments();

  await postFundingPage.clickReviewUpdate();

  await postFundingPage.saveForm();

  await postFundingPage.navigateToPostFundingDocuments();

  await postFundingPage.sendToMemberBank(fhlbData.memberBankOption);

  await postFundingPage.logout();
}
if(product==='Rehab') {
await postFundingPage.clickReviewUpdate();

  await postFundingPage.saveForm();

  await postFundingPage.navigateToPostFundingDocuments();

  await postFundingPage.sendToMemberBank(fhlbData.memberBankOption);

  await postFundingPage.logout();

}
});



Then("Sponsor completes final Post Funding workflow", async ({ page }) => {

  const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();

  console.log(`Sponsor finalizing Application Number: ${appNumber}`);

  //delete if not needed

  const approver = new Approver(page);

  postFundingPage = new PostFunding(page);

  await postFundingPage.navigateToPostFunding();
  
  await approver.pickPostFundingApplicationNumber(appNumber);

  await postFundingPage.sendDocumentsToFHLBank();

  if(product !== 'Rehab') {
    await postFundingPage.fillConfirmCashBack(sponsorData.confirmCashBack);
  }
  await postFundingPage.saveForm();
  if(product === 'AHP') {
  await postFundingPage.acceptTermsAndConditions('AHP');
  }
  if(product === 'WHP') {
  await postFundingPage.acceptTermsAndConditions('WHP');
  }
  if(product === 'Rehab') {
  await postFundingPage.acceptTermsAndConditions('AHP');
  }
  await postFundingPage.sendDocumentsToFHLBank();
  await postFundingPage.logout();
});

When("FHLB Close Application", async ({ page }) => {

  const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();

  console.log(`FHLB using Application Number: ${appNumber}`);

  

  //delete if not needed

  const approver = new Approver(page);

  postFundingPage = new PostFunding(page);

  await postFundingPage.navigateToPostFunding();

  await approver.pickPostFundingApplicationNumber(appNumber);

  await postFundingPage.update()
  if(product !=='Rehab') {
  await postFundingPage.fillConfirmCashBackFHLB(fhlbData.confirmCashBackFHLB);
  }
  //await postFundingPage.clickReviewUpdate()

  //await postFundingPage.navigateToPostFundingDocuments()

  //await postFundingPage.updateDocumentStatus(3, fhlbData.docStatus5)

  //await postFundingPage.saveForm()

  await postFundingPage.clickReviewUpdate()

  await postFundingPage.closeApp(fhlbData.remarksForClose)

  await postFundingPage.logout()

});