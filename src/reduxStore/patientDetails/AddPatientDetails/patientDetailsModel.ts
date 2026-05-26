/* eslint-disable @typescript-eslint/no-explicit-any */
export interface AddPatientDetailsRes {
  status: number
  message: string
  id: number
  addPatientDetailsBody:AddPatientDetailsBody
}
export interface AddPatientDetailsById {
  body: AddPatientDetailsBody
  access: string
}

export interface AddPatientDetailsBody {
  gender: number
  relationship: number
  firstname: string
  lastname: string
  dob: string
  pincode: string
  bloodGroup: number
  patientImageId?: string
  city: string
  guardianName: string
  maritialStatusId: number
  sexualorientationId: number
  languageId: any[]
  phone?: string
  govtIdNumber?: string
  govtIdImage?: string
  govtIdType?: string | null
}
