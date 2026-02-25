export interface ConditionalCommitmentDocs {
dataKey: string;
attachFile1: string;
attachFile2: string,
attachFile3: string,
attachFile4: string,
}
 
export interface CCFhlbData {
    dataKey: string;
    updateDocumentStatuses: string;
    attachInternalDocument: string;
    internalDocumentStatus: string;
    workflowComments: string;
    recipient?: string
}