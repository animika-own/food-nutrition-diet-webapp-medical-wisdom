export interface LoginRes {
  refresh: string
  access: string
}

export interface JwtTokenAuthBody {
  username: string;
  password: string;
}