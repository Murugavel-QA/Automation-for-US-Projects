import { createBdd } from "playwright-bdd";
import { AddNewApplication, UpdateApplication } from "@pages/purchase_flow/household-information-page";
import { ExcelDataReader } from "@data-utils/excel-data-reader";
import * as fs from 'fs';

const { Given } = createBdd();
let addhousehold: AddNewApplication;
let updateanddelete: UpdateApplication;

// Load Excel data
const excelPath = 'test-data-excel/household-information-data.xlsx';
ExcelDataReader.loadExcelFile(excelPath);
const houseHoldData1 = ExcelDataReader.getDataByKey('HouseHoldData', 'dataKey', 'houseHoldData1');
const houseHoldData2 = ExcelDataReader.getDataByKey('HouseHoldData', 'dataKey', 'houseHoldData2');
const houseHoldData2Updated = ExcelDataReader.getDataByKey('HouseHoldData', 'dataKey', 'houseHoldData2Updated');

export let isSingleHousehold: Boolean = true;

Given("Add Household Members to the Application", async ({ page }) => {
    addhousehold = new AddNewApplication(page);
    updateanddelete = new UpdateApplication(page);
    await addhousehold.openAddNew();
    await addhousehold.addNewHouseHold(houseHoldData1);
    await addhousehold.chooseBorrower(houseHoldData1);
    await addhousehold.setOptions(houseHoldData1);
    await addhousehold.saveHouseHold();

    if (isSingleHousehold === true) {
        await addhousehold.handleSaveAlert(false, false);
        await addhousehold.applicationNumbers();
    }
    if(isSingleHousehold === false ) {
        await addhousehold.handleSaveAlert(true, false);
        //Add second Household information
        await addhousehold.addNewHouseHold(houseHoldData2);
        await addhousehold.chooseBorrower(houseHoldData2);
        await addhousehold.setOptions(houseHoldData2);
        await addhousehold.saveHouseHold();
        await addhousehold.handleSaveAlert(false, false);
        //Update & delete flow
        await updateanddelete.updateHouseholdInfo(houseHoldData2Updated);
        await updateanddelete.deleteHouseholdInfo();
        await addhousehold.openAddNew();
        await addhousehold.addNewHouseHold(houseHoldData2);
        await addhousehold.chooseBorrower(houseHoldData2);
        await addhousehold.setOptions(houseHoldData2);
        await addhousehold.saveHouseHold();
        await addhousehold.handleSaveAlert(false, false);
        await addhousehold.applicationNumbers();
    }

    //Calling the applicationNumbers method

    const appNumber = await addhousehold.applicationNumbers();

    console.log(`Captured Application Number: ${appNumber}`);



    //Save that number so Approver can use it later

    fs.writeFileSync('applicationNumber.txt', appNumber!);

});

