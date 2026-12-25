'use client'

import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import { toast } from 'sonner'
import { authService } from '@/features/auth/services/authService'
import type {
  ApiResponse,
  AuthTokens,
  ForgotPasswordDto,
  LoginDto,
  LogoutDto,
  RefreshTokenDto,
  RefreshTokenResponse,
  ResetPasswordDto,
  UpdatePasswordDto,
} from '@/features/auth/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { useAuthStore } from './useAuthStore'

function useAuthMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useLogin(
  options?: Omit<
    UseMutationOptions<ApiResponse<AuthTokens>, Error, LoginDto>,
    'mutationFn'
  >
) {
  const setSession = useAuthStore((state) => state.setSession)

  return useAuthMutation(authService.login, {
    ...options,
    onSuccess: (data, variables, onMutateResult, context) => {
      if (data.data) {
        setSession(data.data)
      }
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
  })
}

export function useForgotPassword(
  options?: Omit<UseMutationOptions<void, Error, ForgotPasswordDto>, 'mutationFn'>
) {
  return useAuthMutation(authService.forgotPassword, options)
}

export function useResetPassword(
  options?: Omit<UseMutationOptions<void, Error, ResetPasswordDto>, 'mutationFn'>
) {
  return useAuthMutation(authService.resetPassword, options)
}

export function useRefreshToken(
  options?: Omit<
    UseMutationOptions<
      ApiResponse<RefreshTokenResponse>,
      Error,
      RefreshTokenDto
    >,
    'mutationFn'
  >
) {
  const setAccessToken = useAuthStore((state) => state.setAccessToken)

  return useAuthMutation(authService.refresh, {
    ...options,
    onSuccess: (data, variables, onMutateResult, context) => {
      if (data.data?.accesstoken) {
        setAccessToken(data.data.accesstoken)
      }
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
  })
}

export function useLogout(
  options?: Omit<UseMutationOptions<void, Error, LogoutDto>, 'mutationFn'>
) {
  const clearSession = useAuthStore((state) => state.clearSession)

  return useAuthMutation(authService.logout, {
    ...options,
    onSuccess: (data, variables, onMutateResult, context) => {
      clearSession()
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
  })
}

export function useUpdatePassword(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, UpdatePasswordDto>,
    'mutationFn'
  >
) {
  return useAuthMutation(authService.updatePassword, options)
}
