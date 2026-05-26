export interface OtpGenerationResponse {
  message: string
  status: number
}

export interface OtpGenerateBody {
  email: string
}

export interface OtpGenerateErrorResponse {
  status: number
  message: string
}
