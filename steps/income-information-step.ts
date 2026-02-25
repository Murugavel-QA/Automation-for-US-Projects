import { createBdd } from "playwright-bdd";
import { IncomeInformation } from "@pages/purchase_flow/income-information-page"
import { ExcelDataReader } from "@data-utils/excel-data-reader"
import { isSingleHousehold } from "@steps/household-information-step"

const { Given, When, Then } = createBdd()

let incomeInformation: IncomeInformation

// Load Excel data
const excelPath = 'test-data-excel/income-information-data.xlsx';
ExcelDataReader.loadExcelFile(excelPath);

const IncomeData1 = ExcelDataReader.getDataByKey('IncomeDetails', 'dataKey', 'IncomeData1');
const IncomeData2 = ExcelDataReader.getDataByKey('IncomeDetails', 'dataKey', 'IncomeData2');
const IncomeData3 = ExcelDataReader.getDataByKey('IncomeDetails', 'dataKey', 'IncomeData3');
const IncomeData4 = ExcelDataReader.getDataByKey('IncomeDetails', 'dataKey', 'IncomeData4');
const IncomeData5 = ExcelDataReader.getDataByKey('IncomeDetails', 'dataKey', 'IncomeData5');
const IncomeData6 = ExcelDataReader.getDataByKey('IncomeDetails', 'dataKey', 'IncomeData6');

// Combine all data for compatibility
const incomedetdata = {
    IncomeDetails: {
        IncomeData1,
        IncomeData2,
        IncomeData3,
        IncomeData4,
        IncomeData5,
        IncomeData6
    }
}

When("Enter Income Information", async ({ page }) => {
    incomeInformation = new IncomeInformation(page)

    if (isSingleHousehold) { // Single Borrower Income
        await incomeInformation.fillAllIncomeDetails(true, incomedetdata.IncomeDetails)
        await incomeInformation.incomeDetails2(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails3(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails4(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails5(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails6(incomedetdata.IncomeDetails);
        await incomeInformation.closeIncomePopup(false, false)
    }
    else { // Single & Co-Borrower Borrower Income
        await incomeInformation.fillAllIncomeDetails(false, incomedetdata.IncomeDetails)
        await incomeInformation.incomeDetails2(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails3(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails4(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails5(incomedetdata.IncomeDetails);
        await incomeInformation.incomeDetails6(incomedetdata.IncomeDetails);
        await incomeInformation.coBorrowerIncome(true, incomedetdata.IncomeDetails);
        await incomeInformation.updateIncome(false, incomedetdata.IncomeDetails);
        await incomeInformation.deleteSecondIncome(true);
        await incomeInformation.coBorrowerIncome(true, incomedetdata.IncomeDetails);
        await incomeInformation.closeIncomePopup(false, false)
    }
});




