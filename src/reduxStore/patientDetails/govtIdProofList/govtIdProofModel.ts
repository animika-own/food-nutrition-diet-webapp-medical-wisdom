export interface GovtIdProofResponse {
  status: number;
  govtIdTypeList: IdProofList[];

}
export interface GovtIdProofById {
  body: IdProofList[]
  access: string
}

export interface IdProofList {
  value: number;
  label: string;
}
