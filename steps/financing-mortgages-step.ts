import { createBdd } from "playwright-bdd";
import { FinancingMortgage } from "../pages/purchase_flow/financing-mortgages-page"
import { ExcelDataReader } from "../data-utils/excel-data-reader"
import { isSingleHousehold } from "../steps/household-information-step"

const { Given, When, Then } = createBdd()

let mortgage: FinancingMortgage

// Load Excel data
const excelPath = 'test-data-excel/financing-mortgages-data.xlsx';
ExcelDataReader.loadExcelFile(excelPath);

const MortgageData1 = ExcelDataReader.getDataByKey('MortgageData', 'dataKey', 'MortgageData1');
const MortgageData2 = ExcelDataReader.getDataByKey('MortgageData', 'dataKey', 'MortgageData2');
const UpdateMortgageData = ExcelDataReader.getDataByKey('MortgageData', 'dataKey', 'UpdateMortgageData');
const FinancingMortgageData = ExcelDataReader.getDataByKey('FinancingMortgageData', 'dataKey', 'FinancingMortgageData');
const BuilderSellerInformationData = ExcelDataReader.getDataByKey('FinancingMortgageData', 'dataKey', 'BuilderSellerData');

// Combine all data for compatibility
const fmortgagedata = {
    MortgageData1,
    MortgageData2,
    UpdateMortgageData,
    FinancingMortgageData,
    BuilderSellerInformationData
}

When("Enter Financing Mortgage", async ({ page }) => {
    mortgage = new FinancingMortgage(page)

    //const SingleFundingSource  //TwoSingleFundingSource = true;
    if (isSingleHousehold === true) {
        await mortgage.addFunding(fmortgagedata.MortgageData1)
        //await mortgage.builderSellerInformation(fmortgagedata.BuilderSellerInformationData)
        await mortgage.financingMortgageScreen(fmortgagedata.FinancingMortgageData, true)
    }

    else if (isSingleHousehold === false) { //TwoSingleFundingSource
        await mortgage.addFunding(fmortgagedata.MortgageData1)
        await mortgage.addAnotherFunding(fmortgagedata.MortgageData2)
        await mortgage.updateFunding(fmortgagedata.UpdateMortgageData)
        await mortgage.deleteFunding()
        await mortgage.addAnotherFunding(fmortgagedata.MortgageData2)
        //await mortgage.builderSellerInformation(fmortgagedata.BuilderSellerInformationData)
        await mortgage.financingMortgageScreen(fmortgagedata.FinancingMortgageData, false)
        //await mortgage.CloseFinancingMortgagePopup(false)
    }
})




