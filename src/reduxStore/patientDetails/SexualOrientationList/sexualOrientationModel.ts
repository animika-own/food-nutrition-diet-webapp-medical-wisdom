export interface GetSexualOrientationListRes {
  status: number;
  sexualOrientationList: SexualOrientationList[];

}
export interface SexualOrientationListById {
  access: string
}

export interface SexualOrientationList {
  value: number;
  label: string;
}
