import apiClient from '@/clientApi/apiConfig'
import type {
  AuthTokens,
  ForgotPasswordDto,
  LoginDto,
  LogoutDto,
  RefreshTokenDto,
  RefreshTokenResponse,
  ResetPasswordDto,
  UpdatePasswordDto,
} from '@/models/auth/auth'
import type { ApiResponse } from '@/models/common/api'

const AUTH_ENDPOINTS = {
  login: '/api/Auth/login',
  forgotPassword: '/api/Auth/forgot-password',
  resetPassword: '/api/Auth/reset-password',
  refresh: '/api/Auth/refresh',
  logout: '/api/Auth/logout',
  updatePassword: (adminId: number) => `/api/Auth/updatepassword/${adminId}`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const authService = {
  async login(payload: LoginDto): Promise<ApiResponse<AuthTokens>> {
    const { data } = await apiClient.post<ApiResponse<AuthTokens>>(
      AUTH_ENDPOINTS.login,
      payload
    )
    return ensureSuccess(data)
  },

  async forgotPassword(payload: ForgotPasswordDto): Promise<void> {
    await apiClient.post(AUTH_ENDPOINTS.forgotPassword, payload)
  },

  async resetPassword(payload: ResetPasswordDto): Promise<void> {
    await apiClient.post(AUTH_ENDPOINTS.resetPassword, payload)
  },

  async refresh(
    payload: RefreshTokenDto
  ): Promise<ApiResponse<RefreshTokenResponse>> {
    const { data } = await apiClient.post<ApiResponse<RefreshTokenResponse>>(
      AUTH_ENDPOINTS.refresh,
      payload
    )
    return ensureSuccess(data)
  },

  async logout(payload: LogoutDto): Promise<void> {
    await apiClient.post(AUTH_ENDPOINTS.logout, payload)
  },

  async updatePassword({
    adminId,
    oldPassword,
    newPassword,
  }: UpdatePasswordDto): Promise<ApiResponse<string>> {
    const { data } = await apiClient.put<ApiResponse<string>>(
      AUTH_ENDPOINTS.updatePassword(adminId),
      { oldPassword, newPassword }
    )
    return ensureSuccess(data)
  },
}
