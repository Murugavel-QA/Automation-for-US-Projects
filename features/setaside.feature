Feature: Login to FHLBA Setaside Application 

  @SubmitterFlow
  Scenario: Create new application
    Given Launch the URL
    When Login as Sponsor
    And Navigate to Homepage
    And Add Household Members to the Application
    And Enter Income Information
    When Enter Property Information
    Then Update Property Information
    When Enter Financing Mortgage
    And Choose Eligible Product
    And Update Product Eligibility
    When Upload Intake Documents
    And Review And Submit Application to Approver

  @ApproverFlow
  Scenario: Approver Flow
    Given Launch the URL
    Then Login as Approver
    When Pick the Application
    Then Submit to FHLB

  @FHLBFlow
  Scenario: FHLB user Flow
    Given Launch the URL
    Then Login as FHLB user
    When Pick the Application
    Then update document status
    When Application Apporved 

  @ConditionalCommitments
  Scenario: Sponsor uploads conditional commitment documents
    Given Launch the URL
    And Login as Sponsor
    When Sponsor uploads document and sends to approver
 
  @ConditionalCommitments 
  Scenario: Approver reviews conditional commitment documents
    Given Launch the URL
    And Login as Approver
    When Approver reviews and sends to FHLBank
 
  @ConditionalCommitments 
  Scenario: FHLB processes conditional commitment workflow
    Given Launch the URL
    And Login as FHLBREM user
    When FHLB processes document status and workflow
 
  @ConditionalCommitments
  Scenario: Approve disbursement
    Given Launch the URL
    And Login as FHLBJBT user
    And Final approver completes disbursement

  @hhhh
  Scenario: Complete Post Funding Flow
    Given Launch the URL
    When Login as Sponsor
    And Navigate to Post Funding
    And Sponsor completes Post Funding document upload

  @hhhh
  Scenario: FHLBA user Flow
    Given Launch the URL
    Then Login as FHLB user
    And FHLB processes Post Funding documents
    And FHLB uploads internal document
    And FHLB sends documents to Member Bank
    
  @PostFunding
  Scenario: Sponsor resubmit Post Funding
    Given Launch the URL
    When Login as Sponsor
    Then Sponsor completes final Post Funding workflow
 
  @PostFunding
  Scenario: Close Application
    Given Launch the URL
    Then Login as FHLB user
    When FHLB Close Application