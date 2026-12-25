import { ContactContent } from '@/components/UserComp/Contact/ContactContent'

interface ContactPageProps {
  params: Promise<{ local: string }>
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { local } = await params

  return (
    <main>
      <ContactContent local={local} />
    </main>
  )
}
