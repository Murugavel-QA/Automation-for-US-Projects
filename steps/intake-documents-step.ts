import { createBdd } from "playwright-bdd";
import { IntakeDocuments } from "@pages/purchase_flow/intake-documents-page"
import { ExcelDataReader } from "@data-utils/excel-data-reader"
import { product } from "./homepage-step";

const { Given, When, Then } = createBdd()

export let intakdocument: IntakeDocuments

// Load Excel data
const excelPath = 'test-data-excel/intake-documents-data.xlsx';
ExcelDataReader.loadExcelFile(excelPath);

const IntakeDocuments1 = ExcelDataReader.getDataByKey('IntakeDocuments1', 'dataKey', 'IntakeDocuments1');
const DeleteDocuments1 = ExcelDataReader.getDataByKey('DeleteDocuments1', 'dataKey', 'DeleteDocuments1');
const DocumentStatus = ExcelDataReader.getDataByKey('DocumentStatus', 'dataKey', 'DocumentStatus');

// Combine all data for compatibility
export const IntakeDoc1 = { IntakeDocuments1 };
const DeleteDoc1 = { DeleteDocuments1 };
const DocstatusUpdate = { DocumentStatus };

When("Upload Intake Documents", async ({ page }) => {
   intakdocument = new IntakeDocuments(page)
   if(product==="AHP") {
   await intakdocument.intakeDoc(IntakeDoc1.IntakeDocuments1, true, true, true, true,false,false)
   await intakdocument.saveScreen()
   await intakdocument.deleteDoc(DeleteDoc1.DeleteDocuments1, 'AHP')
   }
   if(product==="WHP") {
   await intakdocument.intakeDoc(IntakeDoc1.IntakeDocuments1, true, true, true, true,false,false)
   await intakdocument.saveScreen()
   await intakdocument.deleteDoc(DeleteDoc1.DeleteDocuments1, 'AHP')
   }
})

Then("update document status", async ({ page })=> {
   intakdocument = new IntakeDocuments(page)
   await intakdocument.documentStatus(DocstatusUpdate.DocumentStatus, false, false)
   await intakdocument.docapprove(DocstatusUpdate.DocumentStatus) 
})

When("Upload Rehab documents", async ({ page })=> {
    intakdocument = new IntakeDocuments(page)
   if(product==="Rehab") {
   await intakdocument.intakeDoc(IntakeDoc1.IntakeDocuments1, true , true, true, true, true, true)
   await intakdocument.saveScreen()
   await intakdocument.deleteDoc(DeleteDoc1.DeleteDocuments1, 'Rehab')
   }
})

Then("update Rehab document status", async ({ page })=> {
   intakdocument = new IntakeDocuments(page)
   await intakdocument.documentStatus(DocstatusUpdate.DocumentStatus, true, true)
   await intakdocument.docapprove(DocstatusUpdate.DocumentStatus)
})