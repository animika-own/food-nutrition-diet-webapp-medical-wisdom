export interface GetMaritalListListRes {
  status: number
  maritialStatusList: MaritialStatusList[];
}
export interface MaritialStatusListById {
  access: string
}

export interface MaritialStatusList {
  value: number
  label: string
}
