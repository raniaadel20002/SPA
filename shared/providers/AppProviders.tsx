'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import { QueryProvider } from './QueryProvider'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <MotionConfig reducedMotion="user">
      <QueryProvider>
        {children}
        <Toaster richColors position="top-center" />
      </QueryProvider>
    </MotionConfig>
  )
}
