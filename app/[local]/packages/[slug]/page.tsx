import { PackageDetailsContent } from '@/components/UserComp/Packages/PackageDetails/PackageDetailsContent'

interface PackageDetailsPageProps {
  params: Promise<{ local: string; slug: string }>
}

export default async function PackageDetailsPage({
  params,
}: PackageDetailsPageProps) {
  const { local, slug } = await params
  const packageId = Number(slug)

  return <PackageDetailsContent packageId={packageId} local={local} />
}
