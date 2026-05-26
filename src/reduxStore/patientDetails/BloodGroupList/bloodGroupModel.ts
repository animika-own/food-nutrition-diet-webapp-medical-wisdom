export interface GetBloodGroupListRes {
  status: number
  bloodGroupList: BloodGroupList[]
}

export interface AddBloodGroupById {
  access: string
}

export interface BloodGroupList {
  value: number
  label: string
}
