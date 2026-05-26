export interface GetGenderListRes {
  status: number
  genderList: GenderList[]
  body: GenderList
}
export interface GetGenderListById {
  access: string
}
export interface GenderList {
  value: number
  label: string
}
