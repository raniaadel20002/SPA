import { BlogList } from '@/components/UserComp/Blogs/BlogList/BlogList'

interface BlogsPageProps {
  params: Promise<{ local: string }>
}

export default async function BlogsPage({ params }: BlogsPageProps) {
  const { local } = await params

  return (
    <main>
      <BlogList local={local} />
    </main>
  )
}
