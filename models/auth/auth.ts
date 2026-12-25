export interface LoginDto {
  email: string
  password: string
}

export interface AuthTokens {
  refreshToken: string
  accessToken: string
  role: string
}

export interface ForgotPasswordDto {
  email: string
}

export interface ResetPasswordDto {
  token: string
  newPassword: string
}

export interface RefreshTokenDto {
  refreshToken: string
}

export interface RefreshTokenResponse {
  accesstoken: string
}

export interface LogoutDto {
  refreshToken: string
}

export interface UpdatePasswordDto {
  adminId: number
  oldPassword: string
  newPassword: string
}
