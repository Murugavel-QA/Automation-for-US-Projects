export interface PurchaseDetails {
    dataKey: string;
    propertyType: string
    purchasePrice: string
    appraisedValue: string
    expectedClosingDate: string
}

export interface PropertyDetails {
    dataKey: string;
    street: string;
    suiteNo: string;
    city: string;
    state: string;
    county: string;
    zip1: string;
    zip2: string;
    census: string;
}

export interface AdditionalInfo {
    dataKey: string;
    firstTimeHomeBuyer: boolean;
    memberOwnedProperty: boolean;
    propertyLocatedInRuralArea: boolean;
    singleFamilyStructure: boolean;
    manufacturedHome: boolean;
    newConstruction: boolean;
    governmentAgency: boolean;
    cspProduct: string;
}

export interface AdditonalInfoRehab{
    dataKey:string;
    atlantaMemberOwned: boolean;
    propertyLocated: boolean;
    singleFamilyStructure: boolean;
    manufactureHome: boolean;
    newConstruction: boolean;
}
