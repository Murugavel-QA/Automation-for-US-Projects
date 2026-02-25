import { createBdd } from "playwright-bdd";
import { Homepage } from "@pages/login_homepage/homepage-page";


const { Given, Then, When } = createBdd();

let home: Homepage
//export let AHP: boolean = true // Set default value or get from configuration
export let product: string = 'WHP' // Set default value or get from configuration

When("Navigate to Homepage", async ({ page }) => {
    home = new Homepage(page)
    //await page.pause()
    if(product === 'AHP') {
    await home.createNewApplication('AHP')
    }
    if(product === 'WHP') { // WHP
    await home.createNewApplication('WHP')
    }
    if(product === 'Rehab') { // Rehab
    await home.createNewApplication('Rehab')
    }

}); 

