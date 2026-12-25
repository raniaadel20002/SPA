import { AboutContent } from '@/components/UserComp/About/AboutContent'

interface AboutPageProps {
  params: Promise<{ local: string }>
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { local } = await params

  return (
    <main>
      <AboutContent local={local} />
    </main>
  )
}
