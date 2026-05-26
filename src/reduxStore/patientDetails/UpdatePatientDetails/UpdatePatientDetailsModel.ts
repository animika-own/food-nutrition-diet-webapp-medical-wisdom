/* eslint-disable @typescript-eslint/no-explicit-any */
export interface UpdateDetailsByPatientIdRes {
  status: number
  message: string
  id: number
}
export interface UpdatePatientDetailsById {
  body: UpdatePatientDetailsReq
  access: string
}

export interface UpdatePatientDetailsReq {
  healthRecordId?: string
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
