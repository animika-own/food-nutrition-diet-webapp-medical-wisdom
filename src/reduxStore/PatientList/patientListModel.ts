/* eslint-disable @typescript-eslint/no-explicit-any */
export interface GetPatientListRes {
  status: number
  adminPatientTeamList: AdminPatientTeamList
  patientCurrentPageCount: patientTeamCurrentPageCount
  patientListPageCount: PatientTeamListPageCount
}

export interface AddPatientListById {
  access: string
  pageNo: number
}

export interface AdminPatientTeamList {
  links: Links
  count: number
  numberOfPages: number
  current_page_no: number
  limit: number
  last_page: boolean
  patientList: PatientList[]
  status: number
}

export interface Links {
  next: string
  previous: any
}

export interface PatientList {
  profileId: number
  firstname: string
  lastname: string
  email: string
  phone: string
}
export interface patientTeamCurrentPageCount {
  current_page_no: string
}
export interface PatientTeamListPageCount {
  numberOfPages: number
}
