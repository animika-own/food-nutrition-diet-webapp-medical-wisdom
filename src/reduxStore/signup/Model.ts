export interface SignupResponse {
  message: string
  status: number
  access: string
  user: User
}
export interface User {
  id: number
  username: string
  first_name: string
  last_name: string
  email: string
}

export interface SignupBody {
  email: string
  password?: string
  first_name?: string
  last_name: string
  otp: string
}

export interface SignupErrorResponse {
  message: string
}
