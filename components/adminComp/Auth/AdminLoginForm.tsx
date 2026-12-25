'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import { FiEye, FiEyeOff, FiLogIn } from 'react-icons/fi'
import { toast } from 'sonner'
import {
  useAuthStore,
  useForgotPassword,
  useLogin,
  useResetPassword,
} from '@/features/auth'

type AuthMode = 'login' | 'forgot' | 'reset'

export function AdminLoginForm() {
  const router = useRouter()
  const accessToken = useAuthStore((state) => state.accessToken)
  const sessionExpired = useAuthStore((state) => state.sessionExpired)
  const sessionExpiredMessage = useAuthStore(
    (state) => state.sessionExpiredMessage
  )
  const acknowledgeSessionExpired = useAuthStore(
    (state) => state.acknowledgeSessionExpired
  )

  const [mode, setMode] = useState<AuthMode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [resetToken, setResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const loginMutation = useLogin()
  const forgotMutation = useForgotPassword()
  const resetMutation = useResetPassword()

  useEffect(() => {
    if (accessToken) {
      router.replace('/admin/dashboard')
    }
  }, [accessToken, router])

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    acknowledgeSessionExpired()
    loginMutation.mutate(
      { email: email.trim(), password },
      {
        onSuccess: () => {
          toast.success('Signed in successfully', { position: 'top-center' })
          router.replace('/admin/dashboard')
        },
      }
    )
  }

  const handleForgot = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    forgotMutation.mutate(
      { email: email.trim() },
      {
        onSuccess: () => {
          toast.success(
            'Password reset instructions sent if the account exists.',
            { position: 'top-center' }
          )
          setMode('reset')
        },
      }
    )
  }

  const handleReset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    resetMutation.mutate(
      { token: resetToken.trim(), newPassword },
      {
        onSuccess: () => {
          toast.success('Password reset successfully. Please sign in.', {
            position: 'top-center',
          })
          setMode('login')
          setPassword('')
        },
      }
    )
  }

  return (
    <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#1A3419] p-12 text-white lg:flex xl:p-16">
        <Image
          src="/home/footer/pic.png"
          alt="Lotus Spa Hurghada"
          fill
          preload
          sizes="50vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#1A3419]/85 via-[#1A3419]/65 to-[#267D32]/75"
        />

        <div className="relative z-10 flex justify-center pt-4">
          <div className="flex h-36 w-36 items-center justify-center rounded-full bg-white shadow-xl">
            <Image
              src="/home/hero/logo.svg"
              alt="Lotus Spa Hurghada"
              width={116}
              height={65}
              preload
              className="h-auto w-28"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-[460px] pb-6">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BDE64A] uppercase">
            ADMIN WORKSPACE
          </p>
          <h2 className="mt-3 font-serif text-[46px] leading-[1.08] font-medium text-white xl:text-[52px]">
            Manage wellness experiences with clarity.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-white/85">
            Secure access for keeping programs, packages, content, and daily
            operations in one calm dashboard.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-[#F8F8EF] px-5 py-12 sm:px-8">
        <div className="w-full max-w-[420px] rounded-2xl border border-[#1A3419]/8 bg-white p-8 shadow-[0_18px_45px_rgba(26,52,25,0.08)] sm:p-10">
          <div className="mb-6 flex justify-center lg:hidden">
            <Image
              src="/home/hero/logo.svg"
              alt="Lotus Spa Hurghada"
              width={130}
              height={73}
              preload
              className="h-14 w-auto"
            />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#267D32] uppercase">
            {mode === 'login'
              ? 'WELCOME BACK'
              : mode === 'forgot'
                ? 'ACCOUNT RECOVERY'
                : 'SET NEW PASSWORD'}
          </p>
          <h1 className="mt-1.5 font-serif text-[34px] leading-tight font-medium text-[#1A3419]">
            {mode === 'login'
              ? 'Sign in'
              : mode === 'forgot'
                ? 'Forgot password'
                : 'Reset password'}
          </h1>
          <p className="mt-1.5 text-[13.5px] text-[#1A3419]/65">
            {mode === 'login'
              ? 'Use your admin account to access the dashboard.'
              : mode === 'forgot'
                ? 'Enter your admin email to request a reset token.'
                : 'Enter the reset token and your new password.'}
          </p>

          {sessionExpired && mode === 'login' && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {sessionExpiredMessage ??
                'Your session has expired. Please sign in again.'}
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold text-[#1A3419]"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@wellness-hurghada.com"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#1A3419]/15 bg-white px-3.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/40 focus:border-[#267D32] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-[#1A3419]"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="h-11 w-full rounded-lg border border-[#1A3419]/15 bg-white pr-10 pl-3.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/40 focus:border-[#267D32] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-[#1A3419]/55 hover:text-[#1A3419]"
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-xs font-semibold text-[#267D32] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loginMutation.isPending}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#267D32] text-sm font-semibold text-white transition-colors hover:bg-[#1A3419] disabled:opacity-60"
              >
                <FiLogIn size={16} aria-hidden="true" />
                <span>{loginMutation.isPending ? 'Signing in...' : 'Sign in'}</span>
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="forgot-email"
                  className="block text-xs font-semibold text-[#1A3419]"
                >
                  Email
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@wellness-hurghada.com"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#1A3419]/15 bg-white px-3.5 text-sm text-[#1A3419] focus:border-[#267D32] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={forgotMutation.isPending}
                className="flex h-11 w-full items-center justify-center rounded-lg bg-[#267D32] text-sm font-semibold text-white transition-colors hover:bg-[#1A3419] disabled:opacity-60"
              >
                {forgotMutation.isPending ? 'Sending...' : 'Send Reset Token'}
              </button>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="font-medium text-[#1A3419]/70 hover:text-[#1A3419]"
                >
                  Back to Sign in
                </button>
                <button
                  type="button"
                  onClick={() => setMode('reset')}
                  className="font-semibold text-[#267D32] hover:underline"
                >
                  I have a token
                </button>
              </div>
            </form>
          )}

          {mode === 'reset' && (
            <form onSubmit={handleReset} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="reset-token"
                  className="block text-xs font-semibold text-[#1A3419]"
                >
                  Reset Token
                </label>
                <input
                  id="reset-token"
                  type="text"
                  required
                  value={resetToken}
                  onChange={(event) => setResetToken(event.target.value)}
                  placeholder="Paste reset token"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#1A3419]/15 bg-white px-3.5 text-sm text-[#1A3419] focus:border-[#267D32] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reset-new-password"
                  className="block text-xs font-semibold text-[#1A3419]"
                >
                  New Password
                </label>
                <input
                  id="reset-new-password"
                  type="password"
                  required
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder="Enter new password"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#1A3419]/15 bg-white px-3.5 text-sm text-[#1A3419] focus:border-[#267D32] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={resetMutation.isPending}
                className="flex h-11 w-full items-center justify-center rounded-lg bg-[#267D32] text-sm font-semibold text-white transition-colors hover:bg-[#1A3419] disabled:opacity-60"
              >
                {resetMutation.isPending ? 'Resetting...' : 'Reset password'}
              </button>

              <button
                type="button"
                onClick={() => setMode('login')}
                className="block w-full text-center text-xs font-medium text-[#1A3419]/70 hover:text-[#1A3419]"
              >
                Back to Sign in
              </button>
            </form>
          )}

          <div className="mt-6 border-t border-[#1A3419]/10 pt-4 text-center">
            <Link
              href="/en"
              className="text-xs font-medium text-[#1A3419]/60 hover:text-[#267D32]"
            >
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
