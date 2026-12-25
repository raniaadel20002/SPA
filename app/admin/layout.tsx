import type { ReactNode } from 'react'

interface AdminLayoutProps {
  children: ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return <div className="min-h-screen bg-[#F8F8EF]">{children}</div>
}
