import axios, { type InternalAxiosRequestConfig } from 'axios'
import { toast } from 'sonner'
import { useAuthStore } from '@/features/auth/hooks/useAuthStore'
import {
  extractTokenIdentity,
  isAdminManagementEndpoint,
  isSuperAdminRole,
} from '@/features/auth/utils/roles'
import type { RefreshTokenResponse } from '@/models/auth/auth'
import type { ApiResponse } from '@/models/common/api'
import { extractApiErrorMessage } from '@/shared/utils/apiError'

const BASE_URL = 'https://spa.flyasp.net'
const FALLBACK_SESSION_EXPIRED_MESSAGE =
  'Your session has expired. Please log in again.'

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

let refreshPromise: Promise<string> | null = null

function resolveSessionExpiredMessage(error?: unknown): string {
  if (axios.isAxiosError(error) && error.response) {
    return extractApiErrorMessage(error)
  }

  if (error instanceof Error && error.message.trim()) {
    const msg = error.message.trim()
    if (/(session|expired|expire|token|invalid)/i.test(msg)) {
      return msg
    }
  }

  return FALLBACK_SESSION_EXPIRED_MESSAGE
}

function handleSessionExpired(error?: unknown) {
  const { accessToken, refreshToken, sessionExpired, expireSession } =
    useAuthStore.getState()

  if (accessToken || refreshToken || !sessionExpired) {
    const message = resolveSessionExpiredMessage(error)
    expireSession(message)
    toast.error(message, {
      id: 'session-expired',
      position: 'top-center',
    })
  }
}

async function refreshAccessToken(): Promise<string> {
  const { refreshToken, setAccessToken } = useAuthStore.getState()

  if (!refreshToken) {
    handleSessionExpired()
    throw new Error(FALLBACK_SESSION_EXPIRED_MESSAGE)
  }

  try {
    const { data } = await axios.post<ApiResponse<RefreshTokenResponse>>(
      `${BASE_URL}/api/Auth/refresh`,
      { refreshToken },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )

    const newAccessToken = data?.data?.accesstoken
    if (!data?.success || !newAccessToken) {
      throw new Error(data?.message || FALLBACK_SESSION_EXPIRED_MESSAGE)
    }

    setAccessToken(newAccessToken)
    return newAccessToken
  } catch (error) {
    // Only treat refresh failure as session expiration when the server responded.
    // If !error.response, the user is genuinely offline/unreachable.
    if (!axios.isAxiosError(error) || error.response) {
      handleSessionExpired(error)
    }
    throw error
  }
}

apiClient.interceptors.request.use(
  (config) => {
    const { accessToken, role } = useAuthStore.getState()
    if (isAdminManagementEndpoint(config.url)) {
      const effectiveRole =
        role?.trim() || extractTokenIdentity(accessToken).role
      if (!accessToken || !isSuperAdminRole(effectiveRole)) {
        return Promise.reject(
          new Error(
            'Access denied. SuperAdmin permission is required for Admin management.'
          )
        )
      }
    }
    if (accessToken && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (!axios.isAxiosError(error) || !error.config) {
      return Promise.reject(error)
    }

    const originalRequest = error.config as RetryableRequestConfig
    const requestUrl = originalRequest.url ?? ''
    const isAuthEndpoint =
      requestUrl.includes('/api/Auth/login') ||
      requestUrl.includes('/api/Auth/refresh')

    const status = error.response?.status
    const { accessToken, refreshToken } = useAuthStore.getState()
    const hadSession = Boolean(
      accessToken || refreshToken || originalRequest.headers.Authorization
    )

    // Note: The backend's 401 responses currently omit Access-Control-Allow-Origin,
    // which causes browsers to report them as ERR_NETWORK with error.response === undefined.
    const isCorsMasked401Candidate =
      !error.response && hadSession && Boolean(refreshToken)

    if ((status === 401 || isCorsMasked401Candidate) && !isAuthEndpoint) {
      if (originalRequest._retry) {
        if (hadSession && status === 401) {
          handleSessionExpired(error)
        }
        return Promise.reject(error)
      }

      originalRequest._retry = true

      try {
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken().finally(() => {
            refreshPromise = null
          })
        }

        const newAccessToken = await refreshPromise
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
        return apiClient(originalRequest)
      } catch (refreshError) {
        if (
          hadSession &&
          (!axios.isAxiosError(refreshError) || refreshError.response)
        ) {
          handleSessionExpired(refreshError)
        }
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default apiClient
