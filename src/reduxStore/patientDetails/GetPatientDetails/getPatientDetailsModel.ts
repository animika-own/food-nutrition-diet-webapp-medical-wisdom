/* eslint-disable @typescript-eslint/no-explicit-any */
export interface GetPatientDetailsByPtIdRes {
  status: number
  personalDetails: PersonalDetails
}
export interface GetPersonalDetailsById {
  body: PersonalDetails
  access: string
}

export interface PersonalDetails {
  id: number
  patientRelationshipWithOwner: PatientRelationshipWithOwner | null
  idProof: any
  firstname: string
  lastname: string
  dob: string | null
  gender: Gender | null
  description: string | null
  bloodGroup: BloodGroup | null
  profilePicture: any
  languagePreferred: LanguagePreferred[] | null
  guardianName: string | null
  sexualOrientation: SexualOrientation | null
  maritialStatus: MaritialStatus | null
  city: string | null
  pincode: string | null
  phone?: string | null
}

export interface PatientRelationshipWithOwner {
  id: number
  name: string
  displayValue: string
  sequence: number
}

export interface Gender {
  value: number
  label: string
}

export interface BloodGroup {
  value: number
  label: string
}

export interface LanguagePreferred {
  value: number
  label: string
}

export interface SexualOrientation {
  value: number
  label: string
}

export interface MaritialStatus {
  value: number
  label: string
}
export interface GetDemographicsDetailsByPtIdRequest {
  healthRecordId: string
}
