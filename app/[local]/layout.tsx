import type { ReactNode } from 'react'
import { FloatingWhatsAppButton } from '@/components/UserComp/Common/FloatingWhatsAppButton'
import { Footer } from '@/components/UserComp/Common/Footer'

interface LocaleLayoutProps {
  children: ReactNode
  params: Promise<{ local: string }>
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { local } = await params

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">{children}</div>
      <Footer local={local} />
      <FloatingWhatsAppButton />
    </div>
  )
}
