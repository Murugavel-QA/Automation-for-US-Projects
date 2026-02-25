import { ProductEligibility } from "@pages/purchase_flow/product-eligibility-page";
import { createBdd } from "playwright-bdd";
import { product } from "@steps/homepage-step";

const { Given, When, Then} = createBdd()

let productEligibility: ProductEligibility

When("Choose Eligible Product", async ({ page }) => {
    productEligibility = new ProductEligibility(page)
    if(product === 'AHP') {
    await productEligibility.eligibleProductSelection('AHP')
    }
    if(product === 'WHP'){ // WHP
    await productEligibility.eligibleProductSelection('WHP')
    }
    if(product === 'Rehab') { // Rehab
    await productEligibility.eligibleProductSelection('Rehab')
    }
})

Then("Update Product Eligibility", async () => {
    if(product === 'AHP') {
    await productEligibility.updateProductSelection('AHP');
    }
    if(product === 'WHP') { // WHP
    await productEligibility.updateProductSelection('WHP');
    }
    if(product === 'Rehab') { // Rehab
    await productEligibility.updateProductSelection('Rehab');
    }
    await productEligibility.closeproductEligibilityAlertPopup(false);
});