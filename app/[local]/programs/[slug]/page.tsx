import { ProgramDetailsContent } from '@/components/UserComp/Programs/ProgramDetails/ProgramDetailsContent'

interface ProgramDetailsPageProps {
  params: Promise<{ local: string; slug: string }>
}

export default async function ProgramDetailsPage({
  params,
}: ProgramDetailsPageProps) {
  const { local, slug } = await params

  return <ProgramDetailsContent slug={slug} local={local} />
}
