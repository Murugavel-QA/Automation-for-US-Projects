import { createBdd } from "playwright-bdd";
import { Approver } from "@pages/purchase_flow/approver-page"
import * as fs from 'fs';

const { Given, When, Then} = createBdd()

let approverapplication: Approver

When("Pick the Application", async({page}) => {
    const appNumber = fs.readFileSync('applicationNumber.txt', 'utf-8').trim();
    console.log(`Approver is using Application Number: ${appNumber}`);
    approverapplication = new Approver(page)
    await approverapplication.pickApplication(appNumber)
    await approverapplication.handleDuplicatePopup()
})
