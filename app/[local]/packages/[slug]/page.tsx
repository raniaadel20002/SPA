import { PackageDetailsContent } from '@/components/UserComp/Packages/PackageDetails/PackageDetailsContent'

interface PackageDetailsPageProps {
  params: Promise<{ local: string; slug: string }>
}

export default async function PackageDetailsPage({
  params,
}: PackageDetailsPageProps) {
  const { local, slug } = await params

  return <PackageDetailsContent slug={slug} local={local} />
}
