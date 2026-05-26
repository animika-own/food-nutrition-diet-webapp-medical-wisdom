export interface GetRelationshipListRes {
  patientRelationshipList: PatientRelationshipList[]
  status: number
}
export interface PatientRelationshipListById {
  access: string
}

export interface PatientRelationshipList {
  value: number
  label: string
}
