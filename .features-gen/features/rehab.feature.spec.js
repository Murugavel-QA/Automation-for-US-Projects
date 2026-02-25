// Generated from: features\rehab.feature
import { test } from "playwright-bdd";

test.describe('Login to FHLBA Setaside Application', () => {

  test('Create new application', async ({ Given, When, Then, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await When('Login as Sponsor'); 
    await And('Navigate to Homepage', null, { page }); 
    await And('Add Household Members to the Application', null, { page }); 
    await And('Enter Income Information', null, { page }); 
    await When('Enter Rehab property Info', null, { page }); 
    await When('Choose Eligible Product', null, { page }); 
    await And('Update Product Eligibility'); 
    await And('Enter Scope of Work', null, { page }); 
    await Then('Enter the details', null, { page }); 
    await When('Upload Rehab documents', null, { page }); 
    await And('Review And Submit Application to Approver', null, { page }); 
  });

  test('Approver Flow', async ({ Given, When, Then, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await Then('Login as Approver'); 
    await When('Pick the Application', null, { page }); 
    await Then('Submit to FHLB', null, { page }); 
  });

  test('FHLB user Flow', async ({ Given, When, Then, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await Then('Login as FHLB user'); 
    await When('Pick the Application', null, { page }); 
    await Then('update Rehab document status', null, { page }); 
    await When('Application Apporved', null, { page }); 
  });

  test('Sponsor uploads conditional commitment documents', { tag: ['@ConditionalCommitment'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as Sponsor'); 
    await When('Sponsor uploads document and sends to approver', null, { page }); 
  });

  test('Approver reviews conditional commitment documents', { tag: ['@ConditionalCommitment'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as Approver'); 
    await When('Approver reviews and sends to FHLBank', null, { page }); 
  });

  test('FHLB processes conditional commitment workflow', { tag: ['@ConditionalCommitment'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as FHLBREM user'); 
    await When('FHLB processes document status and workflow', null, { page }); 
  });

  test('Approve disbursement', { tag: ['@ConditionalCommitment'] }, async ({ Given, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as FHLBJBT user'); 
    await And('Final approver completes disbursement', null, { page }); 
  });

  test('Complete Post Funding Flow', { tag: ['@PostFunding'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await When('Login as Sponsor'); 
    await And('Navigate to Post Funding', null, { page }); 
    await And('Sponsor completes Post Funding document upload', null, { page }); 
  });

  test('FHLBA user Flow', { tag: ['@PostFunding'] }, async ({ Given, Then, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await Then('Login as FHLB user'); 
    await And('FHLB processes Post Funding documents', null, { page }); 
    await And('FHLB uploads internal document', null, { page }); 
    await And('FHLB sends documents to Member Bank', null, { page }); 
  });

  test('Sponsor resubmit Post Funding', { tag: ['@PostFunding'] }, async ({ Given, When, Then, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await When('Login as Sponsor'); 
    await Then('Sponsor completes final Post Funding workflow', null, { page }); 
  });

  test('Close Application', { tag: ['@PostFunding'] }, async ({ Given, When, Then, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await Then('Login as FHLB user'); 
    await When('FHLB Close Application', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\rehab.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"And Navigate to Homepage","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And Add Household Members to the Application","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And Enter Income Information","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When Enter Rehab property Info","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When Choose Eligible Product","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And Update Product Eligibility","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And Enter Scope of Work","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then Enter the details","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When Upload Rehab documents","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And Review And Submit Application to Approver","stepMatchArguments":[]}]},
  {"pwTestLine":21,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then Login as Approver","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When Pick the Application","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then Submit to FHLB","stepMatchArguments":[]}]},
  {"pwTestLine":28,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":29,"gherkinStepLine":23,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then Login as FHLB user","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When Pick the Application","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then update Rehab document status","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When Application Apporved","stepMatchArguments":[]}]},
  {"pwTestLine":36,"pickleLine":31,"tags":["@ConditionalCommitment"],"steps":[{"pwStepLine":37,"gherkinStepLine":32,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":33,"keywordType":"Context","textWithKeyword":"And Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"When Sponsor uploads document and sends to approver","stepMatchArguments":[]}]},
  {"pwTestLine":42,"pickleLine":37,"tags":["@ConditionalCommitment"],"steps":[{"pwStepLine":43,"gherkinStepLine":38,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":39,"keywordType":"Context","textWithKeyword":"And Login as Approver","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When Approver reviews and sends to FHLBank","stepMatchArguments":[]}]},
  {"pwTestLine":48,"pickleLine":43,"tags":["@ConditionalCommitment"],"steps":[{"pwStepLine":49,"gherkinStepLine":44,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":45,"keywordType":"Context","textWithKeyword":"And Login as FHLBREM user","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When FHLB processes document status and workflow","stepMatchArguments":[]}]},
  {"pwTestLine":54,"pickleLine":49,"tags":["@ConditionalCommitment"],"steps":[{"pwStepLine":55,"gherkinStepLine":50,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":51,"keywordType":"Context","textWithKeyword":"And Login as FHLBJBT user","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":52,"keywordType":"Context","textWithKeyword":"And Final approver completes disbursement","stepMatchArguments":[]}]},
  {"pwTestLine":60,"pickleLine":55,"tags":["@PostFunding"],"steps":[{"pwStepLine":61,"gherkinStepLine":56,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":57,"keywordType":"Action","textWithKeyword":"When Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"And Navigate to Post Funding","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":59,"keywordType":"Action","textWithKeyword":"And Sponsor completes Post Funding document upload","stepMatchArguments":[]}]},
  {"pwTestLine":67,"pickleLine":62,"tags":["@PostFunding"],"steps":[{"pwStepLine":68,"gherkinStepLine":63,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":64,"keywordType":"Outcome","textWithKeyword":"Then Login as FHLB user","stepMatchArguments":[]},{"pwStepLine":70,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"And FHLB processes Post Funding documents","stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":66,"keywordType":"Outcome","textWithKeyword":"And FHLB uploads internal document","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"And FHLB sends documents to Member Bank","stepMatchArguments":[]}]},
  {"pwTestLine":75,"pickleLine":70,"tags":["@PostFunding"],"steps":[{"pwStepLine":76,"gherkinStepLine":71,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":72,"keywordType":"Action","textWithKeyword":"When Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":73,"keywordType":"Outcome","textWithKeyword":"Then Sponsor completes final Post Funding workflow","stepMatchArguments":[]}]},
  {"pwTestLine":81,"pickleLine":76,"tags":["@PostFunding"],"steps":[{"pwStepLine":82,"gherkinStepLine":77,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":78,"keywordType":"Outcome","textWithKeyword":"Then Login as FHLB user","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When FHLB Close Application","stepMatchArguments":[]}]},
]; // bdd-data-end