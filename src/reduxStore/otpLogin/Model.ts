export interface OtpLoginResponse {
  access: string;
  user: User;
  owner: Owner;
}

export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface Owner {
  id: number;
  phoneNumber: string;
  modifiedDate: Date;
  is_terms_condition_accepted: boolean;
  terms_condition_accept_date?: string;
  user: number;
}

export interface OtpLoginBody {
  email: string
  otp: string
}

export interface OtpLoginErrorResponse {
  message: string
}
