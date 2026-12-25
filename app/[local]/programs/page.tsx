import { ProgramList } from '@/components/UserComp/Programs/ProgramList/ProgramList'

interface ProgramsPageProps {
  params: Promise<{ local: string }>
}

export default async function ProgramsPage({ params }: ProgramsPageProps) {
  const { local } = await params

  return (
    <main>
      <ProgramList local={local} />
    </main>
  )
}
