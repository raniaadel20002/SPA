import { PackageList } from '@/components/UserComp/Packages/PackageList/PackageList'

interface PackagesPageProps {
  params: Promise<{ local: string }>
}

export default async function PackagesPage({ params }: PackagesPageProps) {
  const { local } = await params

  return (
    <main>
      <PackageList local={local} />
    </main>
  )
}
