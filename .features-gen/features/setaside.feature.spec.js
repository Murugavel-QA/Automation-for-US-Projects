// Generated from: features\setaside.feature
import { test } from "playwright-bdd";

test.describe('Login to FHLBA Setaside Application', () => {

  test('Create new application', { tag: ['@SubmitterFlow'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await When('Login as Sponsor'); 
    await And('Navigate to Homepage', null, { page }); 
    await And('Add Household Members to the Application', null, { page }); 
    await And('Enter Income Information', null, { page }); 
    await When('Enter Property Information', null, { page }); 
    await Then('Update Property Information'); 
    await When('Enter Financing Mortgage', null, { page }); 
    await And('Choose Eligible Product', null, { page }); 
    await And('Update Product Eligibility'); 
    await When('Upload Intake Documents', null, { page }); 
    await And('Review And Submit Application to Approver', null, { page }); 
  });

  test('Approver Flow', { tag: ['@ApproverFlow'] }, async ({ Given, When, Then, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await Then('Login as Approver'); 
    await When('Pick the Application', null, { page }); 
    await Then('Submit to FHLB', null, { page }); 
  });

  test('FHLB user Flow', { tag: ['@FHLBFlow'] }, async ({ Given, When, Then, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await Then('Login as FHLB user'); 
    await When('Pick the Application', null, { page }); 
    await Then('update document status', null, { page }); 
    await When('Application Apporved', null, { page }); 
  });

  test('Sponsor uploads conditional commitment documents', { tag: ['@ConditionalCommitments'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as Sponsor'); 
    await When('Sponsor uploads document and sends to approver', null, { page }); 
  });

  test('Approver reviews conditional commitment documents', { tag: ['@ConditionalCommitments'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as Approver'); 
    await When('Approver reviews and sends to FHLBank', null, { page }); 
  });

  test('FHLB processes conditional commitment workflow', { tag: ['@ConditionalCommitments'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as FHLBREM user'); 
    await When('FHLB processes document status and workflow', null, { page }); 
  });

  test('Approve disbursement', { tag: ['@ConditionalCommitments'] }, async ({ Given, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await And('Login as FHLBJBT user'); 
    await And('Final approver completes disbursement', null, { page }); 
  });

  test('Complete Post Funding Flow', { tag: ['@hhhh'] }, async ({ Given, When, And, page }) => { 
    await Given('Launch the URL', null, { page }); 
    await When('Login as Sponsor'); 
    await And('Navigate to Post Funding', null, { page }); 
    await And('Sponsor completes Post Funding document upload', null, { page }); 
  });

  test('FHLBA user Flow', { tag: ['@hhhh'] }, async ({ Given, Then, And, page }) => { 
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
  $uri: [({}, use) => use('features\\setaside.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@SubmitterFlow"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And Navigate to Homepage","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And Add Household Members to the Application","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And Enter Income Information","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When Enter Property Information","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then Update Property Information","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When Enter Financing Mortgage","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And Choose Eligible Product","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And Update Product Eligibility","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"When Upload Intake Documents","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"And Review And Submit Application to Approver","stepMatchArguments":[]}]},
  {"pwTestLine":21,"pickleLine":19,"tags":["@ApproverFlow"],"steps":[{"pwStepLine":22,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then Login as Approver","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"When Pick the Application","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then Submit to FHLB","stepMatchArguments":[]}]},
  {"pwTestLine":28,"pickleLine":26,"tags":["@FHLBFlow"],"steps":[{"pwStepLine":29,"gherkinStepLine":27,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then Login as FHLB user","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"When Pick the Application","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then update document status","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When Application Apporved","stepMatchArguments":[]}]},
  {"pwTestLine":36,"pickleLine":34,"tags":["@ConditionalCommitments"],"steps":[{"pwStepLine":37,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":36,"keywordType":"Context","textWithKeyword":"And Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"When Sponsor uploads document and sends to approver","stepMatchArguments":[]}]},
  {"pwTestLine":42,"pickleLine":40,"tags":["@ConditionalCommitments"],"steps":[{"pwStepLine":43,"gherkinStepLine":41,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":42,"keywordType":"Context","textWithKeyword":"And Login as Approver","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":43,"keywordType":"Action","textWithKeyword":"When Approver reviews and sends to FHLBank","stepMatchArguments":[]}]},
  {"pwTestLine":48,"pickleLine":46,"tags":["@ConditionalCommitments"],"steps":[{"pwStepLine":49,"gherkinStepLine":47,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":50,"gherkinStepLine":48,"keywordType":"Context","textWithKeyword":"And Login as FHLBREM user","stepMatchArguments":[]},{"pwStepLine":51,"gherkinStepLine":49,"keywordType":"Action","textWithKeyword":"When FHLB processes document status and workflow","stepMatchArguments":[]}]},
  {"pwTestLine":54,"pickleLine":52,"tags":["@ConditionalCommitments"],"steps":[{"pwStepLine":55,"gherkinStepLine":53,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":54,"keywordType":"Context","textWithKeyword":"And Login as FHLBJBT user","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":55,"keywordType":"Context","textWithKeyword":"And Final approver completes disbursement","stepMatchArguments":[]}]},
  {"pwTestLine":60,"pickleLine":58,"tags":["@hhhh"],"steps":[{"pwStepLine":61,"gherkinStepLine":59,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":60,"keywordType":"Action","textWithKeyword":"When Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":61,"keywordType":"Action","textWithKeyword":"And Navigate to Post Funding","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":62,"keywordType":"Action","textWithKeyword":"And Sponsor completes Post Funding document upload","stepMatchArguments":[]}]},
  {"pwTestLine":67,"pickleLine":65,"tags":["@hhhh"],"steps":[{"pwStepLine":68,"gherkinStepLine":66,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":67,"keywordType":"Outcome","textWithKeyword":"Then Login as FHLB user","stepMatchArguments":[]},{"pwStepLine":70,"gherkinStepLine":68,"keywordType":"Outcome","textWithKeyword":"And FHLB processes Post Funding documents","stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":69,"keywordType":"Outcome","textWithKeyword":"And FHLB uploads internal document","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":70,"keywordType":"Outcome","textWithKeyword":"And FHLB sends documents to Member Bank","stepMatchArguments":[]}]},
  {"pwTestLine":75,"pickleLine":73,"tags":["@PostFunding"],"steps":[{"pwStepLine":76,"gherkinStepLine":74,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":75,"keywordType":"Action","textWithKeyword":"When Login as Sponsor","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":76,"keywordType":"Outcome","textWithKeyword":"Then Sponsor completes final Post Funding workflow","stepMatchArguments":[]}]},
  {"pwTestLine":81,"pickleLine":79,"tags":["@PostFunding"],"steps":[{"pwStepLine":82,"gherkinStepLine":80,"keywordType":"Context","textWithKeyword":"Given Launch the URL","stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":81,"keywordType":"Outcome","textWithKeyword":"Then Login as FHLB user","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When FHLB Close Application","stepMatchArguments":[]}]},
]; // bdd-data-end