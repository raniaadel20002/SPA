import { FAQsContent } from '@/components/UserComp/FAQs/FAQsContent'

interface FAQsPageProps {
  params: Promise<{ local: string }>
}

export default async function FAQsPage({ params }: FAQsPageProps) {
  const { local } = await params

  return (
    <main>
      <FAQsContent local={local} />
    </main>
  )
}
