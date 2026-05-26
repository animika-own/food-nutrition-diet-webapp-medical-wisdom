export interface GetLanguageListRes {
  status: number
  languageList: LanguageList[];

}
export interface LanguageListBody {
  access: string
}

export interface LanguageList {
  value: number
  label: string
}
