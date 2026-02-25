export interface PostFundingData {
    // Sponsor data
    userName?: string;
    password?: string;
    proofOfPaymentFile?: string;
    finalHUDFile?: string;
    disclosureStatementFile?: string;
    additionalDoc1File?: string;
    additionalDoc2File?: string;
    closingDate?: string;
    closingCost?: string;
    confirmCashBack?: string;
    
    // FHLB data
    docStatus1?: string;
    docStatus2?: string;
    docStatus3?: string;
    docStatus4?: string;
    docStatus5?: string;
    confirmCashBackFHLB?: string;
    internalDocFile?: string;
    internalDocStatus?: string;
    memberBankOption?: string;
}

export interface PostFundingTestData {
    url: string;
    userName: string;
    password: string;
    documents: {
        proofOfPayment: string;
        finalHUD: string;
        disclosureStatement: string;
        additionalDoc1: string;
        additionalDoc2: string;
    };
    financialDetails: {
        closingDate: string;
        closingCost: string;
        confirmCashBack: string;
    };
    comments: {
        comment: string;
    };

    closeApp: {
        remarksForClose: string;
    };
}
