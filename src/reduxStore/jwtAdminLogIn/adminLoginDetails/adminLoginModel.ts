export interface GetAdminDetailsRes {
  status: number
  executiveId: number
  user: User
  owner: Owner
}

export interface User {
  id: number
  username: string
  first_name: string
  last_name: string
  email: string
}

export interface Owner {
  id: number
  phoneNumber: string
  modifiedDate: string
  is_terms_condition_accepted: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  terms_condition_accept_date: any
  user: number
}
export interface LoginBody {
  access: string;
}
