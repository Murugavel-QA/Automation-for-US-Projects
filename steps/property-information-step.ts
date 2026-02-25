import { createBdd } from "playwright-bdd";
import { PropertyInformation } from "@pages/purchase_flow/property-information-page";
import { ExcelDataReader } from "@data-utils/excel-data-reader"

const { Given, Then, When } = createBdd()
let propertyInformation: PropertyInformation

// Load Excel data
const excelPath = 'test-data-excel/property-information-data.xlsx';
ExcelDataReader.loadExcelFile(excelPath);

const PurchaseDetails = ExcelDataReader.getDataByKey('PurchaseDetails', 'dataKey', 'PurchaseDetails');
const PropertyDetails = ExcelDataReader.getDataByKey('PropertyDetails', 'dataKey', 'PropertyDetails');
const AdditionalInfo = ExcelDataReader.getDataByKey('AdditionalInfo', 'dataKey', 'AdditionalInfo');
const UpdateAdditionalInfo = ExcelDataReader.getDataByKey('UpdateAdditionalInfo', 'dataKey', 'UpdateAdditionalInfo');
const AdditionalInfoRehab = ExcelDataReader.getDataByKey('AdditionalInfoRehab', 'dataKey', 'AdditionalInfoRehab');

When("Enter Property Information", async ({ page }) => {
    propertyInformation = new PropertyInformation(page)
    await propertyInformation.enterPropertyPurchaseInfo(PurchaseDetails)
    await propertyInformation.expectedDate()
    await propertyInformation.enterAdditionalInfo(AdditionalInfo)
    await propertyInformation.enterPropertyAddressInfo(PropertyDetails)
})

Then("Update Property Information", async () => {
    await propertyInformation.updateAdditionalInformation(UpdateAdditionalInfo);
    await propertyInformation.closePropertyPopup(true)
})

When("Enter Rehab property Info", async({page}) => {
    propertyInformation = new PropertyInformation(page)
    await propertyInformation.enterPropertyPurchaseInfoRehab(PropertyDetails)
    await propertyInformation.expectedDate()
    await propertyInformation.selectDatePropertyPurchased()
    await propertyInformation.selectAdditionalInfoRehab(AdditionalInfoRehab)
    await propertyInformation.enterPropertyAddressInfo(PropertyDetails)
    await propertyInformation.nextScreen()
})

