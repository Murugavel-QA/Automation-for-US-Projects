import { createBdd } from "playwright-bdd";
import { ScopeOfWork } from "../pages/purchase_flow/scope-of-work-page";
import { ExcelDataReader } from "../data-utils/excel-data-reader"

const { Given, Then, When } = createBdd()
let scopeOfWork: ScopeOfWork

// Load the Excel file first
ExcelDataReader.loadExcelFile('test-data-excel/scope-of-work-data.xlsx')
const ScopeOfWorkData = ExcelDataReader.getDataByKey('ScopeOfWork', 'dataKey', 'ScopeOfWork')

When("Enter Scope of Work", async ({ page }) => {
    scopeOfWork = new ScopeOfWork(page)
    await scopeOfWork.enterScopeOfWork();
})

 
Then("Enter the details", async({page}) => {
    await scopeOfWork.contractorInformation(ScopeOfWorkData);
    await scopeOfWork.hardCosts(ScopeOfWorkData);
    await scopeOfWork.softCosts(ScopeOfWorkData);
    await scopeOfWork.nextScreen()
})