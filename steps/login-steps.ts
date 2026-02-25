import { createBdd } from "playwright-bdd"
import { LoginPage } from "../pages/login_homepage/login-page";
import { ExcelDataReader } from "../data-utils/excel-data-reader";
 
const { Given, Then, When } = createBdd();
 
let loginPage: LoginPage;
 
// Load Excel data
const excelPath = 'test-data-excel/login-data.xlsx';
ExcelDataReader.loadExcelFile(excelPath);
 
const config = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'config');
const submitter = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'submitter');
const approver = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'approver');
const fhlbuser = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'fhlbuser');
const fhlbremuser = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'fhlbremuser');
const fhlbjbtuser = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'fhlbjbtuser');
 
Given("Launch the URL", async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.launchUrl(config.url);
});
 
When("Login as Sponsor", async () => {
  await loginPage.login(submitter.userName, submitter.passWord);
});
 
Then("Login as Approver", async () => {
  await loginPage.login(approver.userName, approver.passWord)
})
 
Then("Login as FHLB user", async () => {
  await loginPage.login(fhlbuser.userName, fhlbuser.passWord)
})
 
Then("Login as FHLBREM user", async () => {
await loginPage.login(fhlbremuser.userName, fhlbremuser.passWord);
})
 
Then("Login as FHLBJBT user", async () => {
await loginPage.login(fhlbjbtuser.userName, fhlbjbtuser.passWord);
})


// import { createBdd } from "playwright-bdd"
// import { LoginPage } from "@pages/login_homepage/login-page";
// import { ExcelDataReader } from "@data-utils/excel-data-reader";

// const { Given, Then, When } = createBdd();

// let loginPage: LoginPage;

// // Load Excel data
// const excelPath = 'test-data-excel/login-data.xlsx';
// ExcelDataReader.loadExcelFile(excelPath);

// const config = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'config');
// const submitter = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'submitter');
// const approver = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'approver');
// const fhlbuser = ExcelDataReader.getDataByKey('LoginData', 'dataKey', 'fhlbuser');

// Given("Launch the URL", async ({ page }) => {
//   loginPage = new LoginPage(page);
//   await loginPage.launchUrl(config.url);
// });

// When("Login as Sponsor", async () => {
//   await loginPage.login(submitter.userName, submitter.passWord);
// });

// Then("Login as Approver", async () => {
//   await loginPage.login(approver.userName, approver.passWord)
// })

// Then("Login as FHLB user", async () => {
//   await loginPage.login(fhlbuser.userName, fhlbuser.passWord)
// })

